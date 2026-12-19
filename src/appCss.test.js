import fs from 'fs';
import path from 'path';

// App.cssのアクセシビリティ指定が、整理のついでに消えないようにする。
// 人のアイコンはインラインstyleでanimationを持つため、
// prefers-reduced-motion側は !important で上書きする必要がある。
const css = fs.readFileSync(path.join(__dirname, 'App.css'), 'utf8');

test('キーボードフォーカスが見える指定がある', () => {
  expect(css).toMatch(/\.button-style:focus-visible\s*\{[^}]*outline:/);
});

test('動きを減らす設定でアイコンのアニメーションを止める', () => {
  const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
  expect(reduced).toMatch(/\.human-icon-style\s*\{[^}]*animation:\s*none\s*!important/);
  expect(reduced).toMatch(/\.button-style:hover\s*\{[^}]*transform:\s*none/);
});
