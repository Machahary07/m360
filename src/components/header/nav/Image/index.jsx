'use client';

import React from 'react'
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './style.module.scss';
import { opacity } from '../../anim';

export default function Index({src, isActive}) {
  return (
    <motion.div variants={opacity} initial="initial" animate={isActive ? "open" : "closed"} className={styles.imageContainer}>
        <Image 
          src={src}
          alt="Navigation Image"
          fill
          priority
          style={{ opacity: isActive ? 1 : 0 }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
    </motion.div>
  )
}
