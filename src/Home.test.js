import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Home from './Home';

function LocationProbe() {
  const location = useLocation();
  return <p>現在のパス: {location.pathname}</p>;
}

function renderHome() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/congestion/:area" element={<LocationProbe />} />
      </Routes>
    </MemoryRouter>
  );
}

test.each([
  ['食堂', '/congestion/syokudo'],
  ['大浴場', '/congestion/daiyokujo'],
  ['コミュニティスペース', '/congestion/communitySpace'],
])('%sボタンを押すと %s へ移動する', async (label, path) => {
  renderHome();

  await userEvent.click(screen.getByRole('button', { name: label }));

  expect(screen.getByText(`現在のパス: ${path}`)).toBeInTheDocument();
});

test('エリア選択の見出しと3つのボタンを表示する', () => {
  renderHome();

  expect(screen.getByRole('heading', { name: 'エリアを選んでください' })).toBeInTheDocument();
  expect(screen.getAllByRole('button')).toHaveLength(3);
});
