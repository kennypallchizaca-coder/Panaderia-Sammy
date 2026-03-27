import React from 'react';
import Navbar from '../components/layout/Navbar/Navbar';
import Footer from '../components/layout/Footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="home-main">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
