"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Palette, Code, Smartphone, TestTube, Cpu, Settings } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Design",
    items: [
      "Digital Branding",
      "User Experience Design",
      "User Interface Design",
      "Interaction Design",
      "Digital Prototyping",
      "Motion Graphics",
      "Illustrations and Iconography",
    ],
  },
  {
    icon: Code,
    title: "Web Apps",
    items: ["Front-End Development", "Web Applications", "Custom Applications", "SaaS Implementation"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    items: ["Native iOS App", "Native Android App", "Flutter App Development"],
  },
  {
    icon: TestTube,
    title: "Testing",
    items: ["Manual Web Testing", "Manual Mobile Testing", "Automation Testing"],
  },
  {
    icon: Cpu,
    title: "IoT",
    items: [
      "Embedded Product Design",
      "PCB Design",
      "IoT Application Development",
      "Product Manufacturing",
      "IoT System Consultation",
    ],
  },
  {
    icon: Settings,
    title: "DevOps",
    items: [
      "Version Controlling",
      "System Testing",
      "Infrastructure Setup",
      "Dynamic Provisioning",
      "Configuration",
      "Deployment",
      "Uptime Monitoring",
    ],
  },
];

export const ServicesSection = () => {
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

      // Calculate when services section becomes active - only when it enters viewport
      const servicesStart = sectionTop;
      const servicesEnd = sectionTop + sectionHeight;
      
      // Only start animation when services section is actually in view
      if (scrollTop < servicesStart) {
        // Before services section - no movement
        containerRef.current.style.transform = `translateX(0px)`;
        setProgress(0);
        return;
      }

      // Calculate animation end point (80% through the section)
      const animationEnd = servicesStart + (servicesEnd - servicesStart) * 0.8;
      
      if (scrollTop > animationEnd) {
        // Animation completed - show all cards and keep them stable
        containerRef.current.style.transform = `translateX(${
          -(services.length - 1) * 420
        }px)`;
        setProgress(1);
        return;
      }

      // Calculate progress within the services section - animation completes before section ends
      const sectionProgress = Math.max(
        0,
        Math.min(1, (scrollTop - servicesStart) / (animationEnd - servicesStart))
      );

      // Apply smooth easing for continuous movement
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
      const progress = easeOutCubic(sectionProgress);

      // Update transform - each card moves in one by one
      containerRef.current.style.transform = `translateX(${
        -progress * (services.length - 1) * 420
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

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 px-4 bg-tech-bg-light relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-tech-text-dark mb-6 transform hover:scale-105 transition-transform duration-300">
            What we do
          </h2>
          <p className="text-xl text-tech-text-dark/80 max-w-3xl mx-auto">
            Comprehensive technology solutions for businesses
          </p>
        </div>

        {/* Horizontal scroll container */}
        <div className="relative h-[600px] overflow-hidden">
          <div
            ref={containerRef}
            className="flex gap-8 absolute top-0 left-0 transition-transform will-change-transform"
            style={{ width: `${services.length * 420}px` }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="group overflow-hidden shadow-gentle hover:shadow-tech transition-all duration-700 border-0 bg-white flex-shrink-0"
                  style={{
                    width: "380px",
                    height: "500px",
                    transition: "transform 0.5s ease, opacity 0.5s ease",
                  }}
                >
                  <div className="p-8 h-full flex flex-col">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-tech rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-tech-text-dark ml-4 group-hover:text-tech-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                    </div>

                    <ul className="space-y-3 flex-1">
                      {service.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-tech-text-dark/80 group-hover:text-tech-text-dark transition-colors duration-300 flex items-center"
                        >
                          <div className="w-2 h-2 bg-tech-primary rounded-full mr-3 group-hover:bg-tech-accent transition-colors duration-300"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Floating dot */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-tech-primary/30 rounded-full animate-breathing opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            {services.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  Math.abs(progress * (services.length - 1) - index) < 0.5
                    ? "bg-tech-primary scale-125"
                    : "bg-tech-primary/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
