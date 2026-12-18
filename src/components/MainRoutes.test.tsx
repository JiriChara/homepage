import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import MainRoutes from './MainRoutes';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <MainRoutes />
    </MemoryRouter>,
  );
}

describe('MainRoutes', () => {
  it('renders the home page at /', () => {
    renderAt('/');

    expect(screen.getByText(/Welcome, visitor!/)).toBeInTheDocument();
  });

  it('renders the CV page at /cv', () => {
    renderAt('/cv');

    expect(
      screen.getByRole('heading', { name: 'Curriculum Vitae' }),
    ).toBeInTheDocument();
  });

  it('renders the not found page for unknown routes', () => {
    renderAt('/no-such-page');

    expect(screen.getByText(/404|not found/i)).toBeInTheDocument();
  });
});
