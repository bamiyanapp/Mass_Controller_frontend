import fs from 'fs';
import path from 'path';

// 日本語の画面なのにフォント指定が欧文だけだと、環境ごとに日本語の
// 見え方が変わる。OS標準の日本語フォント指定が消えないようにする。
const css = fs.readFileSync(path.join(__dirname, 'index.css'), 'utf8');

test('日本語フォントがフォント指定に含まれる', () => {
  expect(css).toContain("'Hiragino Kaku Gothic ProN'");
  expect(css).toContain("'Yu Gothic'");
  expect(css).toContain("'Meiryo'");
});

test('本文の行間が指定されている', () => {
  expect(css).toMatch(/body\s*\{[^}]*line-height:\s*1\.5/);
});
