const reportWebVitals = (onPerfEntry, loadWebVitals = () => import('web-vitals')) => {
  if (!onPerfEntry || typeof onPerfEntry !== 'function') return Promise.resolve();
  // 計測用モジュールの読み込みに失敗しても、画面表示を止めない
  // （未処理のPromise拒否としてコンソールに残さない）
  return loadWebVitals()
    .then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      // 版によっては一部の計測関数が無いため、あるものだけ登録する
      for (const measure of [getCLS, getFID, getFCP, getLCP, getTTFB]) {
        if (typeof measure === 'function') measure(onPerfEntry);
      }
    })
    .catch(() => {});
};

export default reportWebVitals;
