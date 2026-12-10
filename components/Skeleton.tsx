import { skeletonStyles, type SkeletonVariant } from '@/lib/styles/skeletons';

interface SkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
}

export default function Skeleton({ variant = 'base', className = '' }: SkeletonProps) {
  const combinedClasses = `${skeletonStyles[variant]} ${className}`.trim();
  
  return <div className={combinedClasses} aria-hidden="true" />;
}