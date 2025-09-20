import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, TrendingUp } from "lucide-react";

const projects = [
  {
    id: "A",
    title: "Revolutionary trading platform with enhanced user experience",
    category: ["Mobile", "Design", "Development", "Trading"],
    metric: "Orders per day",
    improvement: "0 → 960%",
    description: "Revolutionary trading platform with enhanced user experience",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop"
  },
  {
    id: "S", 
    title: "Streamlined workflow management system",
    category: ["Mobile", "Web", "Design", "Development"],
    metric: "Turnaround Time",
    improvement: "30 days to 24 hours",
    description: "Streamlined workflow management system",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    id: "G",
    title: "E-commerce platform with advanced analytics", 
    category: ["Web", "Design", "Development"],
    metric: "Revenue increase & improved delivery time",
    improvement: "7x increase in revenue & 20%",
    description: "E-commerce platform with advanced analytics",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
  }
];

const achievements = [
  { number: "960%", label: "Average Growth" },
  { number: "95%", label: "Faster Delivery" },
  { number: "7x", label: "Revenue Increase" }
];

export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !containerRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const sectionTop = scrollTop + rect.top;
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;

      // Calculate when projects section becomes active - only when it enters viewport
      const projectsStart = sectionTop;
      const projectsEnd = sectionTop + sectionHeight;
      
      // Only start animation when projects section is actually in view
      if (scrollTop < projectsStart) {
        // Before projects section - no movement
        containerRef.current.style.transform = `translateX(0px)`;
        setProgress(0);
        return;
      }

      // Calculate animation end point (80% through the section)
      const animationEnd = projectsStart + (projectsEnd - projectsStart) * 0.8;
      
      if (scrollTop > animationEnd) {
        // Animation completed - show all cards and keep them stable
        containerRef.current.style.transform = `translateX(${
          -(projects.length - 1) * 500
        }px)`;
        setProgress(1);
        return;
      }

      // Calculate progress within the projects section - animation completes before section ends
      const sectionProgress = Math.max(
        0,
        Math.min(1, (scrollTop - projectsStart) / (animationEnd - projectsStart))
      );

      // Apply smooth easing for continuous movement
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const progress = easeOutCubic(sectionProgress);

      // Update transform - each card moves in one by one
      containerRef.current.style.transform = `translateX(${
        -progress * (projects.length - 1) * 500
      }px)`;

      setProgress(progress);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    handleScroll(); // initial call

    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, []);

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

    const projectCards = sectionRef.current?.querySelectorAll(".project-card");
    projectCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4 bg-tech-bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-tech-text-dark mb-6 transform hover:scale-105 transition-transform duration-300">
            Projects
          </h2>
          <p className="text-xl text-tech-text-dark/80 max-w-4xl mx-auto">
            Discover how we've helped businesses achieve remarkable growth and success through innovative technology solutions.
          </p>
        </div>
        
        {/* Horizontal scroll container */}
        <div className="relative h-[700px] overflow-hidden mb-16">
          <div
            ref={containerRef}
            className="flex gap-8 absolute top-0 left-0 transition-transform will-change-transform"
            style={{ width: `${projects.length * 500}px` }}
          >
            {projects.map((project, index) => (
              <Card 
                key={project.id}
                className="project-card opacity-0 group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-700 border-0 bg-white flex-shrink-0"
                style={{
                  width: "460px",
                  height: "600px",
                  transition: "transform 0.5s ease, opacity 0.5s ease",
                  animationDelay: `${index * 200}ms`
                }}
              >
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Project ID */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-tech-primary text-xl group-hover:scale-110 transition-transform duration-300">
                  {project.id}
                </div>
              </div>
              
              <div className="p-6">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.category.map((cat, catIndex) => (
                    <span 
                      key={catIndex}
                      className="px-3 py-1 bg-tech-surface text-tech-text-dark text-sm rounded-full group-hover:bg-tech-primary group-hover:text-white transition-colors duration-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                
                {/* Metric */}
                <div className="mb-4">
                  <p className="text-tech-text-dark/80 text-sm mb-1">{project.metric}</p>
                  <p className="text-2xl font-bold text-tech-primary group-hover:text-tech-accent transition-colors duration-300">
                    {project.improvement}
                  </p>
                </div>
                
                <Button 
                  variant="tech-ghost" 
                  className="text-tech-primary hover:bg-tech-primary hover:text-white transition-all duration-300 mb-4"
                >
                  Find out how!
                </Button>
                
                <p className="text-tech-text-dark/80 leading-relaxed mb-4 group-hover:text-tech-text-dark transition-colors duration-300">
                  {project.description}
                </p>
                
                <Button 
                  variant="tech-outline" 
                  className="w-full group-hover:bg-tech-primary group-hover:text-white group-hover:border-tech-primary transition-all duration-300"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center mb-16">
          <div className="flex space-x-2">
            {projects.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  Math.abs(progress * (projects.length - 1) - index) < 0.5
                    ? "bg-tech-primary scale-125"
                    : "bg-tech-primary/30"
                }`}
              />
            ))}
          </div>
        </div>
        
        {/* View All Projects Button */}
        <div className="text-center mb-16">
          <Button variant="tech-primary" size="lg" className="transform hover:scale-105 transition-all duration-300">
            View all projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
        
        {/* Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="project-card opacity-0 text-center group cursor-pointer"
              style={{ animationDelay: `${(index + 3) * 200}ms` }}
            >
              <div className="transform hover:scale-110 transition-all duration-300">
                <div className="flex items-center justify-center mb-4">
                  <TrendingUp className="w-8 h-8 text-tech-primary mr-3 group-hover:text-tech-accent transition-colors duration-300" />
                  <h3 className="text-4xl md:text-5xl font-bold text-tech-primary group-hover:text-tech-accent transition-colors duration-300">
                    {achievement.number}
                  </h3>
                </div>
                <p className="text-tech-text-dark/80 font-medium group-hover:text-tech-text-dark transition-colors duration-300">
                  {achievement.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};