"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative py-24 bg-[#050B1A] overflow-hidden">
      {/* Subtle moving background glow */}
      <motion.div
        animate={{ x: [-50, 50, -50], y: [-30, 30, -30] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl top-0 left-1/4"
      />
      <motion.div
        animate={{ x: [30, -30, 30], y: [20, -20, 20] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl bottom-0 right-1/4"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold text-white mb-6"
        >
          About <span className="text-cyan-400">Care.xyz</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          Care.xyz একটি trusted caregiving service platform, যা শিশু, বয়স্ক এবং অসুস্থ পরিবারের সদস্যদের জন্য নির্ভরযোগ্য care service নিশ্চিত করে। আমাদের লক্ষ্য হচ্ছে caregiving প্রক্রিয়াকে সহজ, নিরাপদ এবং সবার জন্য অ্যাক্সেসেবল করা।
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 text-white/70 text-md md:text-lg max-w-3xl mx-auto leading-relaxed"
        >
          আমরা বিশ্বাস করি, পরিবারের প্রিয় মানুষদের যত্ন নেওয়ার ক্ষেত্রে বিশ্বাস এবং নিরাপত্তাই সবচেয়ে গুরুত্বপূর্ণ। তাই Care.xyz শুধুমাত্র যাচাইকৃত এবং প্রশিক্ষিত caregivers-এর মাধ্যমে সেবা প্রদান করে। 
        </motion.p>
      </div>
    </section>
  );
}
