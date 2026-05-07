import Nav from './Nav';
import Footer from './Footer';
import FinalCTA from './FinalCTA';

interface InnerPageLayoutProps {
  children: React.ReactNode;
  hideCta?: boolean;
}

export default function InnerPageLayout({ children, hideCta }: InnerPageLayoutProps) {
  return (
    <>
      <Nav />
      <main>
        {children}
        {!hideCta && <FinalCTA />}
      </main>
      <Footer />
    </>
  );
}
