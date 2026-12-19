import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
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
  static instances = [];

  constructor() {
    this.closed = false;
    FakeWebSocket.instances.push(this);
  }

  close() {
    this.closed = true;
  }
}

function renderCongestion() {
  return render(
    <MemoryRouter initialEntries={['/congestion/syokudo']}>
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

test('「今行く」で食堂を記録し、再取得した人数を表示する', async () => {
  let recorded = false;
  global.fetch = jest.fn(async (_url, options) => {
    if (options?.method === 'PUT') {
      recorded = true;
      return { ok: true, json: async () => ({}) };
    }
    const items = recorded ? [{ time: new Date().toISOString() }] : [];
    return { ok: true, json: async () => items };
  });
  renderCongestion();
  expect(await screen.findByText('混雑具合: 0')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '今行く' }));

  expect(await screen.findByText('混雑具合: 1')).toBeInTheDocument();
  const putCall = global.fetch.mock.calls.find(([, options]) => options?.method === 'PUT');
  expect(putCall[0]).toContain('/items');
  expect(JSON.parse(putCall[1].body)).toEqual({ field: '食堂' });
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('WebSocketの知らせで再取得し、画面を離れると接続を閉じる', async () => {
  let count = 0;
  global.fetch = jest.fn(async () => {
    count += 1;
    const items = count > 1 ? [{ time: new Date().toISOString() }] : [];
    return { ok: true, json: async () => items };
  });
  const { unmount } = renderCongestion();
  expect(await screen.findByText('混雑具合: 0')).toBeInTheDocument();
  expect(FakeWebSocket.instances).toHaveLength(1);

  act(() => {
    FakeWebSocket.instances[0].onmessage();
  });
  expect(await screen.findByText('混雑具合: 1')).toBeInTheDocument();

  unmount();
  await waitFor(() => expect(FakeWebSocket.instances[0].closed).toBe(true));
});
