import { describe, expect, it } from 'vitest';

import textToAnchorId from './textToAnchorId';

describe('textToAnchorId', () => {
  it('lowercases and replaces spaces with dashes', () => {
    expect(textToAnchorId('Employment History')).toBe('employment-history');
  });

  it('removes punctuation', () => {
    expect(textToAnchorId('Hobbies & Interests')).toBe('hobbies-interests');
  });

  it('collapses repeated whitespace', () => {
    expect(textToAnchorId('Skills   and  Tools')).toBe('skills-and-tools');
  });
});
