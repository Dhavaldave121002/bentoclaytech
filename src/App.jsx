import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { initGlobalAnalyticsListeners } from './utils/analytics';

export default function App() {
  useEffect(() => {
    initGlobalAnalyticsListeners();
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
