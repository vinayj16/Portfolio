/**
 * Utility functions to test the notification system
 * These can be used in the browser console for testing
 */

export const testNotifications = (notificationHook) => {
  const { showSuccess, showError, showWarning, showInfo } = notificationHook;

  console.log('🧪 Testing Notification System...');

  // Test success notification
  setTimeout(() => {
    showSuccess('✅ Success notification test!', {
      title: 'Test Success'
    });
  }, 500);

  // Test error notification
  setTimeout(() => {
    showError('❌ Error notification test!', {
      title: 'Test Error'
    });
  }, 1000);

  // Test warning notification
  setTimeout(() => {
    showWarning('⚠️ Warning notification test!', {
      title: 'Test Warning'
    });
  }, 1500);

  // Test info notification
  setTimeout(() => {
    showInfo('ℹ️ Info notification test!', {
      title: 'Test Info'
    });
  }, 2000);

  console.log('🎉 All notification tests queued!');
};

export const showWelcomeNotification = (notificationHook) => {
  const { showSuccess } = notificationHook;
  
  showSuccess('🎉 Welcome to your professional portfolio!', {
    title: 'Portfolio Loaded',
    autoHideDuration: 4000
  });
};

export const showPhotoUploadedNotification = (notificationHook) => {
  const { showSuccess } = notificationHook;
  
  showSuccess('📸 Profile photo loaded successfully!', {
    title: 'Photo Updated',
    autoHideDuration: 3000
  });
};