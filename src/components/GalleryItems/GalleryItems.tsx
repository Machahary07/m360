"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./style.module.scss";
import gsap from "gsap";

const categories = ["Sikkim", "Monasteries", "Archives"];

export default function GalleryItems() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const dragLayerRef = useRef<HTMLDivElement>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [filter, setFilter] = useState("Sikkim");
  const [images, setImages] = useState<string[]>([]);

  // Load images dynamically from assets folder by category
  useEffect(() => {
    const totalImages = 50; // adjust per folder
    const imgs: string[] = [];
    for (let i = 1; i <= totalImages; i++) {
      imgs.push(`/assets/${filter}/img${i}.jpg`);
    }
    setImages(imgs);
  }, [filter]);

  // Animate grid load
  useEffect(() => {
    if (!galleryRef.current) return;

    const gallery = galleryRef.current.querySelectorAll(`.${styles.img}`);
    gsap.fromTo(
      gallery,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        delay: 0.5,
        duration: 0.6,
        stagger: { amount: 1.5, from: "random" },
        ease: "power1.out",
      }
    );
  }, [images]);

  // Handle zoom in/out
  const handleZoomIn = () => {
    if (isZoomed || !galleryRef.current) return;
    setIsZoomed(true);
    dragLayerRef.current!.style.display = "block";

    const imgs = galleryRef.current.querySelectorAll(`.${styles.img}`);
    imgs.forEach((img) => {
      const rect = (img as HTMLElement).getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const distX = (rect.left + rect.width / 2 - centerX) / 100;
      const distY = (rect.top + rect.height / 2 - centerY) / 100;

      gsap.to(img, {
        x: distX * 1200,
        y: distY * 600,
        scale: 5,
        duration: 2.5,
        ease: "power4.inOut",
      });
    });
  };

  const handleZoomOut = () => {
    if (!isZoomed || !galleryRef.current) return;
    setIsZoomed(false);
    dragLayerRef.current!.style.display = "none";

    const imgs = galleryRef.current.querySelectorAll(`.${styles.img}`);
    gsap.to(imgs, {
      scale: 1,
      x: 0,
      y: 0,
      duration: 2.5,
      ease: "power4.inOut",
    });

    gsap.set(galleryRef.current, { x: 0, y: 0 });
  };

  // Dragging logic
  useEffect(() => {
    if (!galleryRef.current || !dragLayerRef.current) return;

    const gallery = galleryRef.current;
    const dragLayer = dragLayerRef.current;

    let isDragging = false;
    let startX = 0,
      startY = 0,
      initialX = 0,
      initialY = 0,
      targetX = 0,
      targetY = 0,
      currentX = 0,
      currentY = 0;

    function lerp(start: number, end: number, factor: number) {
      return start + (end - start) * factor;
    }

    function animate() {
      if (
        isDragging ||
        Math.abs(targetX - currentX) > 0.01 ||
        Math.abs(targetY - currentY) > 0.01
      ) {
        currentX = lerp(currentX, targetX, 0.075);
        currentY = lerp(currentY, targetY, 0.075);

        gallery.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      requestAnimationFrame(animate);
    }
    animate();

    function handleDragStart(e: MouseEvent | TouchEvent) {
      if (!isZoomed) return;

      isDragging = true;
      dragLayer.classList.add(styles.active);

      if (e instanceof MouseEvent) {
        startX = e.pageX;
        startY = e.pageY;
      } else {
        startX = e.touches[0].pageX;
        startY = e.touches[0].pageY;
      }

      const transform = window.getComputedStyle(gallery).transform;
      const matrix = new DOMMatrix(transform);
      initialX = matrix.m41;
      initialY = matrix.m42;

      currentX = initialX;
      currentY = initialY;
      targetX = initialX;
      targetY = initialY;

      if (e instanceof MouseEvent) {
        document.addEventListener("mousemove", handleDragMove, {
          passive: false,
        });
        document.addEventListener("mouseup", handleDragEnd);
      } else {
        document.addEventListener("touchmove", handleDragMove, {
          passive: false,
        });
        document.addEventListener("touchend", handleDragEnd);
      }
    }

    function handleDragMove(e: MouseEvent | TouchEvent) {
      if (!isDragging) return;
      e.preventDefault();

      let currentPositionX = 0;
      let currentPositionY = 0;

      if (e instanceof MouseEvent) {
        currentPositionX = e.pageX;
        currentPositionY = e.pageY;
      } else {
        currentPositionX = e.touches[0].pageX;
        currentPositionY = e.touches[0].pageY;
      }

      const deltaX = currentPositionX - startX;
      const deltaY = currentPositionY - startY;

      targetX = initialX + deltaX;
      targetY = initialY + deltaY;
    }

    function handleDragEnd() {
      isDragging = false;
      dragLayer.classList.remove(styles.active);

      document.removeEventListener("mousemove", handleDragMove);
      document.removeEventListener("touchmove", handleDragMove);
      document.removeEventListener("mouseup", handleDragEnd);
      document.removeEventListener("touchend", handleDragEnd);
    }

    dragLayer.addEventListener("mousedown", handleDragStart);
    dragLayer.addEventListener("touchstart", handleDragStart);

    return () => {
      dragLayer.removeEventListener("mousedown", handleDragStart);
      dragLayer.removeEventListener("touchstart", handleDragStart);
    };
  }, [isZoomed]);

  return (
    <div className={styles.wrapper}>
      {/* Filter Buttons */}
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={filter === cat ? styles.active : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Zoom Buttons */}
      <div className={styles.controls}>
        <button onClick={handleZoomIn}>Zoom In</button>
        <button onClick={handleZoomOut}>Zoom Out</button>
      </div>

      {/* Gallery */}
      <div ref={galleryRef} className={styles.gallery}>
        {images.map((src, i) => (
          <div className={styles.img} key={i}>
            <img src={src} alt={`${filter} ${i}`} />
          </div>
        ))}
      </div>

      {/* Drag Layer */}
      <div ref={dragLayerRef} id="drag-layer" className={styles.dragLayer}></div>
    </div>
  );
}
