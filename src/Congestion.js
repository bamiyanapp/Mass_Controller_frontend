import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import human1 from './img/human1.png';
import human2 from './img/human2.png';
import human3 from './img/human3.png';
import human4 from './img/human4.png';
import human5 from './img/human5.png';
import human6 from './img/human6.png';
import human7 from './img/human7.png';

import syokudoImg from './img/syokudo.jpg';
import daiyokujoImg from './img/daiyokujo.jpg';
import communitySpaceImg from './img/communitySpace.jpg';

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import { AREA_NAMES, buildFutureChartData, opacityForSecondsAgo } from './congestionLogic';

const humanIcons = [human1, human2, human3, human4, human5, human6, human7];

function Congestion() {
  const { area } = useParams();
  const navigate = useNavigate();

  const displayAreaName = AREA_NAMES[area] || area;
  // 知らないエリア名（古いブックマークや打ち間違い）では、混雑の取得も「今行く」の記録もしない
  const isKnownArea = Object.prototype.hasOwnProperty.call(AREA_NAMES, area);

  const [congestion, setCongestion] = useState(null);
  const [fetchError, setFetchError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [iconPositions, setIconPositions] = useState([]);
  const [chartData, setChartData] = useState([]);

  const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT;
  const WS_ENDPOINT = process.env.REACT_APP_WS_ENDPOINT;

  const backgroundImages = {
    '食堂': syokudoImg,
    '大浴場': daiyokujoImg,
    'コミュニティスペース': communitySpaceImg,
  };
  const backgroundImage = backgroundImages[displayAreaName] || syokudoImg;

  const fetchCongestion = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_ENDPOINT}/items?minutes=1&field=${encodeURIComponent(displayAreaName)}`);
      if (!response.ok) throw new Error(`status: ${response.status}`);
      const data = await response.json();

      console.log('取得データ:', data); // ← logの代わりに出力

      setFetchError(false);
      setCongestion(data.length.toString());

      const now = new Date();
      const positions = data.map((item) => {
        const itemTime = new Date(item.time);
        const secondsAgo = (now - itemTime) / 1000;

        const opacity = opacityForSecondsAgo(secondsAgo);

        return {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          opacity,
          icon: humanIcons[Math.floor(Math.random() * humanIcons.length)],
        };
      });
      setIconPositions(positions);

      setChartData(buildFutureChartData(data, now));

    } catch (error) {
      console.error('データ取得エラー:', error);
      setFetchError(true);
    } finally {
      setIsLoading(false);
    }
  }, [API_ENDPOINT, displayAreaName]);

  useEffect(() => {
    if (!isKnownArea) return undefined;
    fetchCongestion();
    const ws = new WebSocket(WS_ENDPOINT);
    ws.onopen = () => console.log('WebSocket接続成功');
    ws.onmessage = () => fetchCongestion();
    ws.onclose = () => console.log('WebSocket切断');
    ws.onerror = (err) => console.error('WebSocketエラー:', err);
    return () => ws.close();
  }, [fetchCongestion, WS_ENDPOINT, isKnownArea]);

  const handleGoNow = async () => {
    try {
      const response = await fetch(`${API_ENDPOINT}/items`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ field: displayAreaName }),
      });
      if (response.ok) {
        fetchCongestion();
      } else {
        console.error(`記録失敗: ${response.status}`);
        setFetchError(true);
      }
    } catch (error) {
      console.error('送信エラー:', error);
      setFetchError(true);
    }
  };

  if (!isKnownArea) {
    return (
      <div className="App">
        <h1>エリアが見つかりません</h1>
        <p>URLが正しいか確認するか、エリア選択から選び直してください。</p>
        <Link to="/">エリア選択へ戻る</Link>
      </div>
    );
  }

  return (
    <div
      className="App"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100vw',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        margin: 0,
        padding: 0,
      }}
    >
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 2 }}>
        <button type="button" className="button-style" onClick={() => navigate(-1)}>← 戻る</button>
        <button type="button" className="button-style" onClick={handleGoNow}>今行く</button>
      </div>

      <h1 style={{ marginTop: '80px', color: 'white', textShadow: '0 0 10px black' }}>
        {displayAreaName} の混雑状況
      </h1>

      {fetchError && (
        <p role="alert" style={{ color: 'white', fontWeight: 'bold', textShadow: '0 0 10px black' }}>
          混雑状況の取得または記録に失敗しました。通信状態を確認して、もう一度お試しください。
          <button type="button" className="button-style" onClick={fetchCongestion}>再試行</button>
        </p>
      )}

      {isLoading ? <p role="status" style={{ color: 'white' }}>読み込み中...</p> : (
        <>
          <p aria-live="polite" style={{ color: 'white', fontWeight: 'bold' }}>混雑具合: {congestion}</p>
          {iconPositions.map((pos, i) => (
            <img
              key={i}
              src={pos.icon}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: pos.x,
                top: pos.y - 50,
                width: 300,
                opacity: pos.opacity,
                animation: `moveRightToLeft ${Math.random() * 5 + 2}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
              className="human-icon-style"
            />
          ))}
          <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '200px', background: 'rgba(255,255,255,0.8)', padding: '10px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="実績" fill="#8884d8" />
                <Bar dataKey="予測" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

export default Congestion;
