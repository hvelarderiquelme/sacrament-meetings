import { Suspense } from "react";
import { auth } from '@/auth';


const barDescriptionAdmin = "Manage, Create, Delete or Update User Credentials";
const barDescriptionUser = "Manage, view, and print weekly ward program agendas.";

export default function Header() {
    
  return (
    <header>
       {/* Top Announcement Bar */}
      <div className="w-full bg-slate-900 text-white text-center py-2 text-xs font-sans tracking-wide uppercase">
        Ward Leadership Portal & Member Program Archive
      </div>
      
       <Suspense fallback={null}>
        <RoleDescriptionBar />
       </Suspense>
      
    </header>
  );
}

async function RoleDescriptionBar() {
  const session = await auth();

  if(!session?.user) return null;
  if (session?.user?.role === 'admin') return <p className="mb-8 border-b pb-4 font-sans text-sm text-slate-600 font-medium text-center mt-2">{barDescriptionAdmin}</p>;

  return <p className="mb-8 border-b pb-4 font-sans text-sm text-slate-600 font-medium text-center mt-2">{barDescriptionUser}</p>;
}