import { HeroCarousel } from "../components/HeroCarousel";
import { CategorySection } from "../components/CategorySection";
import { RecommendationSection } from "../components/RecommendationSection";
import { PopularAuthorsSection } from "../components/PopularAuthorsSection";
import { Separator } from "@/components/ui/separator";

export function HomePage() {
  return (
    <div className="container mx-auto px-4 py-6 space-y-10">
      <HeroCarousel />
      <CategorySection />
      <RecommendationSection />
      <Separator />
      <PopularAuthorsSection />
    </div>
  );
}
