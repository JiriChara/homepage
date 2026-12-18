import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Hero from './Hero';

describe('Hero', () => {
  it('shows the frontend architect headline', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Senior Frontend Engineer',
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Frontend Architect',
    );
  });

  it('shows the photo with alt text', () => {
    render(<Hero />);

    expect(screen.getByAltText(/Jiří Chára/)).toBeInTheDocument();
  });
});
