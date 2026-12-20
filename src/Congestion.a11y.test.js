import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Congestion from './Congestion';
import Home from './Home';

// グラフ描画は jsdom で測れないため、入れ物だけに差し替える
jest.mock('recharts', () => ({
  BarChart: ({ children }) => <div>{children}</div>,
  Bar: () => null,
  XAxis: () => null,
  YAxis: () => null,
  Tooltip: () => null,
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
}));

class FakeWebSocket {
  close() {}
}

beforeEach(() => {
  global.WebSocket = FakeWebSocket;
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('人数は読み上げで知らされ、人のアイコンは装飾として読み上げられない', async () => {
  global.fetch = jest.fn(async () => ({
    ok: true,
    json: async () => [{ time: new Date().toISOString() }],
  }));
  render(
    <MemoryRouter initialEntries={['/congestion/syokudo']}>
      <Routes>
        <Route path="/congestion/:area" element={<Congestion />} />
      </Routes>
    </MemoryRouter>,
  );

  const count = await screen.findByText('混雑具合: 1');
  expect(count).toHaveAttribute('aria-live', 'polite');
  // アイコンは人数分の装飾。alt="icon" の繰り返し読み上げを避け、
  // 画像として読み上げ対象にならないこと（role="img" が無いこと）で確認する
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  expect(screen.queryByAltText('icon')).not.toBeInTheDocument();
  for (const name of ['← 戻る', '今行く']) {
    expect(screen.getByRole('button', { name })).toHaveAttribute('type', 'button');
  }
});

test('エリア選択ボタンは送信ボタンにならない', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  for (const name of ['食堂', '大浴場', 'コミュニティスペース']) {
    expect(screen.getByRole('button', { name })).toHaveAttribute('type', 'button');
  }
});
