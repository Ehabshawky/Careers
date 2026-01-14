import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import ThemeToggle from '@/Components/ThemeToggle';

export default function Guest({ children }: PropsWithChildren) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    return (
        <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 transition-colors duration-500 font-sans relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-accent-500/10 blur-[120px] rounded-full"></div>
            </div>

            <div className="absolute top-8 right-8 flex items-center gap-4 z-50">
                <div className="bg-white dark:bg-slate-900 p-1 rounded-full shadow-lg border border-slate-200 dark:border-slate-800">
                    <ThemeToggle />
                </div>
                {isAr ? (
                    <a href={route('lang', 'en')} className="px-4 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs font-black border border-slate-200 dark:border-slate-800 shadow-sm">EN</a>
                ) : (
                    <a href={route('lang', 'ar')} className="px-4 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs font-black font-arabic border border-slate-200 dark:border-slate-800 shadow-sm">العربية</a>
                )}
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="flex justify-center mb-10">
                    <Link href="/" className="group flex flex-col items-center gap-4">
                        <div className="relative w-28 h-28 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                            <ApplicationLogo className="h-28 w-28 object-contain" />
                        </div>
                        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                            Edrak<span className="text-brand-500 italic"> Careers</span>
                        </h1>
                    </Link>
                </div>

                <div className="bg-white dark:bg-slate-900 shadow-premium p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800">
                    {children}
                </div>
                
                <p className="mt-8 text-center text-slate-400 text-xs font-black uppercase tracking-widest">
                    &copy; 2026 Edrak Career &bull; Secure Enterprise Portal
                </p>
            </div>
        </div>
    );
}
