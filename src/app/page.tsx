"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FileText, Gavel, CheckSquare, Receipt } from "lucide-react";
import { FloatingCard } from "@/components/FloatingCard";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerRef = useRef<HTMLElement>(null);

  // Sophisticated scroll-linked parallax physics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yCards = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityCards = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <main className="relative min-h-[100dvh] bg-[#F5F7FA] dark:bg-[#0B1120] selection:bg-blue-500/30 selection:text-white overflow-hidden">
      {/* Background Graphic Pills */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Left Side Pills */}
        <div className="absolute top-[45%] left-[-5%] w-[20%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />
        <div className="absolute top-[65%] left-[-2%] w-[25%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />
        <div className="absolute top-[85%] left-[-10%] w-[35%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />

        {/* Right Side Pills */}
        <div className="absolute top-[18%] right-[-5%] w-[25%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />
        <div className="absolute top-[34%] right-[-10%] w-[35%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />
        <div className="absolute top-[50%] right-[-2%] w-[20%] h-[80px] lg:h-[120px] rounded-full bg-[#E8EEF6] dark:bg-slate-800/40" />
      </div>

      <SiteHeader />

      {/* Proper container with max-width and mx-auto */}
      <section ref={containerRef} aria-label="Hero Introduction" className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 flex flex-col lg:flex-row min-h-[100dvh] items-center lg:items-start justify-between pt-16 lg:pt-20 pb-16 gap-12 lg:gap-8 w-full">

        {/* Left Text Content strictly matching reference with Parallax Staggers */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.1 }
            }
          }}
          className="flex-1 flex flex-col items-start w-full max-w-2xl lg:max-w-none lg:pr-8"
        >
          <motion.h1 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-6xl lg:text-[4.2rem] font-light tracking-tight text-[#7E8BAA] dark:text-slate-300 mb-6 leading-[1.05]">
            A single platform to <br className="hidden sm:block" />
            <span className="font-bold text-[#5A6588] dark:text-slate-100">manage</span> every part of <br className="hidden sm:block" />
            your <span className="font-bold text-[#5A6588] dark:text-slate-100">legal work</span>
          </motion.h1>

          <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="text-lg md:text-xl lg:text-[1.2rem] text-[#3951F8] dark:text-blue-400 max-w-xl leading-[1.4] font-normal">
            Track matters, coordinate schedules, manage<br className="hidden sm:block" />
            clients, centralize documents, and handle<br className="hidden sm:block" />
            communication - all in one system.
          </motion.p>
        </motion.div>

        {/* Right Floating Visualization */}
        {mounted && (
          <motion.div
            style={{ y: yCards, opacity: opacityCards }}
            className="flex-1 relative hidden md:flex items-center justify-center mt-12 lg:mt-24 xl:mt-32"
          >
            <motion.div
              initial="hidden" animate="show"
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="relative w-[600px] h-[550px] scale-75 lg:scale-100 origin-center"
            >
              {/* Billing - Top Right */}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } } }} className="absolute z-30 top-[60px] left-[260px] w-max">
                <FloatingCard color="blue" icon={Receipt} label="Billing" className="transform rotate-[12deg]" animationClass="animate-float-medium hover:-translate-y-2" />
              </motion.div>

              {/* Matters - Mid Left */}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } } }} className="absolute z-20 top-[220px] left-[-20px] w-max">
                <FloatingCard color="orange" icon={Gavel} label="Matters" className="transform -rotate-[16deg]" animationClass="animate-float-slow hover:-translate-y-2" />
              </motion.div>

              {/* Portal - Center */}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } } }} className="absolute z-40 top-[300px] left-[220px] w-max">
                <FloatingCard color="purple" variant="portal" label="John Doe" className="transform -rotate-[2deg]" animationClass="animate-float-fast hover:-translate-y-2" />
              </motion.div>

              {/* Tasks - Bottom Left */}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } } }} className="absolute z-20 top-[430px] left-[70px] w-max">
                <FloatingCard color="dark" icon={CheckSquare} label="Tasks" className="transform rotate-0" animationClass="animate-float-delayed hover:-translate-y-2" />
              </motion.div>

              {/* Documents - Bottom Right */}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } } }} className="absolute z-10 top-[420px] left-[360px] w-max">
                <FloatingCard color="dark" icon={FileText} label="Documents" className="transform -rotate-[8deg]" animationClass="animate-float-medium hover:-translate-y-2" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </section>
    </main>
  );
}
