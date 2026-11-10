"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { canOptimize } from "@/lib/content/image";

export interface BookCardProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  onClick: () => void;
}

export function BookCard({ title, imageSrc, imageAlt, onClick }: BookCardProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className="group w-full text-left cursor-pointer outline-none
        focus-visible:ring-2 focus-visible:ring-myth-500 dark:focus-visible:ring-night-400
        rounded-2xl"
      aria-label={`Ver detalles de ${title}`}
    >
      <div
        className="relative overflow-hidden rounded-2xl
          shadow-md group-hover:shadow-xl transition-shadow duration-300
          ring-1 ring-black/5 dark:ring-white/10"
      >
        <Image
          src={imageSrc}
          unoptimized={!canOptimize(imageSrc)}
          alt={imageAlt}
          width={400}
          height={600}
          className="w-full h-auto object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent
            opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>
      <p
        className="mt-3 px-0.5 font-display text-sm sm:text-base font-semibold leading-snug
          text-myth-700 dark:text-night-200
          group-hover:text-myth-500 dark:group-hover:text-night-300
          transition-colors duration-200 line-clamp-2"
      >
        {title}
      </p>
    </motion.button>
  );
}
