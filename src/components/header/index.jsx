'use client';
import styles from './style.module.scss';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { opacity, background } from './anim';
import Nav from './nav';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isActive, setIsActive] = useState(false);
  const pathname = usePathname();

  // Close menu whenever the route changes
  useEffect(() => {
    setIsActive(false);
  }, [pathname]);

  return (
    <div className={styles.header}>
      <div className={styles.bar}>
        <Link href="/">Monastery360</Link>
        <div onClick={() => setIsActive(!isActive)} className={styles.el}>
          <div className={`${styles.burger} ${isActive ? styles.burgerActive : ""}`}></div>
          <div className={styles.label}>
            <motion.p variants={opacity} animate={!isActive ? "open" : "closed"}>Menu</motion.p>
            <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>Close</motion.p>
          </div>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
      />
      <AnimatePresence mode="wait">
        {isActive && <Nav />}
      </AnimatePresence>
    </div>
  );
}
