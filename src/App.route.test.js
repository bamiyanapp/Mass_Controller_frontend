import { render, screen } from '@testing-library/react';
import App from './App';

// Appのルーティング（basename付き）とエリア画面への遷移先を固定する。
// 混雑の取得はモックし、WebSocketは開かない。
beforeEach(() => {
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => [] }));
  global.WebSocket = class {
    close() {}
  };
  // rechartsのResponsiveContainerがjsdomに無いResizeObserverを使う
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('エリアのURLを開くと、そのエリアの混雑状況画面が表示される', async () => {
  window.history.pushState({}, '', '/Mass_Controller_frontend/congestion/syokudo');
  render(<App />);
  expect(await screen.findByRole('heading', { name: '食堂 の混雑状況' })).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('field=%E9%A3%9F%E5%A0%82'));
});

test('知らないエリアのURLでは取得せず、エリアが見つからない案内を出す', () => {
  window.history.pushState({}, '', '/Mass_Controller_frontend/congestion/unknown');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'エリアが見つかりません' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'エリア選択へ戻る' })).toHaveAttribute('href', '/Mass_Controller_frontend');
  expect(global.fetch).not.toHaveBeenCalled();
});
