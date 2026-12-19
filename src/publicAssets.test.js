import fs from 'fs';
import path from 'path';

const publicDir = path.join(__dirname, '..', 'public');
const indexHtml = fs.readFileSync(path.join(publicDir, 'index.html'), 'utf8');
const manifest = JSON.parse(
  fs.readFileSync(path.join(publicDir, 'manifest.json'), 'utf8'),
);

test('index.htmlが日本語のタイトル・説明・langを持つ', () => {
  expect(indexHtml).toContain('<html lang="ja">');
  expect(indexHtml).toContain('<title>混雑状況 | Mass Controller</title>');
  expect(indexHtml).toContain('食堂・大浴場・コミュニティスペースの混雑状況');
  expect(indexHtml).not.toContain('create-react-app');
  expect(indexHtml).not.toContain('React App');
});

test('manifestの表示名と言語がindex.htmlとそろい、アイコンが実在する', () => {
  expect(manifest.name).toBe('混雑状況 | Mass Controller');
  expect(manifest.short_name).toBe('混雑状況');
  expect(manifest.lang).toBe('ja');
  for (const icon of manifest.icons) {
    expect(fs.existsSync(path.join(publicDir, icon.src))).toBe(true);
  }
});
