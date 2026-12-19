import { render, screen } from '@testing-library/react';
import App from './App';

test('エリア選択画面が表示される', () => {
  window.history.pushState({}, '', '/Mass_Controller_frontend/');
  render(<App />);
  expect(screen.getByText('エリアを選んでください')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '食堂' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '大浴場' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'コミュニティスペース' })).toBeInTheDocument();
});
