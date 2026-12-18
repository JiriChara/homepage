import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Introduction from './Introduction';

describe('Introduction', () => {
  it('introduces Jiří and his experience', () => {
    render(<Introduction />);

    expect(screen.getByText(/Welcome, visitor!/)).toBeInTheDocument();
    expect(screen.getByText(/over 15 years of/)).toBeInTheDocument();
    expect(screen.getByText(/open to a new role in Germany/)).toBeInTheDocument();
    expect(screen.getByText(/design systems and/)).toBeInTheDocument();
    expect(screen.getByText(/800 GitHub stars/)).toBeInTheDocument();
  });
});
