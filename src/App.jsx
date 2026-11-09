import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { initGlobalAnalyticsListeners } from './utils/analytics';
import { captureFirstTouchAttribution } from './utils/utm';

export default function App() {
  useEffect(() => {
    captureFirstTouchAttribution();
    initGlobalAnalyticsListeners();
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </Router>
  );
}
