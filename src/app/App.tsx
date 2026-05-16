import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { useEffect } from 'react';

function App() {
  // Suppress MetaMask and other browser extension errors
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args: any[]) => {
      const errorMessage = args.join(' ').toLowerCase();
      
      // Filter out MetaMask and browser extension errors
      if (
        errorMessage.includes('metamask') ||
        errorMessage.includes('chrome-extension://') ||
        errorMessage.includes('moz-extension://') ||
        errorMessage.includes('safari-extension://')
      ) {
        return; // Suppress these errors
      }
      
      // Log all other errors normally
      originalError.apply(console, args);
    };

    // Also suppress unhandled promise rejections from extensions
    const handleRejection = (event: PromiseRejectionEvent) => {
      const errorMessage = event.reason?.toString().toLowerCase() || '';
      if (
        errorMessage.includes('metamask') ||
        errorMessage.includes('chrome-extension://') ||
        errorMessage.includes('moz-extension://') ||
        errorMessage.includes('safari-extension://')
      ) {
        event.preventDefault(); // Suppress these rejections
      }
    };

    window.addEventListener('unhandledrejection', handleRejection);

    return () => {
      console.error = originalError;
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  return (
    <AuthProvider>
      <AppProvider>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;