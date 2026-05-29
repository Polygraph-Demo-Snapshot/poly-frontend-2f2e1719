import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import App from './app';

function mockFetch(titleResponse: Promise<Response>) {
  vi.spyOn(globalThis, 'fetch').mockImplementation(
    (url: string | URL | Request) => {
      if (String(url).includes('/api/app-title')) {
        return titleResponse;
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as unknown as Response);
    },
  );
}

describe('App title', () => {
  beforeEach(() => {
    document.title = 'PolyShopping';
    vi.restoreAllMocks();
  });

  it('fetches and sets the app title from the backend', async () => {
    mockFetch(
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve('Awesome Store'),
      } as unknown as Response),
    );

    render(<App />);

    await waitFor(() => {
      expect(document.title).toBe('Awesome Store');
    });
  });

  it('keeps the fallback title when the fetch fails', async () => {
    mockFetch(Promise.reject(new Error('Network error')));

    render(<App />);

    await waitFor(() => {
      expect(document.title).toBe('PolyShopping');
    });
  });

  it('keeps the fallback title on a non-ok response', async () => {
    mockFetch(
      Promise.resolve({
        ok: false,
      } as unknown as Response),
    );

    render(<App />);

    await waitFor(() => {
      expect(document.title).toBe('PolyShopping');
    });
  });
});
