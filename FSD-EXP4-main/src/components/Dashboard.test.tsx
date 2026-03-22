import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard snapshots', () => {
  test('loading state', () => {
    const { container } = render(<Dashboard state="loading" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('empty state', () => {
    const { container } = render(<Dashboard state="empty" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('error state', () => {
    const { container } = render(<Dashboard state="error" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('loaded state with data', () => {
    const { container } = render(<Dashboard state="loaded" data={['Item 1', 'Item 2']} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});