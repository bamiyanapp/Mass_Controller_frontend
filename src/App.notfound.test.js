import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('知らないURLでは案内を出し、エリア選択へ戻れる', () => {
  window.history.pushState({}, '', '/Mass_Controller_frontend/no-such-page');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'エリア選択に戻る' }));
  expect(screen.getByText('エリアを選んでください')).toBeInTheDocument();
});

test('トップではエリア選択が表示される', () => {
  window.history.pushState({}, '', '/Mass_Controller_frontend/');
  render(<App />);
  expect(screen.getByText('エリアを選んでください')).toBeInTheDocument();
  expect(screen.queryByText('ページが見つかりません')).not.toBeInTheDocument();
});
