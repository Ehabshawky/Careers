import { Link } from '@inertiajs/react';

interface QuickActionProps {
    isAr: boolean;
}

export default function QuickActions({ isAr }: QuickActionProps) {
    const actions = [
        {
            label: isAr ? 'إضافة وظيفة' : 'Post Mission',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            ),
            href: route('admin.jobs.create'),
            color: 'bg-brand-600 hover:bg-brand-700 text-white',
        },
        {
            label: isAr ? 'عرض الطلبات' : 'Review Pipeline',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
            ),
            href: route('admin.applications.index'),
            color: 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100',
        },
        {
            label: isAr ? 'تحديث الملف' : 'Update Profile',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            ),
            href: route('profile.edit'),
            color: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700',
        },
    ];

    return (
        <div className="flex flex-wrap gap-4">
            {actions.map((action, index) => (
                <Link
                    key={index}
                    href={action.href}
                    className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-sm uppercase shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 ${action.color}`}
                >
                    {action.icon}
                    {action.label}
                </Link>
            ))}
        </div>
    );
}
