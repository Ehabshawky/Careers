import { Link } from '@inertiajs/react';

interface ActivityStreamProps {
    activities: any[];
    isAr: boolean;
}

export default function ActivityStream({ activities, isAr }: ActivityStreamProps) {
    if (!activities || activities.length === 0) {
        return (
            <div className="text-center py-12 text-slate-400">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                {isAr ? 'لا يوجد نشاط حديث.' : 'No recent activity detected.'}
            </div>
        );
    }

    return (
        <div className="space-y-4">
             {/* Filter Tabs (Visual Only for now) */}
             <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                <button className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold whitespace-nowrap dark:bg-white dark:text-slate-900">All Activity</button>
                <button className="px-4 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold whitespace-nowrap hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">New Applications</button>
                <button className="px-4 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold whitespace-nowrap hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">Interviews</button>
            </div>

            <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-100 dark:bg-slate-800"></div>

                {activities.map((activity, index) => (
                    <div key={activity.id} className="relative pl-16 py-4 group">
                        {/* Timeline Dot */}
                        <div className="absolute left-[1.15rem] top-6 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 bg-brand-500 z-10 group-hover:scale-125 transition-transform shadow-sm"></div>

                        <div className="flex items-start justify-between bg-white dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-black uppercase text-brand-600 bg-brand-50 dark:bg-brand-900/20 px-2 py-0.5 rounded-md">New Application</span>
                                    <span className="text-[10px] text-slate-400 font-bold">• {new Date(activity.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <h5 className="font-bold text-slate-900 dark:text-white text-sm">
                                    {isAr ? activity.applicant_name : activity.applicant_name}
                                </h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Applied for <span className="font-semibold text-slate-700 dark:text-slate-200">{isAr ? activity.job_title_ar : activity.job_title_en}</span>
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link 
                                    href={route('admin.applications.index')} 
                                    className="p-2 rounded-lg bg-slate-100 text-slate-400 hover:bg-brand-600 hover:text-white transition-all"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="text-center pt-4">
                <Link href={route('admin.applications.index')} className="text-xs font-black uppercase text-slate-400 hover:text-brand-600 transition-colors tracking-widest">
                    {isAr ? 'عرض كل النشاط' : 'View All Activity'}
                </Link>
            </div>
        </div>
    );
}
