import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import Pagination from '@/Components/Pagination';

interface Job {
    id: number;
    title_en: string;
    title_ar: string;
    location: string;
    type: string;
    is_active: boolean;
    applications_count: number;
    category: {
        id: number;
        name_en: string;
        name_ar: string;
    } | null;
    company?: {
        name: string;
        logo_url: string;
    } | null;
}

interface IndexProps extends PageProps {
    jobs: {
        data: Job[];
        links: any[];
        total: number;
    };
    locale: string;
}

export default function Index({ auth, jobs, locale }: IndexProps) {
    const isAr = locale === 'ar';
    
    // Filter State
    const [activeFilter, setActiveFilter] = useState<boolean | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<number | null>(null);
    
    // Filtered jobs
    const filteredJobs = jobs.data.filter(job => {
        if (activeFilter !== null && job.is_active !== activeFilter) return false;
        if (categoryFilter && job.category?.id !== categoryFilter) return false;
        return true;
    });
    
    // Get unique categories
    const uniqueCategories = Array.from(new Set(jobs.data.map(j => j.category?.id).filter(Boolean)))
        .map(id => jobs.data.find(j => j.category?.id === id)!.category!);

    const handleDelete = (id: number) => {
        if (confirm(isAr ? 'هل أنت متأكد من حذف هذه الوظيفة؟' : 'Are you sure you want to delete this job?')) {
            router.delete(route('admin.jobs.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 dark:text-white leading-tight">{isAr ? 'إدارة الوظائف' : 'Manage Careers'}</h2>}
        >
            <Head title={isAr ? 'الوظائف' : 'Manage Jobs'} />

            <div className="flex flex-col gap-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'الوظائف' : 'Job Listings'}
                            </h1>
                            <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                {jobs.total}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isAr ? 'إدارة ونشر فرص العمل' : 'Manage and publish job opportunities'}
                        </p>
                    </div>
                    <Link
                        href={route('admin.jobs.create')}
                        className="group flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 active:scale-95"
                    >
                        <svg className="h-5 w-5 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        {isAr ? 'إضافة وظيفة' : 'Post New Job'}
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div 
                        onClick={() => setActiveFilter(null)}
                        className={`p-5 rounded-2xl shadow-lg border cursor-pointer transition-all hover:scale-105 ${
                            activeFilter === null
                                ? 'bg-brand-50 dark:bg-brand-900/20 border-brand-500 ring-2 ring-brand-500'
                                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                        }`}>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{isAr ? 'إجمالي الوظائف' : 'Total Jobs'}</p>
                        <p className="text-3xl font-black text-slate-900 dark:text-white">{jobs.total}</p>
                    </div>
                    <div 
                        onClick={() => setActiveFilter(activeFilter === true ? null : true)}
                        className={`p-5 rounded-2xl shadow-lg border cursor-pointer transition-all hover:scale-105 ${
                            activeFilter === true
                                ? 'bg-green-50 dark:bg-green-900/20 border-green-500 ring-2 ring-green-500'
                                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                        }`}>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{isAr ? 'نشط' : 'Active'}</p>
                        <p className="text-3xl font-black text-green-500">{jobs.total-jobs.data.filter(j => !j.is_active).length}</p>
                    </div>
                    <div 
                        onClick={() => setActiveFilter(activeFilter === false ? null : false)}
                        className={`p-5 rounded-2xl shadow-lg border cursor-pointer transition-all hover:scale-105 ${
                            activeFilter === false
                                ? 'bg-slate-100 dark:bg-slate-800 border-slate-400 ring-2 ring-slate-400'
                                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                        }`}>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{isAr ? 'مسودة' : 'Draft'}</p>
                        <p className="text-3xl font-black text-slate-500">{jobs.data.filter(j => !j.is_active).length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-brand-500 to-purple-500 p-5 rounded-2xl shadow-lg text-white">
                        <p className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1">{isAr ? 'إجمالي الطلبات' : 'Total Applications'}</p>
                        <p className="text-3xl font-black">{jobs.data.reduce((sum, j) => sum + j.applications_count, 0)}</p>
                    </div>
                </div>

                {/* Content Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                    {/* Toolbar */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-50/50 to-white dark:from-slate-800/50 dark:to-slate-900">
                        <select 
                            value={categoryFilter || ''}
                            onChange={(e) => setCategoryFilter(e.target.value ? Number(e.target.value) : null)}
                            className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                        >
                            <option value="">{isAr ? 'كل الفئات' : 'All Categories'}</option>
                            {uniqueCategories.map(cat => (
                                <option key={cat.id} value={cat.id}>
                                    {isAr ? cat.name_ar : cat.name_en}
                                </option>
                            ))}
                        </select>
                        <span className="text-sm text-slate-500 font-medium">
                            {isAr ? `عرض ${filteredJobs.length} وظيفة` : `Showing ${filteredJobs.length} jobs`}
                        </span>
                    </div>

                    {/* Jobs List */}
                    <div className="p-6">
                        {filteredJobs.length > 0 ? (
                            <div className="space-y-4">
                                {filteredJobs.map((job) => (
                                    <div 
                                        key={job.id} 
                                        className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-transparent hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                                    >
                                        <div className="flex items-center gap-4 mb-4 md:mb-0">
                                            {/* Company Logo */}
                                            <div className="flex-shrink-0 h-14 w-14 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center p-2 border border-slate-200 dark:border-slate-700">
                                                {job.company?.logo_url ? (
                                                    <img 
                                                        src={job.company.logo_url} 
                                                        alt={job.company.name} 
                                                        className="w-full h-full object-contain"
                                                    />
                                                ) : (
                                                    <div className="text-slate-300 dark:text-slate-600">
                                                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                                                    </div>
                                                )}
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">
                                                        {isAr ? job.title_ar : job.title_en}
                                                    </h3>
                                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                                        job.is_active 
                                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' 
                                                            : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                                                    }`}>
                                                        {job.is_active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'مسودة' : 'Draft')}
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                                                        {isAr ? job.category?.name_ar : job.category?.name_en}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                                        {job.location}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-brand-600 dark:text-brand-400">
                                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                                        {job.applications_count} {isAr ? 'طلب' : 'apps'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2">
                                            <Link 
                                                href={route('admin.jobs.edit', job.id)} 
                                                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg transition-colors text-sm font-semibold"
                                            >
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                                                {isAr ? 'تعديل' : 'Edit'}
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(job.id)}
                                                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors text-sm font-semibold"
                                            >
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                                {isAr ? 'حذف' : 'Delete'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-900/30 dark:to-purple-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">{isAr ? 'لا توجد وظائف' : 'No jobs found'}</p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{isAr ? 'ابدأ بإضافة وظيفتك الأولى' : 'Start by posting your first job'}</p>
                                <Link
                                    href={route('admin.jobs.create')}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/25"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                                    {isAr ? 'إضافة وظيفة' : 'Post New Job'}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                        <Pagination links={jobs.links} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
