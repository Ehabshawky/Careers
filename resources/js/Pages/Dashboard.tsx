import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import StatCard from '@/Components/Dashboard/StatCard';
import QuickActions from '@/Components/Dashboard/QuickActions';
import ActivityStream from '@/Components/Dashboard/ActivityStream';
import FunnelChart from '@/Components/Dashboard/FunnelChart';
import StatusBreakdown from '@/Components/Dashboard/StatusBreakdown';

interface DashboardProps extends PageProps {
    applications?: any[];
    stats?: {
        active_jobs: number;
        total_applications: number;
        shortlisted_count: number;
        accepted_count: number;
        status_breakdown: {
            pending: number;
            reviewed: number;
            interview_scheduled: number;
            shortlisted: number;
            accepted: number;
            rejected: number;
        };
        recent_activity: any[];
    };
}

export default function Dashboard({ auth, applications = [], stats }: DashboardProps) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white uppercase tracking-tight">{['admin', 'hr'].includes(auth.user.role) ? (isAr ? 'لمحة عامة' : 'Executive Overview') : (isAr ? 'حسابك' : 'Your Workspace')}</h2>}
        >
            <Head title={['admin', 'hr'].includes(auth.user.role) ? 'Admin Dashboard' : 'Dashboard'} />

            <div className="space-y-10">
                {/* Hero Welcome Card */}
                <div className="bg-brand-600 rounded-[3rem] p-10 lg:p-16 text-white shadow-2xl shadow-brand-500/30 flex flex-col lg:flex-row justify-between items-center gap-10 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
                    <div className="relative z-10 max-w-xl text-center lg:text-left">
                        <h3 className="text-3xl lg:text-5xl font-black mb-6 leading-tight">
                            {isAr ? `أهلاً بك، ${auth.user.name} 👋` : `Good day, ${auth.user.name.split(' ')[0]} 👋`}
                        </h3>
                        <p className="text-brand-100 text-lg font-bold opacity-80 mb-10 leading-relaxed">
                            {isAr 
                                ? 'لوحة التحكم الخاصة بك جاهزة. يمكنك البدء في تتبع طلبات التوظيف أو إضافة فرص جديدة للنمو.' 
                                : 'Your recruitment ecosystem is active. Track candidate flow, manage open missions, and grow your global team.'}
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                            {['admin', 'hr'].includes(auth.user.role) ? (
                                <>
                                    <Link href={route('admin.jobs.create')} className="bg-white text-brand-600 px-8 py-4 rounded-2xl font-black text-sm uppercase shadow-xl hover:scale-105 active:scale-95 transition-all">
                                        {isAr ? 'إضافة وظيفة جديدة' : '+ Launch Mission'}
                                    </Link>
                                    <Link href={route('admin.applications.index')} className="bg-brand-700/50 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-black text-sm uppercase border border-white/20 hover:bg-brand-700 transition-all">
                                        {isAr ? 'عرض الطلبات' : 'View Pipeline'}
                                    </Link>
                                </>
                            ) : (
                                <Link href={route('jobs.index')} className="bg-white text-brand-600 px-8 py-4 rounded-2xl font-black text-sm uppercase shadow-xl hover:scale-105 active:scale-95 transition-all">
                                    {isAr ? 'تصفح الوظائف المتاحة' : 'Explore Open Missions'}
                                </Link>
                            )}
                        </div>
                    </div>
                    {['admin', 'hr'].includes(auth.user.role) && (
                        <div className="relative z-10 hidden lg:block">
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl">
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center">
                                        <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-black uppercase tracking-widest text-brand-200">{isAr ? 'معدل القبول' : 'Success Rate'}</p>
                                        <p className="text-3xl font-black">{stats && stats.total_applications > 0 ? Math.round((stats.accepted_count / stats.total_applications) * 100) : 0}%</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-2 w-32 bg-white/20 rounded-full overflow-hidden">
                                        <div className="h-full bg-white" style={{ width: `${stats && stats.total_applications > 0 ? (stats.accepted_count / stats.total_applications) * 100 : 0}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {['admin', 'hr'].includes(auth.user.role) ? (
                    <>
                        {/* Quick Actions Bar */}
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-premium border border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="w-2 h-8 bg-brand-500 rounded-full"></span>
                                <h4 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{isAr ? 'إجراءات سريعة' : 'Quick Actions'}</h4>
                            </div>
                            <QuickActions isAr={isAr} />
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <StatCard
                                title={isAr ? 'الوظائف النشطة' : 'Active Missions'}
                                value={stats?.active_jobs || 0}
                                icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
                                color="brand"
                                description={isAr ? 'عدد الوظائف المتاحة حالياً للتقديم.' : 'Current open roles available on the public hub.'}
                                trend={{ value: '+8%', direction: 'up', label: 'vs last week' }}
                                action={
                                    <Link href={route('admin.jobs.index')} className="text-xs font-black uppercase text-slate-400 hover:text-brand-600 transition-colors tracking-widest">
                                        Manage &rarr;
                                    </Link>
                                }
                            />

                            <StatCard
                                title={isAr ? 'إجمالي الطلبات' : 'Total Pipeline'}
                                value={stats?.total_applications || 0}
                                icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>}
                                color="accent"
                                description={isAr ? 'عدد السير الذاتية المستلمة كليا.' : 'All resumes submitted across all active roles.'}
                                trend={{ value: '+12%', direction: 'up', label: 'vs last week' }}
                                action={
                                    <Link href={route('admin.applications.index')} className="text-xs font-black uppercase text-slate-400 hover:text-accent-600 transition-colors tracking-widest">
                                        Review &rarr;
                                    </Link>
                                }
                            />

                            <StatCard
                                title={isAr ? 'تم قبولهم' : 'Shortlisted'}
                                value={stats?.shortlisted_count || 0}
                                icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                                color="emerald"
                                description={isAr ? 'المتقدمين الذين انتقلوا للمرحلة التالية.' : 'Candidates currently in the interviewing phase.'}
                                action={
                                    <span className="text-xs font-black uppercase text-slate-400 tracking-widest">High Score</span>
                                }
                            />
                        </div>

                        {/* Funnel & Activity Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Status Breakdown */}
                            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-premium border border-slate-100 dark:border-slate-800">
                                {stats?.status_breakdown && (
                                    <StatusBreakdown breakdown={stats.status_breakdown} isAr={isAr} />
                                )}
                            </div>

                            {/* Activity Stream */}
                            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-premium border border-slate-100 dark:border-slate-800">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="flex items-center gap-3">
                                        <span className="w-2 h-8 bg-brand-500 rounded-full"></span>
                                        <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{isAr ? 'النشاط الأخير' : 'Intelligence Stream'}</h4>
                                    </div>
                                    <div className="h-2 w-2 rounded-full bg-brand-500 animate-pulse"></div>
                                </div>
                                <ActivityStream activities={stats?.recent_activity || []} isAr={isAr} />
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-premium border border-slate-100 dark:border-slate-800">
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">{isAr ? 'طلباتي' : 'My Applications'}</h4>
                            <p className="text-slate-400 font-bold text-sm mb-6">{isAr ? 'تتبع حالة طلبات التوظيف الخاصة بك.' : 'Track the status of your submitted resumes.'}</p>
                            
                            {applications && applications.length > 0 ? (
                                <div className="space-y-4">
                                    {applications.map((app: any) => (
                                        <div key={app.id} className={`p-6 rounded-3xl border transition-all ${
                                            app.status === 'interview_scheduled' ? 'bg-brand-50 border-brand-200 dark:bg-brand-900/10 dark:border-brand-800' : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:bg-white hover:shadow-lg'
                                        }`}>
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h5 className="font-bold text-slate-900 dark:text-white text-lg">
                                                        {isAr ? app.job.title_ar : app.job.title_en}
                                                    </h5>
                                                    <p className="text-slate-500 text-sm mt-1">{app.job.location} • {app.job.type}</p>
                                                </div>
                                                <span className={`px-3 py-1.5 rounded-xl text-[10px] uppercase font-black tracking-widest ${
                                                    ['pending', 'reviewed'].includes(app.status) ? 'bg-amber-100 text-amber-600' : 
                                                    app.status === 'interview_scheduled' ? 'bg-brand-100 text-brand-700 animate-pulse' :
                                                    app.status === 'accepted' ? 'bg-emerald-100 text-emerald-600' : 
                                                    'bg-red-100 text-red-600'
                                                }`}>
                                                    {app.status.replace('_', ' ')}
                                                </span>
                                            </div>

                                            {app.status === 'interview_scheduled' && (
                                                <div className="bg-white/50 dark:bg-black/20 p-4 rounded-2xl mb-4 border border-brand-100 dark:border-brand-800/50">
                                                    <h6 className="text-xs font-black uppercase text-brand-600 mb-2">{isAr ? 'دعوة للمقابلة' : 'Interview Invitation'}</h6>
                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                        <div>
                                                            <p className="text-slate-400 text-xs">{isAr ? 'الموعد' : 'Date & Time'}</p>
                                                            <p className="font-bold text-slate-900 dark:text-white">
                                                                {new Date(app.interview_date).toLocaleString('en-US', {
                                                                    weekday: 'short',
                                                                    year: 'numeric',
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit'
                                                                })}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-slate-400 text-xs">{isAr ? 'النوع' : 'Type'}</p>
                                                            <p className="font-bold text-slate-900 dark:text-white capitalize">{app.interview_type}</p>
                                                        </div>
                                                        <div className="col-span-2">
                                                            <p className="text-slate-400 text-xs">
                                                                {app.interview_type === 'phone' 
                                                                    ? (isAr ? 'رقم الهاتف' : 'Phone Number')
                                                                    : app.interview_type === 'video'
                                                                    ? (isAr ? 'رابط المقابلة' : 'Meeting Link')
                                                                    : (isAr ? 'العنوان' : 'Location')
                                                                }
                                                            </p>
                                                            {app.interview_type === 'phone' ? (
                                                                <p className="font-bold text-slate-900 dark:text-white" dir="ltr">{app.meeting_link}</p>
                                                            ) : (
                                                                <a href={app.interview_type === 'video' ? app.meeting_link : '#'} target="_blank" className="font-bold text-brand-600 hover:underline break-all">
                                                                    {app.meeting_link}
                                                                </a>
                                                            )}
                                                        </div>
                                                        {app.interview_notes && (
                                                            <div className="col-span-2">
                                                                <p className="text-slate-400 text-xs">{isAr ? 'ملاحظات' : 'Notes'}</p>
                                                                <p className="text-slate-700 dark:text-slate-300">{app.interview_notes}</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Evaluation Notes for Accepted/Rejected */}
                                            {['accepted', 'rejected'].includes(app.status) && app.evaluation_notes && (
                                                <div className={`p-4 rounded-2xl mb-4 border ${
                                                    app.status === 'accepted' 
                                                        ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50'
                                                        : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/50'
                                                }`}>
                                                    <h6 className={`text-xs font-black uppercase mb-2 ${
                                                        app.status === 'accepted' ? 'text-emerald-600' : 'text-red-600'
                                                    }`}>
                                                        {isAr ? 'ملاحظات التقييم' : 'Evaluation Notes'}
                                                    </h6>
                                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                                        {app.evaluation_notes}
                                                    </p>
                                                </div>
                                            )}

                                            <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
                                                <span>Applied on {new Date(app.created_at).toLocaleDateString()}</span>
                                                <Link href={route('jobs.show', app.job.id)} className="text-slate-500 hover:text-brand-600 transition-colors">
                                                    View Job &rarr;
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl text-center">
                                    <p className="text-slate-400 text-xs font-black uppercase">{isAr ? 'لا توجد طلبات بعد' : 'No Applications Found'}</p>
                                </div>
                            )}
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-premium border border-slate-100 dark:border-slate-800">
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">{isAr ? 'الملف الشخصي' : 'Candidate Profile'}</h4>
                            <p className="text-slate-400 font-bold text-sm mb-6">{isAr ? 'قم بتحديث معلوماتك الشخصية وسيرتك الذاتية.' : 'Keep your information and resume up to date.'}</p>
                            <Link href={route('profile.edit')} className="inline-flex items-center gap-2 text-brand-600 font-black text-xs uppercase tracking-widest">
                                {isAr ? 'تعديل الملف' : 'Update Profile'} &rarr;
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
