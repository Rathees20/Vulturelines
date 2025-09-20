export const Footer = () => {
  return (
    <footer className="bg-tech-text-dark text-tech-text-light py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-tech-primary mb-4 hover:scale-105 transition-transform duration-300">
              VULTURELINES
            </h3>
            <p className="text-tech-text-light/80 mb-6 max-w-md leading-relaxed">
              We use technology to power your business. Transform your ideas into powerful digital solutions with our expert team.
            </p>
            <div className="space-y-2">
              <p className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">
                📧 hello@vulturelines.com
              </p>
              <p className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">
                📞 +91 9876543210
              </p>
              <p className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">
                📍 Chennai, Tamil Nadu
              </p>
            </div>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="text-xl font-semibold text-tech-text-light mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Home</a></li>
              <li><a href="#services" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Services</a></li>
              <li><a href="#projects" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Projects</a></li>
              <li><a href="#about" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">About Us</a></li>
            </ul>
          </div>
          
          {/* Services & Support Links */}
          <div>
            <h4 className="text-xl font-semibold text-tech-text-light mb-4">Services</h4>
            <ul className="space-y-3 mb-6">
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Web Development</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Mobile Apps</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">UI/UX Design</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">DevOps</a></li>
            </ul>
            
            <h4 className="text-xl font-semibold text-tech-text-light mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#contact" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Contact Us</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Careers</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Terms & Conditions</a></li>
              <li><a href="#" className="text-tech-text-light/80 hover:text-tech-primary transition-colors duration-300">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-tech-text-light/20 pt-8 text-center">
          <p className="text-tech-text-light/60">
            © 2024 VULTURELINES. All Rights Reserved.
          </p>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-tech-primary/5 rounded-full blur-3xl animate-breathing"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-tech-accent/5 rounded-full blur-3xl animate-float"></div>
    </footer>
  );
};