/*
 * The one flow a visitor comes for: a dish added to the cart is counted on
 * the cart button.
 */
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('a dish added to the cart is counted on the cart button', () => {
  render(<App />);
  const cart = screen.getByRole('button', { name: /cart/i, expanded: false });
  fireEvent.click(screen.getAllByRole('button', { name: /add to cart/i })[0]);
  expect(within(cart).getByText('1')).toBeInTheDocument();
});
