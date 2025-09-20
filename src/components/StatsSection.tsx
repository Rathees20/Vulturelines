import { useEffect, useRef } from "react";

const stats = [
  { number: "150+", label: "Happy customers" },
  { number: "1M+", label: "Delighted users" },
  { number: "70+", label: "Creative nerds" },
  { number: "400M+", label: "Transactions achieved" }
];

export const StatsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("animate-fade-in-up");
              entry.target.classList.remove("opacity-0");
            }, index * 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const statElements = sectionRef.current?.querySelectorAll(".stat-item");
    statElements?.forEach((stat) => observer.observe(stat));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item opacity-0 text-center group cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="transform hover:scale-110 transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:via-blue-500 group-hover:to-purple-600 transition-all duration-300">
                  {stat.number}
                </h3>
                <p className="text-black/80 font-medium group-hover:text-black transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
              
              {/* Decorative element */}
              <div className="w-12 h-1 bg-gradient-tech mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Background decorative elements - Enhanced for better visibility on hero background */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-tech-primary/10 rounded-full blur-3xl animate-breathing"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-tech-accent/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-tech-secondary/8 rounded-full blur-2xl animate-gentle-bounce"></div>
    </section>
  );
};