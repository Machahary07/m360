'use client';

import { useState, useEffect } from 'react';
import PageLoader from '@/components/PageLoader';
import Header from '@/components/Header';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [showLoader, setShowLoader] = useState(true);
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedBefore');
    
    if (!hasVisited) {
      localStorage.setItem('hasVisitedBefore', 'true');
      
      const timer = setTimeout(() => {
        setShowLoader(false);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      setShowLoader(false);
      setIsFirstVisit(false);
    }
  }, []);

  if (showLoader && isFirstVisit) {
    return <PageLoader />;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
