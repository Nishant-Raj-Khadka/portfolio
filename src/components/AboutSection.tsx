
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

const AboutSection = () => {
  const skills: Skill[] = [
    { name: 'HTML & CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 70 },
    { name: 'Node.js', level: 65 },
    { name: 'UI/UX Design', level: 60 },
    { name: 'TypeScript', level: 80 }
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
               I'm a creative and dedicated web developer with a passion for transforming ideas into engaging digital experiences. 
               With years of hands-on experience, I specialize in building modern, responsive web applications using the latest technologies.
            </p>
            <p className="text-muted-foreground mb-6">
              My journey in web development began in college, where I discovered my passion for creating interactive user experiences. 
              Since then, I've been constantly learning and evolving my skills to stay at the forefront of the industry.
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
              {skills.map((skill, index) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, width: 0 }}
                  whileInView={{ opacity: 1, width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-progress-bar" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
