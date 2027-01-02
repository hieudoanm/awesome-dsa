import { describe, expect, it } from 'vitest';
import { resolveEmbed } from '../noteEmbeds';

describe('resolveEmbed', () => {
  it('throws a descriptive error for unknown embeds', () => {
    expect(() => resolveEmbed('missing')).toThrow(
      'note: unknown embed "missing", expected one of: none'
    );
  });
});
