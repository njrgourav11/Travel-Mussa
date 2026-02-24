import HeroSection from '@/components/home/HeroSection';
import FeaturedTrips from '@/components/home/FeaturedTrips';
import DestinationsGrid from '@/components/home/DestinationsGrid';
import WhyUs from '@/components/home/WhyUs';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturedTrips />
            <DestinationsGrid />
            <WhyUs />
            <Testimonials />
            <Newsletter />
        </>
    );
}
