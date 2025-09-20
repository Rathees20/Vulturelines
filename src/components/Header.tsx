import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            {!logoError ? (
              <img 
                src="/Vultureline_img.png" 
                alt="Vulturelines Logo" 
                className="h-12 w-auto hover:scale-105 transition-transform duration-300 cursor-v-custom"
                onError={() => setLogoError(true)}
              />
            ) : (
              <h1 className="text-2xl font-bold text-white hover:scale-105 transition-transform duration-300">
                
              </h1>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">Home</a>
              <a href="#services" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">Services</a>
              <a href="#projects" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">Projects</a>
              <a href="#about" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">About</a>
              <a href="#contact" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">Contact</a>
            </div>
          </nav>

          {/* CTA Button and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* <Button variant="tech-primary" className="hidden md:inline-flex transform hover:scale-105 transition-all duration-300">
              Get Started
            </Button> */}
            
            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-white hover:text-gray-300 transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-white hover:text-gray-300 transition-colors duration-300">Home</a>
              <a href="#services" className="block px-3 py-2 text-white hover:text-gray-300 transition-colors duration-300">Services</a>
              <a href="#projects" className="block px-3 py-2 text-white hover:text-gray-300 transition-colors duration-300">Projects</a>
              <a href="#about" className="block px-3 py-2 text-white hover:text-gray-300 transition-colors duration-300">About</a>
              <a href="#contact" className="block px-3 py-2 text-white hover:text-gray-300 transition-colors duration-300">Contact</a>
              <div className="px-3 py-2">
                {/* <Button variant="tech-primary" className="w-full">
                  Get Started
                </Button> */}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};