
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Github, ArrowRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github: string;
  liveDemo: string;
  image: string;
  isMajor: boolean;
}

const ProjectsSection = () => {
  const projects: Project[] = [
    { id: 7, title: 'SauceDemo Automation', description: 'Login, sorting, cart and checkout tests for saucedemo.com.', technologies: ['Java', 'Selenium', 'JUnit 5', 'Maven'], github: 'https://github.com/Nishant-Raj-Khadka/SauceDemoAutomation', liveDemo: '', image: '', isMajor: true },
    { id: 8, title: 'SauceDemo Test Cases', description: 'Manual test cases for login, inventory, cart and footer.', technologies: ['Manual Testing', 'Google Sheets'], github: 'https://docs.google.com/spreadsheets/d/1NBdnYcw_RB0ov3ZR7EIEc5nC25yQNtcMGcrdxFC5p1o/edit?usp=sharing', liveDemo: '', image: '', isMajor: true },
    { id: 9, title: 'Selenium Learnings', description: 'Practice scripts while learning Selenium.', technologies: ['Selenium'], github: 'https://github.com/Nishant-Raj-Khadka/Selenium-learnings', liveDemo: '', image: '', isMajor: true },
    {
      id: 1,
      title: 'nisa educational colsultancy',
      description: 'A full-featured colsultancy platform with digital Marketing,SEO,Sem,and Technical Seo.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://nisa-abroad-gateway-nishant-raj-khadkas-projects.vercel.app/',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762022/nisaeducation_bfm4yj.png',
      isMajor: false
    },
    {
      id: 2,
      title: 'Marekting pro',
      description: 'A full-featured Marketing platform with digital Marketing,SEO,Sem,and Technical Seo.',
      technologies: ['Next.js', 'Firebase', 'Tailwind CSS', 'DnD Kit'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://yellow-spark-agency-site-nishant-raj-khadkas-projects.vercel.app/',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762022/marketingpro_rhjfe6.png',
      isMajor: false
    },
    {
      id: 3,
      title: ' Smart todolist',
      description: 'A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.',
      technologies: ['React', 'OpenWeather API', 'Chart.js', 'Leaflet'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://todolist-nishant-raj-khadkas-projects.vercel.app/',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762022/todolist_bf6tgi.png',
      isMajor: false
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A personal portfolio website built with modern frontend technologies and smooth animations.',
      technologies: ['Next.js', 'Framer Motion', 'TailwindCSS', 'TypeScript'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://nishantrajkhadka.com.np',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762022/portfolio_wfnnda.png',
      isMajor: false
    },
    {
      id: 5,
      title: 'Basic Calculator',
      description: 'My first ever project using css,html and javascript where you can add substract and many more.',
      technologies: ['Html', 'Javascript', 'CSS', 'LocalStorage'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://calculator-nishant-raj-khadkas-projects.vercel.app/',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748763499/calculator_c5w1og.png',
      isMajor: false
    },
    {
      id: 6,
      title: 'Astro insights',
      description: 'it consists of love calculator , kundali matching , rasifal etc.',
      technologies: ['React', 'Express', 'PostgreSQL', 'Auth0'],
      github: 'https://github.com/Nishant-Raj-Khadka',
      liveDemo: 'https://vedic-nishant-raj-khadkas-projects.vercel.app/',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748850833/astroinsight_xtrvof.png',
      isMajor: false
    }
  ];
  
  const majorProjects = projects.filter(project => project.isMajor);
  const miniProjects = projects.filter(project => !project.isMajor);
  
  const renderProjects = (projectList: Project[]) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectList.map((project, index) => (
          <motion.div 
            key={project.id}
            className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
          >
            {project.image && <div className="h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform hover:scale-105" 
              />
            </div>}
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map(tech => (
                  <span 
                    key={tech} 
                    className="px-2 py-1 text-xs rounded-full bg-accent/20 text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    <Github size={16} /> View
                  </a>
                </Button>
                {project.liveDemo && <Button size="sm" asChild>
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    Live Demo <ArrowRight size={16} />
                  </a>
                </Button>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.h2>
        
        <Tabs defaultValue="major" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="major">QA Projects</TabsTrigger>
            <TabsTrigger value="mini">Web Projects</TabsTrigger>
          </TabsList>
          
          <TabsContent value="major" className="mt-0">
            {renderProjects(majorProjects)}
          </TabsContent>
          
          <TabsContent value="mini" className="mt-0">
            {renderProjects(miniProjects)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ProjectsSection;
