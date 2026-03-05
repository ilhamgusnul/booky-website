import { useEffect, useState, useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import banner from "@/assets/banner.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const SLIDES = [banner, banner, banner];

export function HeroCarousel() {
  const plugin = useRef(Autoplay({ delay: 3500, stopOnInteraction: false }));

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="w-full">
      <Carousel
        plugins={[plugin.current]}
        setApi={setApi}
        opts={{ loop: true }}
        className="w-full"
      >
        <CarouselContent>
          {SLIDES.map((src, idx) => (
            <CarouselItem key={idx}>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={src}
                  alt={`Banner ${idx + 1}`}
                  className="w-full h-[133px] md:h-[441px] object-cover"
                  draggable={false}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => api?.scrollTo(idx)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              idx === current ? "bg-primary" : "bg-muted-foreground/30",
            )}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
