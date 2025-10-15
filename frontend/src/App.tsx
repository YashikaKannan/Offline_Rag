import { useState } from 'react';
import LandingPage from './components/LandingPage';
import UserPage from './components/UserPage';

type Page = 'landing' | 'user';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  return (
    <div className="font-['Inter',sans-serif]">
      {currentPage === 'landing' ? (
        <LandingPage onNavigateToUser={() => setCurrentPage('user')} />
      ) : (
        <UserPage onNavigateBack={() => setCurrentPage('landing')} />
      )}
    </div>
  );
}

export default App;
