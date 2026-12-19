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

test('アイコンの不透明度は10秒ごとの境界で切り替わる', () => {
  // 境界ちょうどは濃い側、1秒過ぎると薄い側になる
  expect(opacityForSecondsAgo(10)).toBe(1);
  expect(opacityForSecondsAgo(20)).toBe(0.9);
  expect(opacityForSecondsAgo(21)).toBe(0.75);
  expect(opacityForSecondsAgo(30)).toBe(0.75);
  expect(opacityForSecondsAgo(31)).toBe(0.6);
  expect(opacityForSecondsAgo(40)).toBe(0.6);
  expect(opacityForSecondsAgo(41)).toBe(0.4);
  expect(opacityForSecondsAgo(50)).toBe(0.4);
  expect(opacityForSecondsAgo(51)).toBe(0.2);
  expect(opacityForSecondsAgo(60)).toBe(0.2);
  // 未来の時刻の記録（端末の時計ずれ）は、いちばん濃い表示にする
  expect(opacityForSecondsAgo(-5)).toBe(1);
});

test('予測グラフは未来の記録と読めない時刻を数えず、空なら全て0になる', () => {
  const now = new Date('2026-12-17T12:00:00+09:00');
  const items = [
    { time: '2026-12-17T12:01:00+09:00' }, // 未来
    { time: 'not-a-date' },
    { time: '2026-12-17T11:59:50+09:00' }, // 10秒前
  ];
  const data = buildFutureChartData(items, now);
  expect(data.map((d) => d.予測)).toEqual([0, 0, 0, 0, 0, 1]);
  expect(data.map((d) => d.name)).toEqual([
    '1.5分後', '1.25分後', '1分後', '0.75分後', '0.5分後', '0.25分後',
  ]);
  expect(buildFutureChartData([], now).map((d) => d.予測)).toEqual([0, 0, 0, 0, 0, 0]);
});

test('エリア名とURLパスの対応は3エリアで過不足がない', () => {
  expect(Object.keys(AREA_PATHS)).toEqual(['食堂', '大浴場', 'コミュニティスペース']);
  for (const [name, path] of Object.entries(AREA_PATHS)) {
    expect(AREA_NAMES[path]).toBe(name);
  }
  expect(AREA_NAMES.unknown).toBeUndefined();
});
