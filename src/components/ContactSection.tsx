import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-tech-bg-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main CTA */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold text-tech-text-dark mb-6 transform hover:scale-105 transition-transform duration-300">
            Have an Idea?
          </h2>
          <p className="text-2xl md:text-3xl text-tech-primary mb-8 font-light">
            Let's Talk about it
          </p>
          
          <Button 
            variant="tech-gradient" 
            size="lg" 
            className="text-xl px-12 py-6 transform hover:scale-105 hover:shadow-tech transition-all duration-300"
          >
            Get Started Today
            <ArrowRight className="w-6 h-6 ml-3" />
          </Button>
        </div>
        
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-500 border-0 bg-white transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-tech-text-dark mb-4 group-hover:text-tech-primary transition-colors duration-300">
                Email Us
              </h3>
              <p className="text-tech-primary font-medium group-hover:text-tech-accent transition-colors duration-300">
                hello@vulturelines.com
              </p>
            </div>
          </Card>
          
          <Card className="group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-500 border-0 bg-white transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-tech-text-dark mb-4 group-hover:text-tech-primary transition-colors duration-300">
                Call Us
              </h3>
              <p className="text-tech-primary font-medium group-hover:text-tech-accent transition-colors duration-300">
                +91 9876543210
              </p>
            </div>
          </Card>
          
          <Card className="group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-500 border-0 bg-white transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-tech-text-dark mb-4 group-hover:text-tech-primary transition-colors duration-300">
                Visit Us
              </h3>
              <p className="text-tech-primary font-medium group-hover:text-tech-accent transition-colors duration-300">
                Chennai, Tamil Nadu
              </p>
            </div>
          </Card>
        </div>
        
        {/* Secondary CTA */}
        <div className="text-center mt-20 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-3xl md:text-4xl font-bold text-tech-text-dark mb-4">
            Have an Idea?
          </h3>
          <p className="text-xl text-tech-primary mb-8">
            Let's Talk about it
          </p>
          <Button 
            variant="tech-outline" 
            size="lg" 
            className="text-lg px-10 py-4 transform hover:scale-105 transition-all duration-300"
          >
            Get Started Today
          </Button>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-tech-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-tech-accent/5 rounded-full blur-3xl animate-breathing"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-tech-primary/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-tech-accent/30 rounded-full animate-gentle-bounce" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-tech-secondary/10 rounded-full animate-breathing" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
};