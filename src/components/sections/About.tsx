"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import styles from './About.module.css';

export const About = () => {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.label}>About Us</span>
      </div>
      <div className={styles.container}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Placeholder image */}
          <div 
            className={styles.image}
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </motion.div>
        
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className={styles.title}>Designing Spaces That Inspire</h2>
          <p className={styles.description}>
            At Transform Interiors, we believe that design is more than just aesthetics—it's about creating environments that enhance the way you live and work. With over a decade of experience, our team of dedicated designers brings passion, creativity, and technical expertise to every project.
          </p>
          <p className={styles.description}>
            We specialize in blending modern minimalism with timeless elegance, ensuring that your space remains stylish for years to come.
          </p>
          
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h4>15+</h4>
              <p>Years Experience</p>
            </div>
            <div className={styles.statItem}>
              <h4>200+</h4>
              <p>Projects Completed</p>
            </div>
            <div className={styles.statItem}>
              <h4>25</h4>
              <p>Awards Won</p>
            </div>
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <Button href="#services">Learn More</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
