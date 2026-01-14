import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import TrustedSection from '@/Components/TrustedSection';
import { PageProps } from '@/types';
import { useState } from 'react';

interface Job {
    id: number;
    title_en: string;
    title_ar: string;
    location: string;
    type: string;
    company_id: number;
    description_en: string;
    description_ar: string;
    category: {
        name_en: string;
        name_ar: string;
    };
    created_at: string;
    company?: Company;
}

interface Category {
    id: number;
    name_en: string;
    name_ar: string;
}

interface Types {
    id: number;
    name_en: string;
    name_ar: string;
    slug: string;
}

interface Company {
    id: number;
    name: string;
    logo: string;
    logo_url?: string;
}

interface IndexProps extends PageProps {
    jobs: {
        data: Job[];
        links: any[];
        total: number;
    };
    categories: Category[];
    types: Types[];
    companies: Company[];
    filters: {
        search?: string;
        category?: string;
        type?: string;
        company?: string;
    };
    locale: string;
}

export default function Index({ jobs, categories, types, companies, filters, locale }: IndexProps) {
    const isAr = locale === 'ar';
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');
    const [type, setType] = useState(filters.type || '');
    const [company, setCompany] = useState(filters.company || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(route('jobs.index'), { search, category, type, company }, { preserveState: true });
    };

    return (
        <PublicLayout>
            <Head title={isAr ? 'البحث عن وظائف' : 'Find Jobs'} />

            {/* Header / Search Area */}
            <div className="bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 dark:from-brand-900 dark:via-slate-900 dark:to-indigo-950 overflow-hidden relative border-b border-brand-500/20 py-16 md:py-20 lg:py-28">
                 {/* Animated Background Elements */}
                 <div className="absolute inset-0 overflow-hidden">
                     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-white/15 to-transparent blur-3xl rounded-full -mr-40 -mt-40 animate-pulse"></div>
                     <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/20 to-transparent blur-3xl rounded-full -ml-20 -mb-20"></div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-brand-400/10 to-transparent rounded-full"></div>
                 </div>
                 
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-bold mb-6 border border-white/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            {isAr ? 'وظائف جديدة متاحة الآن' : 'New positions available now'}
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                            {isAr ? (
                                <>اكتشف <span className="text-brand-200 italic">خطوتك</span> التالية</>
                            ) : (
                                <>Your Next <span className="text-brand-200 italic underline decoration-brand-300/50">Big Move</span> Starts Here</>
                            )}
                        </h1>
                        <p className="text-brand-100/90 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
                            {isAr 
                                ? 'نتيح لك الوصول إلى أرقى الوظائف في كبرى المؤسسات. استخدم الفلاتر للوصول لمبتغاك.' 
                                : 'We provide direct access to the world\'s most prestigious roles. Use the filters below to refine your mission.'}
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="bg-white dark:bg-slate-900 p-3 rounded-[2rem] shadow-2xl flex flex-col lg:flex-row gap-2 lg:items-center">
                        <div className="flex-1 relative">
                            <svg className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            <input
                                type="text"
                                placeholder={isAr ? 'ابحث عن المسمى الوظيفي أو مهارات...' : 'Search Job Titles or Skills...'}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className={`w-full border-transparent focus:ring-0 focus:border-transparent rounded-2xl py-4 bg-transparent dark:text-white font-medium ${isAr ? 'pr-14' : 'pl-14'}`}
                            />
                        </div>
                        <div className="h-10 w-[1px] bg-slate-200 dark:bg-slate-700 hidden lg:block mx-1"></div>
                        <select
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="bg-transparent border-transparent focus:ring-0 focus:border-transparent rounded-2xl py-4 font-bold text-slate-700 dark:text-slate-200 min-w-[200px]"
                        >
                            <option value="" className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? 'كل الشركات' : 'All Companies'}</option>
                            {companies.map((company) => (
                                <option key={company.id} value={company.id} className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? company.name : company.name}</option>
                            ))}
                        </select>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="bg-transparent border-transparent focus:ring-0 focus:border-transparent rounded-2xl py-4 font-bold text-slate-700 dark:text-slate-200 min-w-[200px]"
                        >
                            <option value="" className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? 'كل المجالات' : 'All Categories'}</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id} className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? cat.name_ar : cat.name_en}</option>
                            ))}
                        </select>
                        <div className="h-10 w-[1px] bg-slate-200 dark:bg-slate-700 hidden lg:block mx-1"></div>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                             className="bg-transparent border-transparent focus:ring-0 focus:border-transparent rounded-2xl py-4 font-bold text-slate-700 dark:text-slate-200 min-w-[150px]"
                        >
                            <option value="" className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? 'كل الأنواع' : 'All Types'}</option>
                            {types.map((type) => (
                                <option key={type.id} value={type.slug} className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200">{isAr ? type.name_ar : type.name_en}</option>
                            ))}
                        </select>
                        <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white font-black py-4 px-10 rounded-2xl shadow-xl shadow-brand-500/30 transition-all hover:scale-[1.02] active:scale-95 whitespace-nowrap">
                            {isAr ? 'بحث سريع' : 'Quick Search'}
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        {jobs.total} {isAr ? 'وظيفة متاحة حالياً' : 'Opportunities Found'}
                    </h2>
                </div>

                <div className="grid gap-6">
                    {jobs.data.length > 0 ? (
                        jobs.data.map((job, index) => (
                            <Link 
                                key={job.id} 
                                href={route('jobs.show', job.id)}
                                className="group relative p-6 md:p-8 bg-gradient-to-br from-white via-white to-slate-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/50 rounded-3xl shadow-lg hover:shadow-2xl border border-slate-200/80 dark:border-slate-700/50 transition-all duration-500 flex flex-col md:flex-row gap-6 items-start md:items-center overflow-hidden hover:-translate-y-1"
                            >
                                {/* Decorative gradient orb */}
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-brand-400/20 to-purple-400/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                {/* Company Logo */}
                                <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-2xl flex-shrink-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50 dark:from-brand-900/60 dark:to-brand-800/40 border-2 border-brand-200/50 dark:border-brand-700/30 group-hover:border-brand-400 group-hover:scale-105 transition-all duration-500 shadow-lg">
                                    {job.company ? (
                                        <img src={job.company.logo_url} alt={job.company.name} className="w-full h-full object-contain p-3" />
                                    ) : (
                                        <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
                                            {(isAr ? job.title_ar : job.title_en).charAt(0)}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="flex-1 min-w-0">
                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {job.company && (
                                            <span className="px-3 py-1 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-[10px] font-black tracking-wider uppercase rounded-lg shadow-md shadow-brand-500/20">
                                                {job.company.name}
                                            </span>
                                        )}
                                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold tracking-wider uppercase rounded-lg">
                                            {isAr ? job.category.name_ar : job.category.name_en}
                                        </span>
                                        <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase rounded-lg border border-emerald-200 dark:border-emerald-800">
                                            {job.type}
                                        </span>
                                    </div>
                                    
                                    {/* Job Title */}
                                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                                        {isAr ? job.title_ar : job.title_en}
                                    </h3>
                                    
                                    {/* Job Meta */}
                                    <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm font-semibold text-slate-500 dark:text-slate-400">
                                        <div className="flex items-center gap-1.5">
                                            <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                            <span>{job.location}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                            <span>{new Date(job.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* CTA Button */}
                                <div className="w-full md:w-auto flex items-center justify-center md:justify-end mt-4 md:mt-0">
                                    <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-105 transition-all duration-300">
                                        <span>{isAr ? 'التفاصيل' : 'View Job'}</span>
                                        <svg className={`w-4 h-4 ${isAr ? 'rotate-180' : ''} group-hover:translate-x-1 transition-transform`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="text-center py-40 bg-white dark:bg-slate-900 rounded-[3rem] border border-dashed border-slate-300 dark:border-slate-700">
                             <div className="bg-brand-50 dark:bg-brand-900/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                                <svg className="h-12 w-12 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 17.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                             </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                                {isAr ? 'عذراً، لم نجد نتائج' : 'Oops, No Matches Found'}
                            </h3>
                            <p className="text-slate-500 font-medium max-w-sm mx-auto">
                                {isAr ? 'حاول تغيير معايير البحث أو اختيار مجال آخر.' : 'Try adjusting your filters or switching keywords to broaden your search.'}
                            </p>
                        </div>
                    )}
                </div>

                {/* Modern Pagination */}
                <div className="mt-20 flex justify-center gap-3">
                    {jobs.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            className={`h-14 min-w-[3.5rem] px-5 flex items-center justify-center rounded-2xl font-black transition-all ${
                                link.active
                                    ? 'bg-brand-600 text-white shadow-xl shadow-brand-500/30'
                                    : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                            } ${!link.url && 'opacity-30 cursor-not-allowed hidden'}`}
                             dangerouslySetInnerHTML={{ __html: isAr && link.label.includes('Previous') ? 'السابق' : (isAr && link.label.includes('Next') ? 'التالي' : link.label) }}
                        />
                    ))}
                </div>
            {/* Trusted Companies */}
            <TrustedSection isAr={isAr} />

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-brand-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
                        {isAr ? 'هل أنت مستعد لمستقبلك؟' : 'Ready to Launch Your Career?'}
                    </h2>
                    <p className="text-xl text-brand-100 mb-12 max-w-2xl mx-auto font-medium">
                        {isAr 
                            ? 'انضم إلى شبكة المواهب الخاصة بنا واحصل على تنبيهات بأحدث الوظائف التي تناسب مهاراتك.' 
                            : 'Join our exclusive talent network and get notified about opportunities that match your expertise.'}
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link 
                            href={route('register')} 
                            className="bg-white text-brand-600 font-black py-4 px-10 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
                        >
                            {isAr ? 'سجل الآن' : 'Sign Up Now'}
                        </Link>
                        <Link 
                            href={route('login')} 
                            className="bg-brand-700 text-white font-black py-4 px-10 rounded-2xl shadow-xl hover:bg-brand-800 transition-all"
                        >
                            {isAr ? 'تسجيل الدخول' : 'Login'}
                        </Link>
                    </div>
                </div>
            </section>
            
            </div>
        </PublicLayout>
    );
}
