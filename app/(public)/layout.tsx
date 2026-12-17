/* Shared workspace shell for authenticated routes under (public) (/meetings, /admin, etc.), 
*  pairing a persistent sidebar with a centered main content container.
*  Wraps RoleSidebar in Suspense to read the active NextAuth session (auth()) 
*  dynamically and switch between adminLinks (role === 'admin') and workspaceLinks (bishopric members) 
*  without blocking static shell prerendering.
*  Passes the chosen link set to SideNavigationBar, 
*  which hides the sidebar automatically when no user is signed in.
*/
import SideNavigationBar, { NavItem } from '@/components/side-navigation-bar';
import { Suspense } from 'react';
 import { auth } from '@/auth';

 // Define your current project's navigation items configuration
  const workspaceLinks: NavItem[] = [
    {
      label: 'All Weekly Meetings',
      href: '/meetings',
      icon: '📋',
      isActive: true, // You can toggle this dynamically using your active route path later!
    },
    {
      label: 'Schedule New Sunday',
      href: '/meetings/create',
      icon: '➕',
      isActive: false,
    }

  ];

  const adminLinks: NavItem[] = [
    {
      label: 'Admin Dashboard',
      href: '/admin',
      icon: '',
      isActive: false,
    },
    {
      label: 'Create new user',
      href: '/admin/user/create',
      icon: '➕',
      isActive: false,
    }
  ];

export default function AppWorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  return (
    <div className="flex flex-1 min-h-[calc(100vh-4rem)] bg-slate-50 font-sans">
      
      {/* Reusable, modular navigation sidebar bar element */}
      <Suspense fallback={null}>
        <RoleSidebar/>
      </Suspense>
      
      {/* Main Content Workspace Action Area */}
      <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
        {children}
      </main>

    </div>
  );
}

async function RoleSidebar() {
 
  const session = await auth();
  
  if (session?.user?.role === 'admin'){
    return <SideNavigationBar title= "Admin WorkSpace" links= { adminLinks }/>
  }

  return <SideNavigationBar title="Sacrament Workspace" links={ workspaceLinks }/>
  
}
