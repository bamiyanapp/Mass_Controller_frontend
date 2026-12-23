import { AREA_NAMES, AREA_PATHS, buildFutureChartData, opacityForSecondsAgo } from './congestionLogic';

test('エリア名とURLパスの対応が相互に引ける', () => {
  expect(AREA_PATHS['食堂']).toBe('syokudo');
  expect(AREA_NAMES.syokudo).toBe('食堂');
  expect(AREA_NAMES.communitySpace).toBe('コミュニティスペース');
});

test('古い記録ほどアイコンが薄くなる', () => {
  expect(opacityForSecondsAgo(0)).toBe(1);
  expect(opacityForSecondsAgo(11)).toBe(0.9);
  expect(opacityForSecondsAgo(61)).toBe(0.1);
});

test('時刻が読めない記録は最も薄くし、壊れた応答でもグラフを落とさない', () => {
  expect(opacityForSecondsAgo(Number.NaN)).toBe(0.1);
  expect(opacityForSecondsAgo(Number.POSITIVE_INFINITY)).toBe(0.1);
  const now = new Date('2026-12-17T12:00:00+09:00');
  expect(buildFutureChartData(null, now).every((d) => d.予測 === 0)).toBe(true);
  const data = buildFutureChartData([null, { time: 'invalid' }, { time: now.toISOString() }], now);
  expect(data[5].予測).toBe(1);
});

test('予測グラフは直近の記録を累積し、境界の記録も数える', () => {
  const now = new Date('2026-12-17T12:00:00+09:00');
  const items = [
    { time: '2026-12-17T12:00:00+09:00' },
    { time: '2026-12-17T11:58:30+09:00' }, // ちょうど1.5分前（境界）
    { time: '2026-12-17T11:50:00+09:00' }, // 範囲外
  ];
  const data = buildFutureChartData(items, now);
  expect(data).toHaveLength(6);
  expect(data[0].予測).toBe(1);
  expect(data[5].予測).toBe(2);
});
