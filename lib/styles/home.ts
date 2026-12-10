export const homeStyles = {
  // Layout & Hero
  pageWrapper: 'relative flex-1 flex flex-col items-center justify-center px-4 py-20 min-h-[80vh]',
  heroContainer: 'absolute inset-0 z-0 select-none pointer-events-none',
  heroImage: 'object-cover object-center brightness-[0.92] contrast-[0.98]',
  heroOverlay: 'absolute inset-0 bg-gradient-to-b from-slate-50/20 via-transparent to-slate-50/30',

  // Main Card
  card: 'relative z-10 max-w-xl w-full bg-white/95 backdrop-blur border border-slate-200/60 rounded-2xl shadow-2xl shadow-slate-900/10 p-8 md:p-12 text-center space-y-8',
  emblem: 'mx-auto w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center text-3xl shadow-inner',

  // Typography & Dividers
  headerGroup: 'space-y-3',
  title: 'font-serif font-bold text-4xl md:text-5xl tracking-tight text-slate-900',
  subtitle: 'font-sans text-xs font-semibold tracking-widest text-slate-400 uppercase',
  divider: 'w-16 h-0.5 bg-slate-300 mx-auto rounded-full',
  description: 'font-sans text-slate-600 leading-relaxed max-w-sm mx-auto text-sm md:text-base',

  // Navigation & Actions
  navContainer: 'pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto',
  primaryButton: 'flex-1 inline-flex items-center justify-center bg-slate-950 text-white font-sans font-medium text-sm rounded-xl px-6 py-3.5 hover:bg-slate-800 active:scale-[0.99] transition-all shadow-sm shadow-slate-900/10',
} as const;
