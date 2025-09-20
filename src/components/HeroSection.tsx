import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="home" className="relative min-h-[200vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background Video with Parallax - Extended to cover stats section */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-out"
        style={{ 
          transform: `translateY(${scrollY * 0.5}px)` 
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/video/DRONE .mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      
      {/* Floating particles - Extended throughout the entire height */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-tech-primary/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-tech-accent/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-tech-secondary/10 rounded-full animate-breathing" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-tech-primary/25 rounded-full animate-gentle-bounce" style={{ animationDelay: '3s' }}></div>
        {/* Additional particles for extended area */}
        <div className="absolute top-3/4 left-1/5 w-1.5 h-1.5 bg-tech-accent/15 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-5/6 right-1/5 w-2 h-2 bg-tech-primary/20 rounded-full animate-breathing" style={{ animationDelay: '5s' }}></div>
        <div className="absolute top-7/8 left-2/3 w-1 h-1 bg-tech-secondary/15 rounded-full animate-gentle-bounce" style={{ animationDelay: '6s' }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-tech-text-light mb-6 tracking-wide leading-tight">
          We use technology to
          <span className="block text-transparent bg-gradient-tech bg-clip-text">
            power your business
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-tech-text-light/90 mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Transform your ideas into powerful digital solutions with our expert team of developers, designers, and innovators.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Button
            variant="tech-gradient"
            size="lg"
            className="min-w-[200px] transition-all duration-300 hover:scale-105 text-lg px-8 py-4"
          >
            Get Free Prototype
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button
            variant="tech-outline"
            size="lg"
            className="min-w-[200px] transition-all duration-300 hover:scale-105 text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-tech-text-dark"
          >
            Scroll to Explore
            <ChevronDown className="w-5 h-5 ml-2" />
          </Button>
        </div>
        
        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-tech-text-light/70 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex flex-col items-center animate-gentle-bounce">
            <div className="w-6 h-10 border-2 border-tech-text-light/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-tech-text-light/50 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};