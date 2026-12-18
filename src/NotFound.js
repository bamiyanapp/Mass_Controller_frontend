import React from 'react';
import { Link } from 'react-router-dom';

// 知らないURL（古いブックマークや打ち間違い）を開いたときに、
// 真っ白な画面ではなく、エリア選択へ戻る案内を出す。
function NotFound() {
  return (
    <div className="NotFound">
      <h1>ページが見つかりません</h1>
      <p>URLが変わったか、入力を間違えた可能性があります。</p>
      <Link to="/" className="button-style">
        エリア選択に戻る
      </Link>
    </div>
  );
}

export default NotFound;
