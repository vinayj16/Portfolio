import React, { useMemo, useState, useEffect } from 'react';
import { Box, CssBaseline, useMediaQuery } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { HashRouter as Router } from 'react-router-dom';

import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollProgress from './components/ScrollProgress';
import FloatingActionButton from './components/FloatingActionButton';
import { NotificationProvider } from './components/NotificationSystem';
import SEOHead from './components/SEOHead';
import { getTheme } from './styles/theme';
import './index.css';

// Create theme context
export const ColorModeContext = React.createContext({
  toggleColorMode: () => {},
  mode: 'light'
});

function App() {
  // Get system theme preference
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  
  // Check for saved theme preference or use system preference
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem('themeMode');
    if (savedMode) return savedMode;
    return prefersDarkMode ? 'dark' : 'light';
  });

  // Update localStorage when mode changes
  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  // Memoized theme object
  const theme = useMemo(() => getTheme(mode), [mode]);

  // Color mode context value
  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
      mode,
    }),
    [mode]
  );

  return (
    <ErrorBoundary>
      <NotificationProvider>
        <ColorModeContext.Provider value={colorMode}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <SEOHead />
            <ScrollProgress />
            <ParticlesBackground />
            <Router>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: '100vh',
                  bgcolor: 'background.default',
                  color: 'text.primary',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                }}
              >
                <Header />
                <Box
                  component="main"
                  sx={{
                    flexGrow: 1,
                    py: { xs: 3, sm: 4, md: 5 },
                    px: { xs: 2, sm: 3, md: 4 },
                  }}
                >
                  <MainContent />
                </Box>
                <Footer />
                <FloatingActionButton />
              </Box>
            </Router>
          </ThemeProvider>
        </ColorModeContext.Provider>
      </NotificationProvider>
    </ErrorBoundary>
  );
}

export default App;