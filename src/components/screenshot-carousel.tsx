"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Cluster cockpit",
    eyebrow: "Dashboard",
    detail: "Health, inventory, namespace scope, cluster snapshot, and pod health in one native view.",
    src: "/screenshots/vibekube-dashboard.png",
  },
  {
    title: "Resource tables",
    eyebrow: "Browse",
    detail: "Native resource navigation with fast, scannable Kubernetes tables and detail access.",
    src: "/screenshots/vibekube-logs.png",
  },
  {
    title: "Logs that keep up",
    eyebrow: "Debug",
    detail: "Live follow, search, grep, JSONL formatting, timestamps, and previous-container logs.",
    src: "/screenshots/vibekube-resources.png",
  },
];

export function ScreenshotCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = slides[activeIndex];

  function showPrevious() {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  }

  function showNext() {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  }

  return (
    <section className="section-shell" id="screenshots">
      <div className="section-heading">
        <p className="eyebrow">Screenshots</p>
        <h2>Native Kubernetes workflows, captured for real.</h2>
      </div>

      <div className="carousel-shell">
        <button
          className="icon-button left-4"
          type="button"
          onClick={showPrevious}
          aria-label="Previous screenshot"
        >
          <ChevronLeft className="size-5" />
        </button>

        <motion.div
          key={active.title}
          className="screenshot-frame"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.38, ease: "easeOut" }}
        >
          <Image
            className="screenshot-image"
            src={active.src}
            alt={`${active.title} screenshot in Vibekube`}
            width={3216}
            height={1946}
            priority={activeIndex === 0}
            sizes="(max-width: 700px) calc(100vw - 24px), 980px"
          />
          <div className="screenshot-caption">
            <strong>{active.title}</strong>
            <span>{active.detail}</span>
          </div>
        </motion.div>

        <button
          className="icon-button right-4"
          type="button"
          onClick={showNext}
          aria-label="Next screenshot"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="carousel-dots" aria-label="Screenshots">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={index === activeIndex ? "is-active" : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${slide.title}`}
          />
        ))}
      </div>
    </section>
  );
}
