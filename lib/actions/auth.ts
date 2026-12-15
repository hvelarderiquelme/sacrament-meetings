"use server";

//Authentication
import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
){
  try{
    await signIn('credentials', formData);
  }catch (error){
    if (error instanceof AuthError) {
      switch (error.type){
        case 'CredentialsSignin':
          return 'Invalid username or password.';
        default:
          return 'Something went wrong.';  
      }
    }
    throw error; //Re-throw so Next.js handles redirects correctly
  }
}

//Log Out function
export async function logout() {
  await signOut({redirectTo: '/'});
  
}
