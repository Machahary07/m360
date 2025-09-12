'use client';
import styles from './style.module.scss';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { height } from '../anim';
import Body from './Body';
import Footer from './Footer';
import Image from './Image';
import { useRouter } from 'next/navigation';

const links = [
  {
    title: "Home",
    href: "/",
    src: "/images/h.webp"
  },
  {
    title: "About",
    href: "/about",
    src: "/images/about.webp"
  },
  {
    title: "Gallery",
    href: "/gallery",
    src: "/images/archive.webp"
  },
  {
    title: "Map",
    href: "/map",
    src: "/images/map.webp"
  },
  {
    title: "Booking",
    href: "/booking",
    src: "/images/booking.webp"
  },
  {
    title: "Events",
    href: "/events",
    src: "/images/events.webp"
  }
]

export default function Index() {
  const router = useRouter();
  const [selectedLink, setSelectedLink] = useState({isActive: false, index: 0});

  useEffect(() => {
    router.events?.on('routeChangeStart', () => {
      setSelectedLink(prev => ({ ...prev, isActive: false }));
    });

    return () => {
      router.events?.off('routeChangeStart', () => {
        setSelectedLink(prev => ({ ...prev, isActive: false }));
      });
    };
  }, [router]);

  return (
    <motion.div variants={height} initial="initial" animate="enter" exit="exit" className={styles.nav}>
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <Body links={links} selectedLink={selectedLink} setSelectedLink={setSelectedLink}/>
          <Footer />
        </div>
        <Image src={links[selectedLink.index].src} isActive={selectedLink.isActive}/>
      </div>
    </motion.div>
  )
}
