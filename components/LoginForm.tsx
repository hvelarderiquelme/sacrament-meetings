"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions/auth";

export default function LoginForm(){
    const [ errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
    const labelClass = "block text-xs font-semibold text-slate-600 mb-1 text-left";
    const inputClass = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-950 focus:outline-none";

    return (
        <form action={formAction} noValidate className="space-y-8">
            <section className="space-y-4 bg-slate-50/50 p-5 rounded-xl border border-slate-100">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Enter Credentials
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="username" className={labelClass}>
                            Username:
                        </label>
                        <input
                        type="text"
                        id="username"
                        name="username"
                        className={inputClass}
                        required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className={labelClass}>
                            Password:
                        </label>
                        <input
                        type="password"
                        id="password"
                        name="password"
                        className={inputClass}
                        required
                        />
                    </div>
                    {/* Error message goes right here, spanning full width */}
                    {errorMessage && (
                        <p
                        aria-live="polite"
                        className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-left"
                        >
                            {errorMessage}
                        </p>
                     )}
                     
                    <div>
                        <button 
                        type="submit"
                        disabled={isPending}
                        className="bg-slate-950 text-white font-medium text-xs rounded-xl px-6 py-2.5 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                           {isPending ? "Signing in..." : "Sign In"}
                        </button>
                    </div>
                </div>
            </section>
            <input
            type="hidden"
            name="redirectTo"
            value="/meetings"
            />
            </form>
    )
}
