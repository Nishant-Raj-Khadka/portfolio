
import React from 'react';
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { name: 'Github', icon: <Github size={18} />, url: 'https://github.com' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com' },
    { name: 'Instagram', icon: <Instagram size={18} />, url: 'https://instagram.com' },
    { name: 'Twitter', icon: <Twitter size={18} />, url: 'https://twitter.com' },
  ];

  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground mb-4 md:mb-0">
            &copy; {currentYear} Portfolio. All rights reserved.
          </p>
          
          <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
