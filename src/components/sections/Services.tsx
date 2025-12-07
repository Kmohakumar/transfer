"use client";

import React from 'react';
import { Palette, Ruler, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';

const services = [
  {
    icon: <Palette size={32} />,
    title: "Interior Design",
    description: "Full-service interior design for residential and commercial spaces, tailored to your lifestyle."
  },
  {
    icon: <Ruler size={32} />,
    title: "Space Planning",
    description: "Optimizing layouts to maximize functionality and flow while maintaining aesthetic appeal."
  },
  {
    icon: <Home size={32} />,
    title: "Home Staging",
    description: "Preparing properties for sale with strategic styling to attract potential buyers."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export const Services = () => {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Our Services</h2>
          <p className={styles.subtitle}>We offer a comprehensive range of design services to bring your vision to life.</p>
        </div>
        
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} className={styles.card} variants={itemVariants}>
              <div className={styles.cardIcon}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
