import { fireEvent, render, screen } from '@testing-library/react';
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
  global.WebSocket = FakeWebSocket;
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('取得に失敗したら案内と再試行ボタンを出し、再試行で人数を表示する', async () => {
  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) })
    .mockResolvedValue({ ok: true, json: async () => [{ time: new Date().toISOString() }] });
  renderCongestion();

  expect(await screen.findByRole('alert')).toHaveTextContent('混雑状況の取得または記録に失敗しました');
  fireEvent.click(screen.getByRole('button', { name: '再試行' }));
  expect(await screen.findByText('混雑具合: 1')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('「今行く」の記録に失敗しても案内を出す', async () => {
  global.fetch = jest.fn(async (_url, options) =>
    options?.method === 'PUT'
      ? { ok: false, status: 500, json: async () => ({}) }
      : { ok: true, json: async () => [] },
  );
  renderCongestion();
  expect(await screen.findByText('混雑具合: 0')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '今行く' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('混雑状況の取得または記録に失敗しました');
});
