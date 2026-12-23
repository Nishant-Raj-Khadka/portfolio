
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';

const AboutSection = () => {
  const skills = [
    { group: 'Testing', items: 'Manual testing, test cases, bug reporting, FR/NFR documents' },
    { group: 'Automation', items: 'Selenium WebDriver, Java, JUnit 5, Maven' },
    { group: 'Tools', items: 'Jira, Git, GitHub, SQL, IntelliJ IDEA' },
    { group: 'Learning', items: 'Playwright, TypeScript, GitHub Actions, API testing with Postman' },
  ];
  
  const socialLinks = [
    { name: 'Github', icon: <Github size={20} />, url: 'https://github.com/Nishant-Raj-Khadka' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/nishant-raj-khadka-92091a279/' },
    { name: 'Instagram', icon: <Instagram size={20} />, url: 'https://www.instagram.com/7nishant_7/' },
    { name: 'Twitter', icon: <Twitter size={20} />, url: 'https://twitter.com' },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
            <p className="text-muted-foreground mb-6">
               I'm a BIM graduate moving into software quality assurance. I enjoy finding where an app breaks and explaining it in plain English.
            </p>
            <p className="text-muted-foreground mb-6">
              I'm currently studying SQA at Broadway Infosys and practising on real sites like SauceDemo. My web background helps me understand what I'm testing.
            </p>
            <p className="text-muted-foreground mb-6">
              When I’m not immersed in code, I’m usually exploring scenic trails, diving into sci-fi adventures, 
              or experimenting with new recipes in the kitchen.
            </p>
            
            <div className="flex space-x-4 mt-8">
              {socialLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4">My Skills</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <p className="font-medium">{skill.group}</p>
                  <p className="text-muted-foreground">{skill.items}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
