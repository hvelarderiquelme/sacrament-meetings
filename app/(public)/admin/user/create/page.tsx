/**
 * Admin user creation form page (/admin/user/create).
 * Collects new account details and temporary credentials, submits via React `useActionState`
 * to the `createUser` Server Action, and displays field-level validation and status alerts.
 */

"use client";
import { inputStyles } from '@/lib/styles/inputs';
import { errorStyles } from '@/lib/styles/errors';
import { useActionState } from 'react';
import { createUser } from '@/lib/actions/admin';
import { AdminUserState } from '@/lib/schemas/admin';


export default function CreateUserPage(){
    const initialState: AdminUserState = { message: null,errors: {} };
    const [state, formAction, isPending] = useActionState(createUser, initialState);

    return (
        <div className={inputStyles.divwrapper}>
            <h2 className='text-xl font-semibold text-slate-900 text-center mb-4'> Create User </h2>
            <form action={formAction} noValidate className={inputStyles.form}>
                <div aria-live="polite" aria-atomic="true">
                    {state.message && (
                        <div className={state.success ? errorStyles.alertSuccess : errorStyles.alertError}>
                            {state.message}
                        </div>    
                    )}
                </div>
                <div className={inputStyles.grid}>
                <div className={`${inputStyles.divwrapper} md:col-span-2`}>
                <label htmlFor='name' className={inputStyles.label}>Name:</label>
                <input
                    name='name' 
                    type='text'
                    id='name'
                    className={inputStyles.text}
                    placeholder='Place given name here'
                    aria-describedby="name-error"
                />
                <div id="name-error" aria-live="polite">
                    {state.errors?.name && (
                        state.errors.name.map(error => 
                            (<p key={error} className={errorStyles.error}>{error}</p>)
                        )
                    )}
                </div>
                </div>

                <div className={inputStyles.divwrapper}>
                <label htmlFor='username' className={inputStyles.label}>Username:</label>
                <input
                    name='username' 
                    type='text'
                    id='username'
                    className={inputStyles.text}
                    placeholder='Username'
                    aria-describedby="username-error"
                />
                <div id="username-error" aria-live="polite">
                    {state.errors?.username && (
                        state.errors.username.map(error => 
                            (<p key={error} className={errorStyles.error}>{error}</p>)
                        )
                    )}
                </div>
                </div>

                <div className={inputStyles.divwrapper}>
                <label htmlFor='password' className={inputStyles.label}>Password:</label>
                <input
                    name='password' 
                    type='password'
                    id='password'
                    className={inputStyles.text}
                    placeholder='Password'
                    aria-describedby="password-error"
                />
                <div id="password-error" aria-live="polite">
                    {state.errors?.password && (
                        state.errors.password.map(error => 
                            (<p key={error} className={errorStyles.error}>{error}</p>)
                        )
                    )}
                </div>
                </div>
                
                <div className={inputStyles.divwrapper}>
                <label htmlFor='role' className={inputStyles.label}>Role:</label>
                <select
                    name='role' 
                    id='role'
                    className={inputStyles.select}
                    defaultValue=''
                    aria-describedby="role-error"
                >
                    <option value='' disabled>What Role?</option>
                    <option value='bishopric'>Bishopric Member</option>
                </select>
                <div id="role-error" aria-live="polite">
                    {state.errors?.role && (
                        state.errors.role.map(error => 
                            (<p key={error} className={errorStyles.error}>{error}</p>)
                        )
                    )}
                </div>
                </div>

                <div className={inputStyles.divwrapper}>
                <label htmlFor='ward_name' className={inputStyles.label}>Ward name:</label>
                <input
                    name='ward_name' 
                    type='text'
                    id='ward_name'
                    className={inputStyles.text}
                    placeholder='Ward name'
                    aria-describedby="ward_name-error"
                />
                <div id="ward_name-error" aria-live="polite">
                    {state.errors?.ward_name && (
                        state.errors.ward_name.map(error => 
                            (<p key={error} className={errorStyles.error}>{error}</p>)
                        )
                    )}
                </div>
                </div>
            </div>
            <div className={inputStyles.centerButtonRow}>
                <button type='submit' className={inputStyles.submitButton} disabled={isPending}>
                    {(isPending ? "Creating" : "Create User")}
                </button>
            </div>
            </form>
            
        </div>
        
    )
}