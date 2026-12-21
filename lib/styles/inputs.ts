/**
 * Shared Tailwind CSS utility classes for form elements across the app.
 * Centralizes consistent slate styling, focus states, validation feedback,
 * and action button appearance for auth, admin, and meeting forms.
 */

export const inputStyles = {
  form: 'space-y-6 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm font-sans max-w-xl mx-auto w-full',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
  divwrapper: 'flex flex-col gap-1.5',
  label: 'text-sm font-medium text-slate-700',
  text: 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
  textarea: 'w-full min-h-[110px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
  date: 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
  select: 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
  checkbox: 'h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900/20 cursor-pointer',
  helperText: 'text-xs text-slate-500',
  error: 'text-xs font-medium text-red-600',
  centerButtonRow: 'flex justify-center pt-2',
  buttonGroup: 'flex items-center justify-end gap-3 pt-2',
  submitButton: 'inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
  cancelButton: 'inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900/10 cursor-pointer',
} as const;
