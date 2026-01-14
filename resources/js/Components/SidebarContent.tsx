import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { User } from '@/types';

export default function SidebarContent({ user }: { user: User }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    return (
        <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="h-20 flex items-center px-8 border-b border-slate-200 dark:border-slate-800">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-24 h-24 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <ApplicationLogo className="h-24 w-24 object-contain" />
                    </div>
                    <span className="text font-black tracking-tight uppercase group-hover:scale-105 transition-transform duration-300">
                        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-slate-100 dark:to-white bg-clip-text text-transparent">EDK</span>
                        <span className="bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600 dark:from-slate-400 dark:via-slate-300 dark:to-slate-400 bg-clip-text text-transparent italic"> Careers</span>
                    </span>
                </Link>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                <Link 
                    href={route('dashboard')} 
                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('dashboard') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                    {isAr ? 'لوحة التحكم' : 'Dashboard Overview'}
                </Link>

                {(user.permissions.includes('view categories') || user.permissions.includes('view jobs') || user.permissions.includes('view companies') || user.permissions.includes('view users') || user.permissions.includes('view roles')) && (
                    <>
                        <div className="pt-6 pb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-4">
                            {isAr ? 'الإدارة' : 'Management'}
                        </div>

                        {user.permissions.includes('view categories') && (
                            <Link 
                                href={route('admin.categories.index')} 
                                className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.categories.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                                {isAr ? 'الفئات' : 'Categories'}
                            </Link>
                        )}

                        {user.permissions.includes('view companies') && (
                            <Link 
                                href={route('admin.companies.index')} 
                                className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.companies.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                {isAr ? 'الشركات' : 'Companies'}
                            </Link>
                        )}

                        {user.permissions.includes('view jobs') && (
                            <>
                                <Link 
                                    href={route('admin.job-types.index')} 
                                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.job-types.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                                    {isAr ? 'أنواع الوظائف' : 'Work Protocols'}
                                </Link>

                                <Link 
                                    href={route('admin.jobs.index')} 
                                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.jobs.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                    {isAr ? 'الوظائف' : 'Manage Jobs'}
                                </Link>

                                <Link 
                                    href={route('admin.form-templates.index')} 
                                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.form-templates.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                    {isAr ? 'قوالب النماذج' : 'Form Templates'}
                                </Link>

                                <Link 
                                    href={route('admin.applications.index')} 
                                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.applications.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                    {isAr ? 'الطلبات' : 'Applications'}
                                </Link>
                            </>
                        )}

                        {(user.permissions.includes('view users') || isAr) && (
                            <Link 
                                href={route('admin.users.index')} 
                                className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.users.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                {isAr ? 'المستخدمين' : 'Users'}
                            </Link>
                        )}

                        {user.permissions.includes('view roles') && (
                            <Link 
                                href={route('admin.roles.index')} 
                                className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('admin.roles.*') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                {isAr ? 'الأدوار والصلاحيات' : 'Roles & Permissions'}
                            </Link>
                        )}
                    </>
                )}

                <div className="pt-6 pb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-4">
                    {isAr ? 'الإعدادات' : 'System'}
                </div>

                <Link 
                    href={route('profile.edit')} 
                    className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-black transition-all ${route().current('profile.edit') ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400 shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}`}
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    {isAr ? 'الملف الشخصي' : 'Settings'}
                </Link>
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-3xl flex items-center gap-4">
                    <div className="h-10 w-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-black">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-slate-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{user.role}</p>
                    </div>
                    <Link 
                        href={route('logout')} 
                        method="post" 
                        as="button" 
                        className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-logout"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" /><path d="M9 12h12l-3 -3" /><path d="M18 15l3 -3" /></svg>                    </Link>
                </div>
            </div>
        </div>
    );
}
