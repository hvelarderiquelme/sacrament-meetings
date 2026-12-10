export const skeletonStyles = {
  // Base shimmer effect you can combine with sizes
  base: 'animate-pulse bg-slate-100 rounded-xl',

  // Specific component placeholders
  loginForm: 'h-32 w-full animate-pulse bg-slate-100 rounded-xl',
  card: 'h-48 w-full animate-pulse bg-slate-100 rounded-2xl',
  textLine: 'h-4 w-3/4 animate-pulse bg-slate-100 rounded',
  button: 'h-12 w-full animate-pulse bg-slate-100 rounded-xl',
} as const;

// Automatically creates a union type: 'base' | 'loginForm' | 'card' | 'textLine' | 'button'
export type SkeletonVariant = keyof typeof skeletonStyles;