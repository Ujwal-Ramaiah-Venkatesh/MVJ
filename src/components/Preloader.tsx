"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "@/data/catalog";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(62), 250);
    const t2 = setTimeout(() => setProgress(100), 950);
    const t3 = setTimeout(() => setVisible(false), 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mvj-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F0EA] text-[#181614]"
        >
          {/* Ambient radial studio warmth */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.8) 0%, rgba(235,226,212,0.45) 55%, rgba(226,215,198,0.6) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* 3D rotating metallic 22K gold coin */}
            <div className="[perspective:900px] mb-8">
              <div className="coin-spin-3d relative flex h-24 w-24 items-center justify-center rounded-full border border-[#B88B4A]/70 shadow-[0_22px_45px_-12px_rgba(162,122,55,0.45)]"
                style={{
                  background:
                    "radial-gradient(circle at 32% 28%, #F4DFB0 0%, #CFA35A 42%, #A67932 80%, #835B20 100%)",
                }}
              >
                <div className="flex h-[82%] w-[82%] items-center justify-center rounded-full border border-[#FFF5DC]/50">
                  <span className="font-serif-editorial text-2xl font-semibold tracking-[0.14em] text-[#3B280D]">
                    {BUSINESS_INFO.monogram}
                  </span>
                </div>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-serif-editorial text-center text-3xl tracking-[0.34em] text-[#3E3934] sm:text-4xl"
            >
              {BUSINESS_INFO.shortName}
            </motion.p>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-2.5 text-[10px] font-medium tracking-[0.38em] text-[#8E8274] uppercase"
            >
              JEWELRIES · DAVANAGERE
            </motion.span>
          </div>

          {/* Bottom thin progress pill */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="h-[3px] w-24 overflow-hidden rounded-full bg-[#D8CFC2]">
              <motion.div
                className="h-full rounded-full bg-[#181614]"
                initial={{ width: "12%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
