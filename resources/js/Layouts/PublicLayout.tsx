import { PropsWithChildren, useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';

export default function PublicLayout({ children }: PropsWithChildren) {
    const { auth, locale } = usePage().props as any;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-500 font-sans selection:bg-brand-500/30">
            {/* Header / Navbar */}
            <nav className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
                scrolled 
                    ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-lg dark:shadow-slate-900/50 py-2 border-b border-slate-100/50 dark:border-slate-800/50' 
                    : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl py-4'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Logo & Brand */}
                        <div className="flex items-center gap-8">
                            <Link href="/" className="group flex items-center gap-3 cursor-pointer">
                                {/* Logo with Glow Effect */}
                                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                    <ApplicationLogo className="h-20 w-20 sm:h-24 sm:w-24 object-contain relative z-10 transform group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                
                                {/* Brand Text */}
                                <span className="text-xl font-extrabold tracking-tight uppercase group-hover:scale-105 transition-transform duration-300">
                                    <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-slate-100 dark:to-white bg-clip-text text-transparent">EDK</span>
                                    <span className="bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600 dark:from-slate-400 dark:via-slate-300 dark:to-slate-400 bg-clip-text text-transparent italic"> Careers</span>
                                </span>
                            </Link>

                            {/* Main Nav Links (Desktop) */}
                            <div className="hidden md:flex items-center gap-1">
                                <Link 
                                    href={route('home')} 
                                    className="group relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
                                >
                                    <span className={`relative z-10 ${route().current('home') 
                                        ? 'text-white' 
                                        : 'text-slate-700 dark:text-slate-300 group-hover:text-brand-600 dark:group-hover:text-brand-400'
                                    }`}>
                                        {locale === 'ar' ? 'الرئيسية' : 'Home'}
                                    </span>
                                    {route().current('home') && (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-r from-brand-500 to-brand-600 rounded-xl shadow-lg shadow-brand-500/25"></div>
                                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white rounded-full"></div>
                                        </>
                                    )}
                                </Link>
                                
                                <Link 
                                    href={route('jobs.index')} 
                                    className="group relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
                                >
                                    <span className={`relative z-10 ${route().current('jobs.index') 
                                        ? 'text-white' 
                                        : 'text-slate-700 dark:text-slate-300 group-hover:text-brand-600 dark:group-hover:text-brand-400'
                                    }`}>
                                        {locale === 'ar' ? 'الوظائف' : 'Jobs'}
                                    </span>
                                    {route().current('jobs.index') && (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-r from-brand-500 to-brand-600 rounded-xl shadow-lg shadow-brand-500/25"></div>
                                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white rounded-full"></div>
                                        </>
                                    )}
                                </Link>
                            </div>
                        </div>

                        {/* Right Actions (Desktop) */}
                        <div className="hidden md:flex items-center gap-3 lg:gap-6">
                            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700">
                                <ThemeToggle />
                            </div>

                            <div className="h-6 w-[1px] bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent mx-1"></div>

                            {/* Locale Switcher */}
                            <div className="flex items-center whitespace-nowrap">
                                {locale === 'ar' ? (
                                    <a 
                                        href={route('lang', 'en')} 
                                        className="group relative px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 overflow-hidden"
                                    >
                                        <span className="relative z-10 text-slate-700 dark:text-slate-300 group-hover:text-white">
                                            EN
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </a>
                                ) : (
                                    <a 
                                        href={route('lang', 'ar')} 
                                        className="group relative px-4 py-2 rounded-full text-sm font-bold font-arabic transition-all duration-300 overflow-hidden"
                                    >
                                        <span className="relative z-10 text-slate-700 dark:text-slate-300 group-hover:text-white">
                                            AR
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </a>
                                )}
                            </div>

                            <div className="h-6 w-[1px] bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent mx-1"></div>

                            {auth.user ? (
                                <Link 
                                    href={route('dashboard')}
                                    className="group relative inline-flex items-center bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold py-3 px-7 rounded-2xl shadow-xl shadow-brand-500/30 hover:shadow-brand-500/40 transition-all duration-300 hover:scale-[1.03] active:scale-95 text-sm overflow-hidden"
                                >
                                    <span className="relative z-10">
                                        {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                                    </span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                                </Link>
                            ) : (
                                <Link 
                                    href={route('login')}
                                    className="group inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-sm"
                                >
                                    <span>{locale === 'ar' ? 'دخول' : 'Sign In'}</span>
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex md:hidden items-center gap-4">
                            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full">
                                <ThemeToggle />
                            </div>
                            
                            <button 
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="group p-2.5 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {isMobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Drawer */}
                <div className={`md:hidden border-t border-slate-200/50 dark:border-slate-800/50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl transition-all duration-500 ease-out ${
                    isMobileMenuOpen 
                        ? 'max-h-[500px] py-8 opacity-100 translate-y-0' 
                        : 'max-h-0 py-0 opacity-0 -translate-y-4'
                }`}>
                    <div className="px-4 space-y-3">
                        <Link 
                            href={route('home')} 
                            className={`group flex items-center justify-between px-5 py-3.5 rounded-xl font-bold transition-all duration-300 ${
                                route().current('home') 
                                    ? 'bg-gradient-to-r from-brand-500/10 to-brand-600/10 text-brand-600 dark:text-brand-400 border border-brand-500/20' 
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <span>{locale === 'ar' ? 'الرئيسية' : 'Home'}</span>
                            {route().current('home') && (
                                <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
                            )}
                        </Link>
                        
                        <Link 
                            href={route('jobs.index')} 
                            className={`group flex items-center justify-between px-5 py-3.5 rounded-xl font-bold transition-all duration-300 ${
                                route().current('jobs.index') 
                                    ? 'bg-gradient-to-r from-brand-500/10 to-brand-600/10 text-brand-600 dark:text-brand-400 border border-brand-500/20' 
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <span>{locale === 'ar' ? 'الوظائف' : 'Jobs'}</span>
                            {route().current('jobs.index') && (
                                <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
                            )}
                        </Link>
                        
                        <div className="border-t border-slate-100/50 dark:border-slate-800/50 pt-6 flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                    {locale === 'ar' ? 'اللغة' : 'Language'}
                                </span>
                                <div className="flex items-center gap-2">
                                    {locale === 'ar' ? (
                                        <a 
                                            href={route('lang', 'en')} 
                                            className="px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform duration-300"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            English
                                        </a>
                                    ) : (
                                        <a 
                                            href={route('lang', 'ar')} 
                                            className="px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform duration-300 font-arabic"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            العربية
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-center pt-4">
                                {auth.user ? (
                                    <Link 
                                        href={route('dashboard')}
                                        className="group relative w-full text-center bg-gradient-to-r from-brand-500 to-brand-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-xl shadow-brand-500/30 hover:shadow-brand-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <span className="relative z-10">
                                            {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                                        </span>
                                        <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                                    </Link>
                                ) : (
                                    <Link 
                                        href={route('login')}
                                        className="group w-full text-center text-slate-900 dark:text-white px-8 py-3.5 font-bold hover:text-brand-500 dark:hover:text-brand-400 transition-colors border border-slate-200 dark:border-slate-800 rounded-xl hover:border-brand-500/30 hover:bg-gradient-to-r hover:from-brand-500/5 hover:to-brand-600/5"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <span className="inline-flex items-center gap-2">
                                            {locale === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="pt-24 pb-20 overflow-x-hidden min-h-[calc(100vh-80px)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>

            {/* Premium Footer */}
            <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 dark:from-black dark:to-slate-950 text-slate-300 border-t border-slate-800 py-20 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900/5 via-transparent to-transparent"></div>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent"></div>
                
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="col-span-1 md:col-span-2">
                            <Link href="/" className="group flex items-center gap-3 mb-8 w-fit">
                                <div className="relative w-24 h-24 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                    <ApplicationLogo className="h-24 w-24 object-contain relative z-10 transform group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <span className="text-2xl font-extrabold tracking-tight uppercase italic group-hover:scale-105 transition-transform duration-300">
                                    <span className="bg-gradient-to-r from-white via-slate-100 to-white bg-clip-text text-transparent">EDK</span>
                                    <span className="bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 bg-clip-text text-transparent"> Careers</span>
                                </span>
                            </Link>
                            <p className="text-slate-400 max-w-md leading-relaxed text-lg">
                                {locale === 'ar' 
                                    ? 'منصة توظيف احترافية تربط أفضل المواهب في الشرق الأوسط مع كبرى الشركات العالمية.' 
                                    : 'A professional hiring platform connecting top talent with global enterprises across the Middle East.'}
                            </p>
                        </div>
                        
                        <div>
                            <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                                <span className="w-8 h-px bg-gradient-to-r from-brand-500 to-transparent"></span>
                                {locale === 'ar' ? 'الروابط' : 'Links'}
                            </h4>
                            <ul className="space-y-4 text-base">
                                <li>
                                    <Link 
                                        href="/" 
                                        className="group inline-flex items-center gap-2 hover:text-brand-400 transition-colors duration-300"
                                    >
                                        <span className="w-1.5 h-1.5 bg-brand-500/0 group-hover:bg-brand-500 rounded-full transition-all duration-300"></span>
                                        {locale === 'ar' ? 'الرئيسية' : 'Home'}
                                    </Link>
                                </li>
                                <li>
                                    <Link 
                                        href="/jobs" 
                                        className="group inline-flex items-center gap-2 hover:text-brand-400 transition-colors duration-300"
                                    >
                                        <span className="w-1.5 h-1.5 bg-brand-500/0 group-hover:bg-brand-500 rounded-full transition-all duration-300"></span>
                                        {locale === 'ar' ? 'الوظائف' : 'Available Jobs'}
                                    </Link>
                                </li>
                                <li>
                                    <a 
                                        href="#" 
                                        className="group inline-flex items-center gap-2 hover:text-brand-400 transition-colors duration-300"
                                    >
                                        <span className="w-1.5 h-1.5 bg-brand-500/0 group-hover:bg-brand-500 rounded-full transition-all duration-300"></span>
                                        {locale === 'ar' ? 'عن الشركة' : 'About Us'}
                                    </a>
                                </li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                                <span className="w-8 h-px bg-gradient-to-r from-brand-500 to-transparent"></span>
                                {locale === 'ar' ? 'تواصل معنا' : 'Contact'}
                            </h4>
                            <ul className="space-y-5 text-base">
                                <li className="flex items-start gap-4 group">
                                    <div className="p-2 rounded-lg bg-gradient-to-br from-brand-500/10 to-purple-500/10 group-hover:from-brand-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                                        <svg className="h-5 w-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 text-sm">Email</span>
                                        <p className="group-hover:text-brand-400 transition-colors duration-300">hello@edrak.com</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 group">
                                    <div className="p-2 rounded-lg bg-gradient-to-br from-brand-500/10 to-purple-500/10 group-hover:from-brand-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                                        <svg className="h-5 w-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 text-sm">Location</span>
                                        <p className="group-hover:text-brand-400 transition-colors duration-300">Egypt, Cairo</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-slate-500 text-sm font-medium">
                            © 2026 Edrak Careers. All rights reserved.
                        </p>
                        <div className="flex gap-8">
                            <a 
                                href="#" 
                                className="text-slate-400 hover:text-brand-400 transition-colors duration-300 text-sm font-medium relative group"
                            >
                                Privacy Policy
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-brand-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                            </a>
                            <a 
                                href="#" 
                                className="text-slate-400 hover:text-brand-400 transition-colors duration-300 text-sm font-medium relative group"
                            >
                                Terms of Service
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-brand-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}