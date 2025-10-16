import heroImage from '@/assets/hero-sports.jpg';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero = ({ onShopNow }: HeroProps) => {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
      </div>
      
      <div className="container relative z-10 mx-auto h-full px-4">
        <div className="flex h-full max-w-2xl flex-col justify-center">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground md:text-6xl">
            Elevate Your Game
          </h1>
          <p className="mb-8 text-xl text-muted-foreground">
            Discover premium sports gear for the entire family. Quality equipment that inspires greatness.
          </p>
          <div className="flex gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              onClick={onShopNow}
            >
              Shop Now
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2"
            >
              Explore Categories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
