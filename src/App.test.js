import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Little Lemon title', () => {
  render(<App />);
  const titleElement = screen.getByRole('heading', { name: /Little Lemon/i, level: 1 });
  expect(titleElement).toBeInTheDocument();
});

test('renders Reserve a Table button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/Reserve a Table/i);
  expect(buttonElement).toBeInTheDocument();
});

test('renders This weeks specials title', () => {
  render(<App />);
  const specialsTitle = screen.getByText(/This weeks specials!/i);
  expect(specialsTitle).toBeInTheDocument();
});
