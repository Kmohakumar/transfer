"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "Transform Interiors transformed our house into a dream home. Their attention to detail and ability to understand our style was incredible.",
    name: "Sarah Johnson",
    role: "Homeowner",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "Professional, creative, and a joy to work with. They completely revitalized our office space, boosting employee morale significantly.",
    name: "Michael Chen",
    role: "CEO, TechStart",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "The team at Luxe Interiors has an impeccable eye for design. They delivered beyond our expectations and within budget.",
    name: "Emily Davis",
    role: "Real Estate Developer",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop"
  },
   {
    quote: "The team at Luxe Interiors has an impeccable eye for design. They delivered beyond our expectations and within budget.",
    name: "Emily Davis",
    role: "Real Estate Developer",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop"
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export const Testimonials = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Client Stories</h2>
        
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              variants={itemVariants}
            >
              <p className={styles.quote}>"{testimonial.quote}"</p>
              <div className={styles.author}>
                <div 
                  className={styles.avatar}
                  style={{ backgroundImage: `url(${testimonial.avatar})` }}
                />
                <div className={styles.info}>
                  <span className={styles.name}>{testimonial.name}</span>
                  <span className={styles.role}>{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
