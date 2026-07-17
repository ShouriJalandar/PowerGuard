import { useState, useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <AppRoutes />
    </>
  );
}

export default App;
