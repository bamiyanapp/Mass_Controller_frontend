import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AREA_PATHS } from './congestionLogic';

function Home() {
  const navigate = useNavigate();

  const handleSelectArea = (areaName) => {
    const path = AREA_PATHS[areaName] || areaName; // Fallback in case mapping not found
    navigate(`/congestion/${path}`);
  };

  return (
    <div className="Home">
      <h1>エリアを選んでください</h1>
      <button type="button" className="button-style" onClick={() => handleSelectArea('食堂')}>食堂</button>
      <button type="button" className="button-style" onClick={() => handleSelectArea('大浴場')}>大浴場</button>
      <button type="button" className="button-style" onClick={() => handleSelectArea('コミュニティスペース')}>コミュニティスペース</button>
    </div>
  );
}

export default Home;