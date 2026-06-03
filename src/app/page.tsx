import { Hero } from "@/components/home/hero";
import { FeaturedPackages } from "@/components/home/featured-packages";
import { PopularDestinations } from "@/components/home/popular-destinations";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { SpecialOffers } from "@/components/home/special-offers";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { TravelInspiration } from "@/components/home/travel-inspiration";
import { Newsletter } from "@/components/home/newsletter";
import { getDestinations, getFeaturedReviews } from "@/lib/data";

export default function Home() {
  const destinations = getDestinations();
  const reviews = getFeaturedReviews(6);

  return (
    <>
      <Hero destinations={destinations} />
      <FeaturedPackages />
      <PopularDestinations />
      <WhyChooseUs />
      <SpecialOffers />
      <ReviewsCarousel reviews={reviews} />
      <TravelInspiration />
      <Newsletter />
    </>
  );
}
