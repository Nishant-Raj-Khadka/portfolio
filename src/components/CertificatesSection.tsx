
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  image: string;
}

const CertificatesSection = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  
  const certificates: Certificate[] = [
    {
      id: 1,
      title: 'Python and Django ',
      organization: 'Brodway infosys',
      date: 'November 2022',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762021/certificate_python_zpiflt.jpg'
    },
    {
      id: 2,
      title: '.NET Fundamentals',
      organization: 'Great Learning Academy',
      date: 'June 2024',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762021/certificatenet_kmrqaz.png'
    },
    {
      id: 3,
      title: 'UI/UX Design Fundamentals',
      organization: 'Great Learning Academy',
      date: 'August 2024',
      image: 'https://res.cloudinary.com/dplvjyy58/image/upload/v1748762021/certificate_ui_ux_edno53.png'
    },
    {
      id: 4,
      title: 'TypeScript for JavaScript Developers',
      organization: 'TypeScript Institute',
      date: 'July 2022',
      image: '/placeholder.svg'
    },
    {
      id: 5,
      title: 'Web Accessibility Standards',
      organization: 'A11Y Foundation',
      date: 'March 2022',
      image: '/placeholder.svg'
    },
    {
      id: 6,
      title: 'Node.js Master Class',
      organization: 'Backend University',
      date: 'November 2021',
      image: '/placeholder.svg'
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Certificates
        </motion.h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate, index) => (
            <motion.div 
              key={certificate.id}
              className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              onClick={() => setSelectedCertificate(certificate)}
            >
              <div className="h-40 overflow-hidden">
                <img 
                  src={certificate.image} 
                  alt={certificate.title} 
                  className="w-full h-full object-cover transition-transform hover:scale-105" 
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{certificate.title}</h3>
                <p className="text-sm text-muted-foreground">{certificate.organization}</p>
                <p className="text-xs text-muted-foreground mt-1">{certificate.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <Dialog open={!!selectedCertificate} onOpenChange={(open) => !open && setSelectedCertificate(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedCertificate?.title}</DialogTitle>
            </DialogHeader>
            <div className="mt-4">
              <div className="aspect-video overflow-hidden rounded-lg mb-4">
                <img 
                  src={selectedCertificate?.image} 
                  alt={selectedCertificate?.title} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div className="space-y-2">
                <p><strong>Organization:</strong> {selectedCertificate?.organization}</p>
                <p><strong>Date:</strong> {selectedCertificate?.date}</p>
                <p className="text-muted-foreground">
                  This certificate validates proficiency in the skills and knowledge related to {selectedCertificate?.title}.
                  It was earned after completing a comprehensive course and passing the final assessment.
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default CertificatesSection;
