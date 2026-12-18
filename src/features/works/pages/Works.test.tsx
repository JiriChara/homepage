import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Works from './Works';

describe('Works', () => {
  it('links to the open-source libraries', () => {
    render(<Works />);

    expect(
      screen.getByRole('link', { name: 'vue-kindergarten' }),
    ).toHaveAttribute('href', 'https://github.com/JiriChara/vue-kindergarten');
    expect(screen.getByText(/309 GitHub stars/)).toBeInTheDocument();
  });

  it('shows the current Garmin project', () => {
    render(<Works />);

    expect(screen.getByText(/32 device profiles/)).toBeInTheDocument();
  });
});
