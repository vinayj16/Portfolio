import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { NotificationProvider, useNotification } from '../NotificationSystem';

// Test component that uses the notification system
const TestComponent = () => {
  const { showSuccess, showError, showWarning, showInfo } = useNotification();

  return (
    <div>
      <button onClick={() => showSuccess('Success message')}>
        Show Success
      </button>
      <button onClick={() => showError('Error message')}>
        Show Error
      </button>
      <button onClick={() => showWarning('Warning message')}>
        Show Warning
      </button>
      <button onClick={() => showInfo('Info message')}>
        Show Info
      </button>
    </div>
  );
};

describe('NotificationSystem', () => {
  test('renders without crashing', () => {
    render(
      <NotificationProvider>
        <TestComponent />
      </NotificationProvider>
    );

    expect(screen.getByText('Show Success')).toBeInTheDocument();
    expect(screen.getByText('Show Error')).toBeInTheDocument();
    expect(screen.getByText('Show Warning')).toBeInTheDocument();
    expect(screen.getByText('Show Info')).toBeInTheDocument();
  });

  test('shows success notification', async () => {
    render(
      <NotificationProvider>
        <TestComponent />
      </NotificationProvider>
    );

    const successButton = screen.getByText('Show Success');
    
    act(() => {
      successButton.click();
    });

    // Check if notification appears
    expect(screen.getByText('Success message')).toBeInTheDocument();
  });

  test('shows error notification', async () => {
    render(
      <NotificationProvider>
        <TestComponent />
      </NotificationProvider>
    );

    const errorButton = screen.getByText('Show Error');
    
    act(() => {
      errorButton.click();
    });

    // Check if notification appears
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });
});