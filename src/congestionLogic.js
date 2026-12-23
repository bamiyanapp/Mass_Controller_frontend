// 混雑状況の表示計算。描画や通信に依存しない純粋関数として切り出す。

export const AREA_PATHS = {
  '食堂': 'syokudo',
  '大浴場': 'daiyokujo',
  'コミュニティスペース': 'communitySpace',
};

export const AREA_NAMES = Object.fromEntries(
  Object.entries(AREA_PATHS).map(([name, path]) => [path, name]),
);

/** 記録からの経過秒数に応じたアイコンの不透明度。古い記録ほど薄く表示する。 */
export function opacityForSecondsAgo(secondsAgo) {
  // 時刻が読めない記録（NaN）は、最新の記録のように濃く出さず最も薄くする。
  if (!Number.isFinite(secondsAgo)) return 0.1;
  if (secondsAgo > 60) return 0.1;
  if (secondsAgo > 50) return 0.2;
  if (secondsAgo > 40) return 0.4;
  if (secondsAgo > 30) return 0.6;
  if (secondsAgo > 20) return 0.75;
  if (secondsAgo > 10) return 0.9;
  return 1;
}

/**
 * 直近1.5分の記録を15秒刻みのスロットへ数え、
 * 今後の各スロットに残っている人数の予測として累積する。
 * スロット境界ちょうど（1.5分前など）の記録も範囲外へ落ちないよう丸める。
 */
export function buildFutureChartData(items, now = new Date()) {
  const slotCount = 6;
  const slotMinutes = 0.25;
  const past = new Array(slotCount).fill(0);
  // API応答が配列でない・項目が壊れている場合でも、グラフ描画を落とさない。
  (Array.isArray(items) ? items : []).forEach((item) => {
    if (!item || typeof item !== 'object') return;
    const minutesSince = (now - new Date(item.time)) / (1000 * 60);
    if (minutesSince >= 0 && minutesSince <= slotCount * slotMinutes) {
      const index = Math.min(slotCount - 1, Math.floor(minutesSince / slotMinutes));
      past[index]++;
    }
  });
  const future = new Array(slotCount).fill(0);
  for (let i = 0; i < slotCount; i++) {
    for (let j = i; j < slotCount; j++) {
      future[i] += past[j];
    }
  }
  return future
    .map((count, index) => ({
      name: `${(index + 1) * slotMinutes}分後`,
      実績: 0,
      予測: count,
    }))
    .reverse();
}
