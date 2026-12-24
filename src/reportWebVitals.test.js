import reportWebVitals from './reportWebVitals';

test('関数でない引数では計測モジュールを読み込まない', async () => {
  const loadWebVitals = jest.fn();
  await reportWebVitals(undefined, loadWebVitals);
  await reportWebVitals('not-a-function', loadWebVitals);
  expect(loadWebVitals).not.toHaveBeenCalled();
});

test('ある計測関数だけを登録し、無い関数で落ちない', async () => {
  const onPerfEntry = jest.fn();
  const getCLS = jest.fn();
  const getFCP = jest.fn();
  // getFID・getLCP・getTTFB は無い版を想定する
  await reportWebVitals(onPerfEntry, () => Promise.resolve({ getCLS, getFCP }));
  expect(getCLS).toHaveBeenCalledWith(onPerfEntry);
  expect(getFCP).toHaveBeenCalledWith(onPerfEntry);
});

test('計測モジュールの読み込み失敗は画面表示を止めない', async () => {
  await expect(
    reportWebVitals(jest.fn(), () => Promise.reject(new Error('load failed'))),
  ).resolves.toBeUndefined();
});
