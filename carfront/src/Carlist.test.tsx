
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, test, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';

import Carlist from './components/Carlist';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('Carlist tests', () => {

  test('component renders', () => {
    render(<Carlist />, { wrapper: createWrapper() });

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  test('Cars are fetched', async () => {
    render(<Carlist />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText(/New Car/i)).toBeInTheDocument();
    });
  });

  test('Open new car modal', async () => {
    const user = userEvent.setup();

    render(<Carlist />, { wrapper: createWrapper() });

    const newCarButton = await screen.findByText(/New Car/i);
    await user.click(newCarButton);

    expect(await screen.findByText(/Save/i)).toBeInTheDocument();
  });

});
