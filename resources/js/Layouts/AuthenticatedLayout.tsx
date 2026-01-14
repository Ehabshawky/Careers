import { useState, PropsWithChildren, ReactNode } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { User } from '@/types';
import ThemeToggle from '@/Components/ThemeToggle';
import SidebarContent from '@/Components/SidebarContent';

export default function AuthenticatedLayout({ user, header, children }: PropsWithChildren<{ user: User, header?: ReactNode }>) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    return (
        <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-500">
            {/* Sidebar - Desktop */}
            <aside className="fixed inset-y-0 left-0 lg:block hidden w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50">
                <SidebarContent user={user} />
            </aside>

            {/* Main Content Area */}
            <div className="lg:pl-72 flex flex-col min-h-screen">
                {/* Desktop Header */}
                <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80">
                    <div className="flex items-center gap-4">
                         <button className="lg:hidden p-2 text-slate-500" onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}>
                             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                         </button>
                         {header}
                    </div>

                    <div className="flex items-center gap-4">
                         <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-full">
                            <ThemeToggle />
                         </div>
                         <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
                         <div className="flex items-center gap-2">
                             {isAr ? (
                                <Link href={route('lang', 'en')} className="px-3 py-1.5 rounded-xl text-xs font-black border border-slate-200 dark:border-slate-800">EN</Link>
                             ) : (
                                <Link href={route('lang', 'ar')} className="px-3 py-1.5 rounded-xl text-xs font-black dark:text-white font-arabic border border-slate-200 dark:border-slate-800">AR</Link>
                             )}
                         </div>
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>

            {/* Mobile Nav Overlay */}
            {showingNavigationDropdown && (
                 <div className="lg:hidden fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" onClick={() => setShowingNavigationDropdown(false)}>
                    <div className="w-72 h-full bg-white dark:bg-slate-900">
                         <SidebarContent user={user} />
                    </div>
                 </div>
            )}
        </div>
    );
}
