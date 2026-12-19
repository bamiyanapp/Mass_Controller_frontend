import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Congestion from './Congestion';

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

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/congestion/:area" element={<Congestion />} />
      </Routes>
    </MemoryRouter>,
  );
}

test('知らないエリア名では案内を出し、混雑を取得しない', () => {
  const fetchMock = jest.fn();
  global.fetch = fetchMock;
  renderAt('/congestion/unknown-area');
  expect(screen.getByRole('heading', { name: 'エリアが見つかりません' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'エリア選択へ戻る' })).toHaveAttribute('href', '/');
  expect(screen.queryByRole('button', { name: '今行く' })).toBeNull();
  expect(fetchMock).not.toHaveBeenCalled();
});

test('知っているエリア名では混雑画面を出す', () => {
  global.fetch = jest.fn(() => new Promise(() => {}));
  global.WebSocket = FakeWebSocket;
  renderAt('/congestion/syokudo');
  expect(screen.getByRole('heading', { name: /食堂 の混雑状況/ })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '今行く' })).toBeInTheDocument();
});
