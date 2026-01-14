import { useState } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import ApplicationLogo from '@/Components/ApplicationLogo';
import TrustedSection from '@/Components/TrustedSection';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

interface Company {
    id: number;
    name: string;
    logo: string;
    logo_url?: string;
}

interface Job {
    id: number;
    title_en: string;
    title_ar: string;
    location: string;
    type: string;
    company?: Company;
    company_name?: string;
    company_logo?: string;
    company_logo_url?: string;
    category: {
        name_en: string;
        name_ar: string;
    };
    created_at: string;
}

interface Category {
    id: number;
    name_en: string;
    name_ar: string;
    jobs_count: number;
}

interface HomeProps extends PageProps {
    featuredJobs: Job[];
    categories: Category[];
    locale: string;
    newOpportunitiesCount: number;
}

export default function Home({ featuredJobs, categories, locale, newOpportunitiesCount }: HomeProps) {
    const isAr = locale === 'ar';

    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(route('jobs.index'), { search: searchQuery });
    };

    const styles = {
        highlight: "bg-gradient-to-r from-brand-600 to-accent-500",
    };

    return (
        <PublicLayout>
            <Head title={isAr ? 'الرئيسية' : 'Home'} />

            {/* Premium Hero Section */}
            <section className="relative overflow-hidden pb-24 lg:pb-40">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                    <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-500/10 blur-[120px] rounded-full"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-500/10 blur-[120px] rounded-full"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-bold mb-8 border border-brand-100 dark:border-brand-800 animate-fade-in">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                            </span>
                            {isAr 
                                ? `تم إضافة ${newOpportunitiesCount} وظيفة جديدة هذا الأسبوع` 
                                : <span className="flex items-center gap-1">{newOpportunitiesCount} New opportunities added this week</span>}
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
                            {isAr ? (
                                <>مستقبلك المهني يبدأ <span className="text-brand-600 dark:text-brand-400 italic">هنا</span></>
                            ) : (
                                <>Elevate Your <span className="text-brand-600 dark:text-brand-400 italic underline decoration-brand-200/50">Career</span> Beyond Limits</>
                            )}
                        </h1>
                        
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
                            {isAr 
                                ? 'اكتشف فرصاً استثنائية في أفضل الشركات العالمية. نحن نربط الطموح بالفرص المناسبة.' 
                                : 'Discover exceptional roles in world-class companies. We bridge the gap between ambition and opportunity with precision.'}
                        </p>

                        <div className="max-w-2xl mx-auto mb-12">
                            <form onSubmit={handleSearch} className="relative group">
                                <div className="absolute inset-0 bg-brand-500/20 blur-xl rounded-2xl group-hover:bg-brand-500/30 transition-all duration-500"></div>
                                <div className="relative flex bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800">
                                    <div className="flex-1 flex items-center px-4">
                                        <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                                        <input 
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder={isAr ? 'ابحث عن المسمى الوظيفي، الكلمات المفتاحية...' : 'Search job titles, keywords...'}
                                            className="w-full border-0 bg-transparent focus:ring-0 text-slate-900 dark:text-white font-bold placeholder:text-slate-400 h-10"
                                        />
                                    </div>
                                    <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-500/30">
                                        {isAr ? 'بحث' : 'Search'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 text-sm font-bold text-slate-500">
                            <span>{isAr ? 'شائع:' : 'Trending:'}</span>
                            {categories
                                .sort((a, b) => b.jobs_count - a.jobs_count)
                                .slice(0, 4)
                                .map(category => (
                                <Link 
                                    key={category.id} 
                                    href={route('jobs.index', { category: category.id })} 
                                    className="hover:text-brand-500 transition-colors underline decoration-slate-300 hover:decoration-brand-500"
                                >
                                    #{isAr ? category.name_ar : category.name_en}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Enterprise Logos / Trust Section */}
            <TrustedSection isAr={isAr} />

            {/* Categories Section */}
            <section id="categories" className="py-24 bg-white dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
                                {isAr ? 'ابحث حسب رغبتك' : 'Discover by Industry'}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                {isAr 
                                    ? `تصفح الوظائف المتاحة في ${categories.length} قطاعاً مختلفاً.` 
                                    : `Browse vacancies across ${categories.length} high-growth sectors curated for your expertise.`}
                            </p>
                        </div>
                        <Link href={route('jobs.index')} className="text-brand-600 font-bold hover:gap-3 transition-all flex items-center gap-2 group">
                            {isAr ? 'عرض الكل' : 'View all categories'}
                            <svg className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 ${isAr ? 'rotate-180 group-hover:-translate-x-1' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={route('jobs.index', { category: category.id })}
                                className="group p-8 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-transparent hover:border-brand-200 dark:hover:border-brand-800 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-2 relative overflow-hidden"
                            >
                                <div className="bg-brand-100 dark:bg-brand-900/50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
                                     <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{isAr ? category.name_ar : category.name_en}</h3>
                                <p className="text-slate-500 text-sm font-medium">
                                    {category.jobs_count} {isAr ? (category.jobs_count === 1 ? 'فرصة' : 'فرص') : (category.jobs_count === 1 ? 'Opportunity' : 'Opportunities')}
                                </p>
                                
                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-brand-500 text-white rounded-full p-2">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Jobs Section */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-xl mb-16">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
                            {isAr ? 'أحدث الفرص' : 'Latest Opportunities'}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg">
                            {isAr ? 'فرص تم اختيارها بعناية لتناسب المتخصصين والباحثين عن التميز.' : 'Curated roles for professionals seeking excellence and long-term career growth.'}
                        </p>
                    </div>

                    {featuredJobs.length > 0 ? (
                        <div className="grid gap-8 lg:grid-cols-2">
                            {featuredJobs.map((job) => (
                                <div key={job.id} className="group p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-premium hover:shadow-premium-hover border border-slate-100 dark:border-slate-800 transition-all duration-500 flex flex-col md:flex-row gap-8 items-start md:items-center">
                                    {/* Company Logo */}
                                    <div className="bg-slate-100 dark:bg-slate-800 h-20 w-20 rounded-3xl flex-shrink-0 flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-300 relative border border-slate-200 dark:border-slate-700 group-hover:border-brand-200 dark:group-hover:border-brand-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900" 
                                         title={job.company?.name || job.company_name || 'Generic Application'}>
                                        
                                        {job.company?.logo_url ? (
                                            <img 
                                                src={job.company.logo_url} 
                                                alt={job.company.name} 
                                                className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                            />
                                        ) : (
                                            <ApplicationLogo className="w-full h-full opacity-60 dark:opacity-40 group-hover:opacity-100 transition-opacity" />
                                        )}
                                    </div>
                                    
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="px-3 py-1 bg-brand-300 dark:bg-brand-500/30 text-brand-600 dark:text-brand-400 text-xs font-bold rounded-full border border-brand-100 dark:border-brand-800">
                                                {isAr ? job.company?.name : job.company?.name}
                                            </span>
                                            <span className="px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-xs font-bold rounded-full border border-brand-100 dark:border-brand-800">
                                                {isAr ? job.category.name_ar : job.category.name_en}
                                            </span>
                                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-full capitalize">
                                                {job.type}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-600 transition-colors">
                                            {isAr ? job.title_ar : job.title_en}
                                        </h3>
                                        <div className="flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
                                            <div className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                                {job.location}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                                {new Date(job.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <Link
                                        href={route('jobs.show', job.id)}
                                        className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-brand-600 dark:hover:bg-brand-400 dark:hover:text-white transition-all self-stretch md:self-center flex items-center justify-center"
                                    >
                                        {isAr ? 'عرض التفاصيل' : 'Details'}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-slate-500 dark:text-slate-400 text-lg mb-8">
                                {isAr ? 'لا توجد وظائف متاحة حالياً. تحقق مرة أخرى قريباً!' : 'No opportunities available at the moment. Check back soon!'}
                            </p>
                            <Link 
                                href={route('jobs.index')} 
                                className="inline-flex px-8 py-3 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-colors"
                            >
                                {isAr ? 'تصفح جميع الوظائف' : 'View All Jobs'}
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
