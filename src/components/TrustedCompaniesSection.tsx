import { useEffect, useRef } from "react";

const companies = [
  "Microsoft", "Google", "Apple", "Amazon", "Meta", "Netflix", "Tesla", "Spotify",
  "Uber", "Airbnb", "Slack", "Zoom", "Adobe", "Salesforce", "Shopify", "Stripe",
  "GitHub", "Figma", "Notion", "Discord"
];

// Duplicate the array for infinite scroll effect
const duplicatedCompanies = [...companies, ...companies];

export const TrustedCompaniesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const titleElement = sectionRef.current?.querySelector(".section-title");
    if (titleElement) observer.observe(titleElement);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-surface overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl font-bold text-tech-text-dark mb-6 transform hover:scale-105 transition-transform duration-300">
            Trusted by leading companies
          </h2>
          <p className="text-xl text-tech-text-dark/80 max-w-4xl mx-auto">
            Join thousands of businesses that trust us with their digital transformation
          </p>
        </div>
        
        {/* Scrolling company logos */}
        <div className="relative">
          <div className="flex animate-[scroll_30s_linear_infinite] hover:[animation-play-state:paused]">
            {duplicatedCompanies.map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 py-4 px-6 bg-white rounded-lg shadow-gentle hover:shadow-tech transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group"
                style={{
                  minWidth: "150px",
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="text-center">
                  <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform duration-300">
                    {getCompanyEmoji(company)}
                  </span>
                  <p className="text-tech-text-dark font-medium group-hover:text-tech-primary transition-colors duration-300">
                    {company}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-tech-surface to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-tech-surface to-transparent pointer-events-none"></div>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-tech-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-tech-accent/5 rounded-full blur-3xl animate-breathing"></div>
    </section>
  );
};

function getCompanyEmoji(company: string): string {
  const emojiMap: { [key: string]: string } = {
    "Microsoft": "🏢",
    "Google": "🔍", 
    "Apple": "🍎",
    "Amazon": "📦",
    "Meta": "📘",
    "Netflix": "🎬",
    "Tesla": "⚡",
    "Spotify": "🎵",
    "Uber": "🚗",
    "Airbnb": "🏠",
    "Slack": "💬",
    "Zoom": "📹",
    "Adobe": "🎨",
    "Salesforce": "☁️",
    "Shopify": "🛒",
    "Stripe": "💳",
    "GitHub": "🐙",
    "Figma": "🎯",
    "Notion": "📝",
    "Discord": "🎮"
  };
  return emojiMap[company] || "🏢";
}