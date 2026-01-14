interface StatusBreakdownProps {
    breakdown: {
        pending: number;
        reviewed: number;
        interview_scheduled: number;
        shortlisted: number;
        accepted: number;
        rejected: number;
    };
    isAr: boolean;
}

export default function StatusBreakdown({ breakdown, isAr }: StatusBreakdownProps) {
    const total = Object.values(breakdown).reduce((sum, count) => sum + count, 0);

    const statuses = [
        { key: 'pending', label: isAr ? 'قيد الانتظار' : 'Pending', color: 'bg-amber-500', icon: '⏳' },
        { key: 'reviewed', label: isAr ? 'تمت المراجعة' : 'Reviewed', color: 'bg-blue-500', icon: '👁️' },
        { key: 'interview_scheduled', label: isAr ? 'مقابلة مجدولة' : 'Interview', color: 'bg-purple-500', icon: '📅' },
        { key: 'shortlisted', label: isAr ? 'القائمة المختصرة' : 'Shortlisted', color: 'bg-indigo-500', icon: '⭐' },
        { key: 'accepted', label: isAr ? 'مقبول' : 'Accepted', color: 'bg-emerald-500', icon: '✅' },
        { key: 'rejected', label: isAr ? 'مرفوض' : 'Rejected', color: 'bg-red-500', icon: '❌' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-8 bg-brand-500 rounded-full"></span>
                <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {isAr ? 'توزيع الحالات' : 'Status Distribution'}
                </h4>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6">
                {isAr ? 'نظرة عامة على حالة جميع الطلبات' : 'Overview of all application statuses'}
            </p>

            {/* Visual Bar Chart */}
            <div className="space-y-3">
                {statuses.map((status) => {
                    const count = breakdown[status.key as keyof typeof breakdown];
                    const percentage = total > 0 ? (count / total) * 100 : 0;

                    return (
                        <div key={status.key} className="group">
                            <div className="flex items-center justify-between mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400">
                                <div className="flex items-center gap-2">
                                    <span className="text-base">{status.icon}</span>
                                    <span>{status.label}</span>
                                </div>
                                <span className="text-slate-900 dark:text-white">{count}</span>
                            </div>
                            <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden relative">
                                <div 
                                    className={`h-full ${status.color} transition-all duration-500 group-hover:opacity-90 relative`}
                                    style={{ width: `${Math.max(percentage, count > 0 ? 5 : 0)}%` }}
                                >
                                    {count > 0 && (
                                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-xs font-black">
                                            {Math.round(percentage)}%
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">{isAr ? 'الإجمالي:' : 'Total:'}</p>
                    </div>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">{total}</p>
                </div>
                <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/50">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest">{isAr ? 'النجاح:' : 'Success:'}</p>
                    </div>
                    <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{breakdown.accepted}</p>
                </div>
            </div>
        </div>
    );
}
