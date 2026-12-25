import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common';
import { ThemeProvider } from '@/context';
import { AppRouter } from '@/routes';

export function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <AppRouter />
            </BrowserRouter>
          </MotionConfig>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
