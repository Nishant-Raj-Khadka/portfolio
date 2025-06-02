
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Download } from 'lucide-react';

interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
}

const ResumeSection = () => {
  const education: TimelineItem[] = [
    {
      period: '2019 - 2024',
      title: 'Bachelor of informational Management',
      organization: 'tribhuvan University',
      description: 'Specialized in Web Technologies and Human-Computer Interaction. Graduated with honors.'
    },
    {
      period: '2017 - 2019',
      title: 'Plus two in management',
      organization: 'National examination board',
      description: ' intrested in business management and entrepreneurship. Completed with firstdivison.'
    }
  ];
  
  const experience: TimelineItem[] = [
    {
      period: 'Present',
      title: 'Junior Web Developer & AI-Assisted Editor',
      organization: 'Self-employed',
      description:'Working on web projects using modern tools like GitHub and Vercel. Focused on customizing and editing existing websites, integrating AI tools to enhance productivity and automate tasks.',
    },
    {
      period: '2023 - 2024',
      title: 'Frontend Assistant (Freelance Projects)',
      organization: 'Various Clients',
      description:'Assisted with editing and updating frontend components in existing web projects. Gained practical experience using version control (Git), deploying websites, and collaborating with other developers.'
    },
    {
      period: '2022 - 2023',
      title: 'Web Developer Intern',
      organization: 'StartUp Studio',
      description:'Assisted in the development of multiple client websites. Gained experience in modern web technologies and agile methodologies.',
    },
  ];
  
  const renderTimelineItems = (items: TimelineItem[]) => {
    return items.map((item, index) => (
      <motion.div 
        key={index} 
        className="mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-4 before:h-4 before:bg-accent before:border-4 before:border-secondary before:rounded-full"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 * index }}
      >
        <div className="bg-card rounded-lg p-6 shadow-md">
          <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-sm mb-4">{item.period}</span>
          <h4 className="text-xl font-bold mb-1">{item.title}</h4>
          <p className="text-muted-foreground mb-4">{item.organization}</p>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </div>
      </motion.div>
    ));
  };

  return (
    <section id="resume" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Resume
        </motion.h2>
        
        <div className="flex justify-end mb-8">
          <Button className="btn-primary flex items-center gap-2">
            <Download size={16} /> Download CV
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <motion.h3 
              className="text-2xl font-bold mb-8 flex items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground mr-2">E</span>
              Education
            </motion.h3>
            
            <div className="relative before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-10 before:w-0.5 before:bg-border">
              {renderTimelineItems(education)}
            </div>
          </div>
          
          <div>
            <motion.h3 
              className="text-2xl font-bold mb-8 flex items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground mr-2">W</span>
              Work Experience
            </motion.h3>
            
            <div className="relative before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-10 before:w-0.5 before:bg-border">
              {renderTimelineItems(experience)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
