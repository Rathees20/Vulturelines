import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "A",
    name: "ABC",
    role: "Managing Director",
    company: "Green Solutions",
    content: "Been working with them for years. Have contacted them multiple times with different queries; good team with great intellect.",
    rating: 5
  },
  {
    id: "SJ", 
    name: "Sarah Johnson",
    role: "CTO",
    company: "TechForward Inc",
    content: "Outstanding results and exceptional service. They transformed our digital presence completely.",
    rating: 5
  },
  {
    id: "MC",
    name: "Michael Chen", 
    role: "Product Manager",
    company: "InnovateCorp",
    content: "Professional, reliable, and innovative. Couldn't ask for a better development partner.",
    rating: 5
  }
];

export const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("animate-fade-in-up");
              entry.target.classList.remove("opacity-0");
            }, index * 150);
          }
        });
      },
      { threshold: 0.1 }
    );

    const testimonialCards = sectionRef.current?.querySelectorAll(".testimonial-card");
    testimonialCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-tech-text-dark mb-6 transform hover:scale-105 transition-transform duration-300">
            Clients who trust us
          </h2>
          <p className="text-xl text-tech-text-dark/80 max-w-4xl mx-auto">
            Hear from our satisfied clients about their experience working with VULTURELINES.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className="testimonial-card opacity-0 group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-700 border-0 bg-white transform hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="p-8">
                {/* Stars */}
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star 
                      key={starIndex}
                      className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" 
                      style={{ animationDelay: `${starIndex * 100}ms` }}
                    />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-tech-text-dark/90 leading-relaxed mb-6 text-lg group-hover:text-tech-text-dark transition-colors duration-300">
                  "{testimonial.content}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-tech rounded-full flex items-center justify-center font-bold text-white mr-4 group-hover:scale-110 transition-transform duration-300">
                    {testimonial.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-tech-text-dark group-hover:text-tech-primary transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-tech-text-dark/70 text-sm">
                      {testimonial.role}
                    </p>
                    <p className="text-tech-primary text-sm font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative quote mark */}
              <div className="absolute top-4 right-4 text-6xl text-tech-primary/10 font-serif group-hover:text-tech-primary/20 transition-colors duration-300">
                "
              </div>
            </Card>
          ))}
        </div>
        
        {/* Trust indicator */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-2xl font-semibold text-tech-primary mb-2">
            Trusted by leading companies
          </p>
          <div className="w-24 h-1 bg-gradient-tech mx-auto rounded-full"></div>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-tech-primary/5 rounded-full blur-3xl animate-breathing"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-tech-accent/5 rounded-full blur-3xl animate-float"></div>
    </section>
  );
};