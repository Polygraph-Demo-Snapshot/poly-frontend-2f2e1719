import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getAppTitle } from './data-access-products';

describe('getAppTitle', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the title from a successful response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve('My Store'),
    } as Response);

    const title = await getAppTitle();
    expect(title).toBe('My Store');
  });

  it('throws when the response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
    } as Response);

    await expect(getAppTitle()).rejects.toThrow('Failed to fetch app title');
  });

  it('throws on network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'));

    await expect(getAppTitle()).rejects.toThrow('Network error');
  });
});
