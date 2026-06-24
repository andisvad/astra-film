import { ReactNode } from "react";
import { Header } from "./Header";
import { AffNavbar } from "./AffNavbar";
import { AfNavbar } from "./AfNavbar";
import { Footer } from "./Footer";
import { NewsletterSection } from "./NewsletterSection";
import { DonationSection } from "./DonationSection";

interface PageLayoutProps {
  children: ReactNode;
  showNewsletter?: boolean;
  showDonation?: boolean;
  maxWidth?: 'full' | 'container';
  navbarType?: 'simple' | 'aff' | 'af';
}

export function PageLayout({ 
  children, 
  showNewsletter = true, 
  showDonation = true,
  maxWidth = 'container',
  navbarType = 'aff'
}: PageLayoutProps) {
  const renderNavbar = () => {
    switch (navbarType) {
      case 'aff':
        return <AffNavbar />;
      case 'af':
        return <AfNavbar />;
      case 'simple':
      default:
        return <Header />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {renderNavbar()}
      
      <main className="flex-1 pt-[82px]">
        {children}
      </main>

      {/* Newsletter & Donation Sections */}
      {(showNewsletter || showDonation) && (
        <div className={`${maxWidth === 'container' ? 'px-4 lg:px-16' : ''} py-12 lg:py-16`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
            {showNewsletter && (
              <div>
                <NewsletterSection />
              </div>
            )}
            {showDonation && (
              <div>
                <DonationSection />
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}