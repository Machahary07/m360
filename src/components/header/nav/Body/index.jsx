'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './style.module.scss';
import { blur, translate } from '../../anim';

export default function Body({ links, selectedLink, setSelectedLink }) {
  const router = useRouter();

  const handleLinkClick = (idx, href) => {
    setSelectedLink({ isActive: false, index: idx });
    router.push(href);
  };

  const getChars = (word) => {
    let chars = [];
    word.split("").forEach( (char, i) => {
        chars.push(
        <motion.span 
            custom={[i * 0.02, (word.length - i) * 0.01]} 
            variants={translate} initial="initial" 
            animate="enter" 
            exit="exit" 
            key={char + i}>
            {char}
        </motion.span>
        )
    })
    return chars;
  }
  
  return (
    <div className={styles.body}>
      {links.map((link, index) => {
        return (
          <a
            key={index}
            href={link.href}
            className={styles.el}
            onMouseEnter={() => {setSelectedLink({isActive: true, index})}}
            onMouseLeave={() => {setSelectedLink({isActive: false, index})}}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(index, link.href);
            }}
          >
            <motion.p 
                variants={blur} 
                animate={selectedLink.isActive && selectedLink.index != index ? "open" : "closed"}>
                {getChars(link.title)}
            </motion.p>
          </a>
        )
      })}
    </div>
  )
}
