import type { HTMLMotionProps } from 'framer-motion';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type BentoCardProps<T extends "div" | "a" = "div"> = (T extends "div"
  ? HTMLMotionProps<"div">
  : HTMLMotionProps<"a">) & {
  className?: string;
  children: React.ReactNode;
  as?: T;
  variant?: 'default' | 'bright' | 'link';
};

export const BentoCard = <T extends "div" | "a" = "div">({
  className,
  children,
  as,
  variant = 'default',
  ...props
}: BentoCardProps<T>) => {
  const Component = as === 'a' ? motion.a : motion.div;

  const variantClass =
    variant === 'bright' ? 'glass-bright' :
    variant === 'link'   ? 'glass-link'   :
    'glass';

  return (
    <Component
      whileHover={{ scale: 1.012, y: -3 }}
      whileTap={{ scale: 0.988 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={cn(
        'rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden glass-hover-shimmer',
        variantClass,
        className
      )}
      {...(props as any)}
    >
      <div className="shimmer-layer" />
      {children}
    </Component>
  );
};
