import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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
  constructor() {
    FakeWebSocket.instances.push(this);
  }
  close() {
    this.closed = true;
  }
}
FakeWebSocket.instances = [];

function renderCongestion(area = 'syokudo') {
  return render(
    <MemoryRouter initialEntries={[`/congestion/${area}`]}>
      <Routes>
        <Route path="/congestion/:area" element={<Congestion />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  FakeWebSocket.instances = [];
  global.WebSocket = FakeWebSocket;
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('エリア名と取得した人数を表示する', async () => {
  const now = new Date().toISOString();
  global.fetch = jest.fn(async () => ({
    ok: true,
    json: async () => [{ time: now }, { time: now }],
  }));
  renderCongestion('daiyokujo');
  expect(screen.getByRole('heading', { name: '大浴場 の混雑状況' })).toBeInTheDocument();
  expect(await screen.findByText('混雑具合: 2')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(
    expect.stringContaining(`/items?minutes=1&field=${encodeURIComponent('大浴場')}`),
  );
});

test('「今行く」で記録を送り、人数を取り直す', async () => {
  global.fetch = jest.fn(async (_url, options) => ({
    ok: true,
    json: async () => (options?.method === 'PUT' ? {} : []),
  }));
  renderCongestion();
  expect(await screen.findByText('混雑具合: 0')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: '今行く' }));
  await waitFor(() =>
    expect(global.fetch.mock.calls.some(([, options]) => options?.method === 'PUT')).toBe(true),
  );
  const put = global.fetch.mock.calls.find(([, options]) => options?.method === 'PUT');
  expect(JSON.parse(put[1].body)).toEqual({ field: '食堂' });
  // 初回取得 + 記録後の取り直し
  await waitFor(() => expect(global.fetch.mock.calls.length).toBeGreaterThanOrEqual(3));
});

test('取得に失敗しても画面は表示され、WebSocketは後片付けで閉じる', async () => {
  global.fetch = jest.fn(async () => ({ ok: false, status: 500, json: async () => ({}) }));
  const { unmount } = renderCongestion('unknown-area');
  expect(screen.getByRole('heading', { name: 'unknown-area の混雑状況' })).toBeInTheDocument();
  await waitFor(() => expect(console.error).toHaveBeenCalled());
  expect(FakeWebSocket.instances).toHaveLength(1);
  unmount();
  expect(FakeWebSocket.instances[0].closed).toBe(true);
});
