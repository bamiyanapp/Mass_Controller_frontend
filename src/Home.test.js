import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Home from './Home';

function LocationProbe() {
  const location = useLocation();
  return <p>現在地: {location.pathname}</p>;
}

test('エリアを選ぶと対応する混雑状況のパスへ移動する', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/congestion/:area" element={<LocationProbe />} />
      </Routes>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: '大浴場' }));
  expect(screen.getByText('現在地: /congestion/daiyokujo')).toBeInTheDocument();
});

test('3つのエリアのボタンが表示される', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  expect(screen.getByRole('button', { name: '食堂' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '大浴場' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'コミュニティスペース' })).toBeInTheDocument();
});
