import { describe, test, expect } from 'vitest';
import { COFFEE_DEFAULT_MODEL } from './coffee.js';
import { RECOMMENDED_MODELS } from './ai-models.js';

describe('default AI model configuration', () => {
  test('COFFEE_DEFAULT_MODEL should be gemini-2.5-flash to avoid quota limits', () => {
    expect(COFFEE_DEFAULT_MODEL).toBe('google/gemini-2.5-flash');
  });

  test('RECOMMENDED_MODELS.BEST should be gemini-2.5-flash to avoid quota limits', () => {
    expect(RECOMMENDED_MODELS.BEST).toBe('google/gemini-2.5-flash');
  });
});
