
interface FunnelChartProps {
    stats: {
        total: number;
        shortlisted: number;
    };
    isAr: boolean;
}

export default function FunnelChart({ stats, isAr }: FunnelChartProps) {
    const interviewCount = Math.round(stats.total * 0.6); // Simulate interview count for visual impact
    
    // Calculate percentages relative to total
    const totalWidth = 100;
    const interviewWidth = stats.total > 0 ? (interviewCount / stats.total) * 100 : 0;
    const shortlistedWidth = stats.total > 0 ? (stats.shortlisted / stats.total) * 100 : 0;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-8 bg-brand-500 rounded-full"></span>
                <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {isAr ? 'مسار التوظيف' : 'Candidate Funnel'}
                </h4>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6">
                {isAr ? 'تدفق المرشحين عبر مراحل التوظيف' : 'Candidate flow through hiring stages'}
            </p>

            <div className="relative pt-4 space-y-4">
                {/* Stage 1: Applied */}
                <div className="relative group">
                    <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <span>Applied</span>
                        <span>{stats.total}</span>
                    </div>
                    <div className="h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-brand-200/50 dark:bg-brand-900/20 w-full group-hover:bg-brand-200 dark:group-hover:bg-brand-900/30 transition-colors"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/50 to-transparent"></div>
                    </div>
                </div>

                {/* Connection Line */}
                <div className="h-4 w-0.5 bg-slate-200 dark:bg-slate-700 mx-auto"></div>

                {/* Stage 2: Interview (Simulated) */}
                <div className="relative group">
                     <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <span>Interviewing</span>
                        <span>~{interviewCount}</span>
                    </div>
                    <div className="h-12 flex justify-center">
                        <div 
                            className="bg-accent-100/50 dark:bg-accent-900/20 rounded-2xl h-full group-hover:bg-accent-100 dark:group-hover:bg-accent-900/30 transition-colors relative"
                            style={{ width: `${Math.max(interviewWidth, 10)}%` }}
                        ></div>
                    </div>
                </div>

                 {/* Connection Line */}
                 <div className="h-4 w-0.5 bg-slate-200 dark:bg-slate-700 mx-auto"></div>

                {/* Stage 3: Shortlisted */}
                <div className="relative group">
                     <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <span>Shortlisted</span>
                        <span>{stats.shortlisted}</span>
                    </div>
                     <div className="h-12 flex justify-center">
                        <div 
                            className="bg-emerald-100/50 dark:bg-emerald-900/20 rounded-2xl h-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30 transition-colors relative shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                            style={{ width: `${Math.max(shortlistedWidth, 5)}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-center border border-slate-100 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Conversion Rate:</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white">
                    {stats.total > 0 ? Math.round((stats.shortlisted / stats.total) * 100) : 0}%
                </p>
            </div>
        </div>
    );
}
