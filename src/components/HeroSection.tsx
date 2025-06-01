import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';

const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Developer, Designer, Creative.';
  
  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      setTypedText(fullText.substring(0, index));
      index++;
      
      if (index > fullText.length) {
        clearInterval(intervalId);
      }
    }, 100);
    
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 rounded-full overflow-hidden w-40 h-40 mx-auto border-4 border-accent">
            <img src="https://res.cloudinary.com/dplvjyy58/image/upload/v1746182079/1122_ixh98y.jpg" alt="Image" />

              alt="Profile" 
              className="w-full h-full object-cover" 
            
          </div>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Nishant RAj Khadka
          </motion.h1>
          
          <motion.div
            className="text-xl md:text-2xl text-accent mb-6 h-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {typedText}
          </motion.div>
          
          <motion.p 
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Creating impactful digital experiences through code and design. Passionate about building useful, beautiful solutions to meaningful problems.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Button className="btn-primary" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-8 left-50% transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 1, 
          duration: 0.8,
          repeat: Infinity,
          repeatType: 'reverse',
          repeatDelay: 0.2
        }}
      >
        <Button variant="ghost" size="icon" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
          <ArrowDown className="h-6 w-6" />
        </Button>
      </motion.div>
    </section>
  );
};

export default HeroSection;