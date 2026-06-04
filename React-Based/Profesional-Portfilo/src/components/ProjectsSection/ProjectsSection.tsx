"use client";

import { useState } from "react";
import { DragOrderList } from "../lightswind/DragOrderList";
import { motion } from "framer-motion";

export const ProjectsSection = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "Student Result Management",
      subtitle:
        "Dynamic result cards with performance analytics, search/filter, and animated progress bars.",
      date: "Dec 2025",
      link: "https://github.com/princekumar9234/Student-result-management-system",
      image:
        "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg",
    },
    {
      id: 2,
      title: "Attendance Management",
      subtitle:
        "A premium attendance tracker with real-time analytics, student management, and local persistence.",
      date: "Nov 2025",
      link: "https://github.com/princekumar9234/Attandance-management-system",
      image:
        "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
    },
    {
      id: 3,
      title: "Online Quiz / MCQ Test",
      subtitle:
        "High-end glassmorphic UI with interactive timers, score analytics, and lifeline features.",
      date: "Feb 2026",
      link: "https://github.com/princekumar9234/Online-quiz",
      image:
        "https://images.pexels.com/photos/7092456/pexels-photo-7092456.jpeg",
    },
    {
      id: 4,
      title: "Python Learn Platform",
      subtitle:
        "Interactive learning hub for Python and Web Development with step-by-step lessons and exercises.",
      date: "Jan 2026",
      link: "https://github.com/princekumar9234/python-learn-platform",
      image:
        "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
    },
    {
      id: 5,
      title: "Modern Digital Clock",
      subtitle:
        "Neon-styled digital clock with dynamic themes, real-time updates, and responsive layout.",
      date: "Oct 2025",
      link: "https://github.com/princekumar9234/Digital-Clock",
      image:
        "https://images.pexels.com/photos/359989/pexels-photo-359989.jpeg",
    },
    {
      id: 6,
      title: "Weather Dashboard",
      subtitle:
        "Live weather app fetching real-time data with location-based search and visual weather states.",
      date: "Sep 2025",
      link: "https://github.com/princekumar9234/Wheater-app",
      image:
        "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg",
    },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ when: "beforeChildren", staggerChildren: 0.1 }}
    >
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.h2
          className="text-3xl font-bold text-foreground mb-8 text-center"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Projects
        </motion.h2>
        <DragOrderList items={projects} />
      </section>
    </motion.div>
  );
};
