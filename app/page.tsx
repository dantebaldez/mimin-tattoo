import BookingSection from "../components/booking-section";
import HeroSection from "../components/hero-section";
import SiteHeader from "../components/site-header";
import StudioSection from "../components/studio-section";
import TattooGallery from "../components/tattoo-gallery"
import SiteFooter from "../components/site-footer";;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TattooGallery />
        <StudioSection />
        <BookingSection />
      </main>
			 <SiteFooter />
    </>
  );
}