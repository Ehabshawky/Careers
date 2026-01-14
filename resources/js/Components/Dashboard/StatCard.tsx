import { ReactNode } from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color: 'brand' | 'accent' | 'emerald' | 'amber';
    description?: string;
    trend?: {
        value: string;
        direction: 'up' | 'down';
        label: string;
    };
    action?: ReactNode;
}

export default function StatCard({ title, value, icon, color, description, trend, action }: StatCardProps) {
    const colorStyles = {
        brand: {
            bg: 'bg-brand-50 dark:bg-brand-900/40',
            text: 'text-brand-600',
            border: 'border-brand-100 dark:border-brand-800',
        },
        accent: {
            bg: 'bg-accent-50 dark:bg-accent-900/40',
            text: 'text-accent-600',
            border: 'border-accent-100 dark:border-accent-800',
        },
        emerald: {
            bg: 'bg-emerald-50 dark:bg-emerald-900/40',
            text: 'text-emerald-600',
            border: 'border-emerald-100 dark:border-emerald-800',
        },
        amber: {
            bg: 'bg-amber-50 dark:bg-amber-900/40',
            text: 'text-amber-600',
            border: 'border-amber-100 dark:border-amber-800',
        },
    };

    const styles = colorStyles[color];

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-premium border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-full group hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
            {/* Background decoration */}
            <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full opacity-5 ${styles.text} bg-current blur-3xl group-hover:opacity-10 transition-opacity`}></div>
            
            <div>
                <div className="flex justify-between items-start mb-6">
                    <div className={`h-14 w-14 ${styles.bg} rounded-2xl flex items-center justify-center ${styles.text} transition-transform group-hover:scale-110 duration-300`}>
                        {icon}
                    </div>
                    {trend && (
                        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${trend.direction === 'up' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' : 'text-red-500 bg-red-50 dark:bg-red-900/30'}`}>
                            <span>{trend.direction === 'up' ? '↑' : '↓'}</span>
                            <span>{trend.value}</span>
                        </div>
                    )}
                </div>
                
                <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2 tracking-wide uppercase">{title}:</h4>
                <div className="flex items-baseline gap-2">
                    <span className={`text-5xl font-black text-slate-900 dark:text-white group-hover:${styles.text} transition-colors`}>{value}</span>
                </div>
                {description && <p className="text-slate-400 text-sm mt-3 font-medium leading-relaxed">{description}</p>}
            </div>

            {action && (
                <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 flex justify-end">
                    {action}
                </div>
            )}
        </div>
    );
}
