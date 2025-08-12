import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider , createTheme } from '@mui/material/styles';

import Hero from '../Hero';
import { NotificationProvider } from '../NotificationSystem';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
  useAnimation: () => ({
    start: jest.fn(),
  }),
}));

// Mock react-scroll
jest.mock('react-scroll', () => ({
  Link: ({ children, ...props }) => <div {...props}>{children}</div>,
}));

// Mock custom hooks
jest.mock('../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => ({
    elementRef: { current: null },
    isIntersecting: true,
    hasIntersected: true,
  }),
}));

const theme = createTheme();

const renderWithProviders = (component) => {
  return render(
    <ThemeProvider theme={theme}>
      <NotificationProvider>
        {component}
      </NotificationProvider>
    </ThemeProvider>
  );
};

describe('Hero Component', () => {
  test('renders hero section with name', () => {
    renderWithProviders(<Hero />);
    
    expect(screen.getByText(/Hi, I'm Palli Vinay/i)).toBeInTheDocument();
  });

  test('renders action buttons', () => {
    renderWithProviders(<Hero />);
    
    expect(screen.getByText(/View My Work/i)).toBeInTheDocument();
    expect(screen.getByText(/Download Resume/i)).toBeInTheDocument();
  });

  test('renders skills chips', () => {
    renderWithProviders(<Hero />);
    
    expect(screen.getByText(/JavaScript/i)).toBeInTheDocument();
    expect(screen.getByText(/React/i)).toBeInTheDocument();
  });

  test('renders social links', () => {
    renderWithProviders(<Hero />);
    
    // Check if social links container exists
    const socialLinks = screen.getAllByRole('link');
    expect(socialLinks.length).toBeGreaterThan(0);
  });
});