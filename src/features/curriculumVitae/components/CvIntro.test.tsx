import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import CvIntro from './CvIntro';

describe('CvIntro', () => {
  it('links to the English CV download', () => {
    render(<CvIntro />);

    expect(
      screen.getByRole('link', { name: 'Download CV (English)' }),
    ).toHaveAttribute('href', '/cv/jiri-chara-cv-en.pdf');
  });

  it('links to the German Lebenslauf download', () => {
    render(<CvIntro />);

    expect(
      screen.getByRole('link', { name: 'Lebenslauf herunterladen (Deutsch)' }),
    ).toHaveAttribute('href', '/cv/jiri-chara-lebenslauf-de.pdf');
  });
});
