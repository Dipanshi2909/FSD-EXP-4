import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form from './Form';

test('shows validation message when fields are empty', () => {
  render(<Form />);
  const form = screen.getByTestId('form');
  fireEvent.submit(form);
  expect(screen.getByText(/all fields are required/i)).toBeInTheDocument();
});

test('shows validation message for invalid email', async () => {
  const user = userEvent.setup();
  render(<Form />);
  const nameInput = screen.getByLabelText(/name/i);
  const emailInput = screen.getByLabelText(/email/i);
  const form = screen.getByTestId('form');
  await user.type(nameInput, 'John');
  await user.type(emailInput, 'invalidemail');
  fireEvent.submit(form);
  await waitFor(() => expect(screen.getByText(/invalid email/i)).toBeInTheDocument());
});

test('shows success message on valid submit', async () => {
  const user = userEvent.setup();
  render(<Form />);
  const nameInput = screen.getByLabelText(/name/i);
  const emailInput = screen.getByLabelText(/email/i);
  const form = screen.getByTestId('form');
  await user.type(nameInput, 'John');
  await user.type(emailInput, 'john@example.com');
  fireEvent.submit(form);
  expect(screen.getByText(/form submitted successfully/i)).toBeInTheDocument();
});