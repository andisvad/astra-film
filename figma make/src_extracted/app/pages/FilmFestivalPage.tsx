import { useState, useEffect } from 'react';
import { AstraHeader } from '../components/AstraHeader';
import AfDesktop from '../../imports/AfDesktop';
import AfMobile from '../../imports/AfMobile';

export function FilmFestivalPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Calculate scale for responsive design
      const targetWidth = mobile ? 375 : 1440;
      const currentWidth = window.innerWidth;
      const newScale = currentWidth / targetWidth;
      setScale(Math.min(newScale, 1));
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const renderContent = () => {
    if (isMobile) {
      return <AfMobile />;
    }
    return <AfDesktop />;
  };

  return (
    <div className="relative min-h-screen bg-white flex flex-col">
      <AstraHeader />
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: isMobile ? "375px" : "1440px",
          height: isMobile ? "auto" : "100%",
          minHeight: isMobile ? "auto" : "100vh",
        }}
      >
        {renderContent()}
      </div>
    </div>
  );
}
