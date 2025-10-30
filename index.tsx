import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-accent/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 py-20 animate-in fade-in duration-1000">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Name */}
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent animate-in slide-in-from-bottom-4 duration-700">
              Amine Hkimi
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl font-light text-muted-foreground animate-in slide-in-from-bottom-6 duration-700 delay-200">
            Aspiring Frontend Developer
          </p>

          {/* CTA Button */}
          <div className="pt-6 animate-in slide-in-from-bottom-8 duration-700 delay-300">
            <Button 
              variant="hero" 
              size="lg"
              className="text-lg px-10 py-6 h-auto font-semibold"
              onClick={() => console.log("View Projects clicked")}
            >
              View My Projects
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-700" />
    </div>
  );
};

export default Index;