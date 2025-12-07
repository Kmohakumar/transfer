"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Logo } from '../ui/Logo';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <motion.footer 
      className={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div style={{ marginBottom: '1rem' }}>
              <Logo color="#fff" />
            </div>
            <p>Creating timeless spaces that reflect your unique style and personality.</p>
          </div>
          
          <div className={styles.links}>
            <div className={styles.column}>
              <h4>Company</h4>
              <ul>
                <li><Link href="#">About Us</Link></li>
                <li><Link href="#">Careers</Link></li>
                <li><Link href="#">Press</Link></li>
              </ul>
            </div>
            <div className={styles.column}>
              <h4>Services</h4>
              <ul>
                <li><Link href="#">Residential</Link></li>
                <li><Link href="#">Commercial</Link></li>
                <li><Link href="#">Consultation</Link></li>
              </ul>
            </div>
            <div className={styles.column}>
              <h4>Connect</h4>
              <ul>
                <li><Link href="#">Instagram</Link></li>
                <li><Link href="#">Pinterest</Link></li>
                <li><Link href="#">LinkedIn</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Transform Interiors. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};
