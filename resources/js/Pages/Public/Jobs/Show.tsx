import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useRef } from 'react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import Modal from '@/Components/Modal';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { FormField } from '@/Components/FormBuilder';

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
    description_en: string;
    description_ar: string;
    location: string;
    type: string;
    created_at: string;
    category: {
        name_en: string;
        name_ar: string;
    };
    company?: Company;
    form_template?: {
        id: number;
        fields: FormField[];
    };
}

interface ShowProps extends PageProps {
    job: Job;
    flash: {
        success?: string;
    };
    locale: string;
    hasApplied: boolean;
}

export default function Show({ job, flash, locale, hasApplied }: ShowProps) {
    const isAr = locale === 'ar';
    const [isModalOpen, setIsModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data, setData, post, processing, errors, reset, progress } = useForm({
        cv: null as File | null,
        answers: {} as Record<string, any>,
        files: {} as Record<string, File>,  // Store file uploads separately
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('jobs.apply', job.id), {
            onSuccess: () => {
                reset();
                setIsModalOpen(false);
            },
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setData('cv', e.target.files[0]);
        }
    };

    return (
        <PublicLayout>
            <Head title={isAr ? job.title_ar : job.title_en} />

            {/* Premium Job Header */}
            <div className="bg-slate-900 dark:bg-black pt-20 pb-40 lg:pt-32 lg:pb-56 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[60%] h-full bg-brand-500/10 blur-[150px] rounded-full"></div>
                
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                         <div className="flex items-center gap-6">
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/10 hidden lg:block overflow-hidden w-24 h-24 flex items-center justify-center">
                                {job.company?.logo_url ? (
                                    <img 
                                        src={job.company.logo_url} 
                                        alt={job.company.name} 
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <ApplicationLogo className="h-16 w-16 text-brand-400" />
                                )}
                            </div>
                            <div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {job.company && (
                                        <span className="px-4 py-1.5 bg-brand-500/20 text-brand-300 text-xs font-black tracking-widest uppercase rounded-full border border-brand-500/30">
                                            {isAr ? job.company.name : job.company.name}
                                        </span>
                                    )}
                                    <span className="px-4 py-1.5 bg-brand-500/20 text-brand-300 text-xs font-black tracking-widest uppercase rounded-full border border-brand-500/30">
                                        {isAr ? job.category.name_ar : job.category.name_en}
                                    </span>
                                    <span className="px-4 py-1.5 bg-slate-800 text-slate-400 text-xs font-black tracking-widest uppercase rounded-full">
                                        {job.type}
                                    </span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
                                    {isAr ? job.title_ar : job.title_en}
                                </h1>
                                <div className="flex flex-wrap items-center gap-6 text-slate-400 font-bold">
                                    <div className="flex items-center gap-2">
                                        <svg className="h-5 w-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                        {job.location}
                                    </div>
                                    <div className="flex items-center gap-2">
                                         <svg className="h-5 w-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                        {new Date(job.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                         </div>
                         {hasApplied ? (
                            <div className="bg-emerald-500/10 border-2 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-black py-5 px-12 rounded-[2rem] text-xl w-full md:w-auto text-center flex items-center justify-center gap-3">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                {isAr ? 'تم التقديم بالفعل' : 'Already Applied'}
                            </div>
                        ) : (
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="bg-brand-600 hover:bg-brand-700 text-white font-black py-5 px-12 rounded-[2rem] shadow-2xl shadow-brand-600/40 transition-all hover:scale-[1.05] active:scale-95 text-xl w-full md:w-auto text-center"
                            >
                                {isAr ? 'تقدم للوظيفة الآن' : 'Apply For This Mission'}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Info Section */}
            <div className="max-w-7xl mx-auto px-4 -mt-24 pb-32 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                     <div className="lg:col-span-2 space-y-12">
                        {/* Status Message */}
                        {flash?.success && (
                            <div className="p-6 bg-emerald-500 text-white rounded-[2rem] shadow-2xl flex items-center gap-6 animate-fade-in">
                                <div className="bg-white/20 p-3 rounded-2xl">
                                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold">{isAr ? 'تم بنجاح!' : 'Great Work!'}</h4>
                                    <p className="opacity-90">{flash.success}</p>
                                </div>
                            </div>
                        )}

                        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 lg:p-16 shadow-premium border border-slate-100 dark:border-slate-800">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                                {isAr ? 'وصف الوظيفة' : 'Mission Description'}
                            </h2>
                            <div className="prose prose-lg dark:prose-invert max-w-none prose-slate">
                                <p className="whitespace-pre-line text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                                    {isAr ? job.description_ar : job.description_en}
                                </p>
                            </div>
                        </div>
                     </div>

                     <div className="lg:col-span-1 space-y-8">
                        {/* Summary Card */}
                        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-premium border border-slate-100 dark:border-slate-800 sticky top-32">
                             <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8">{isAr ? 'ملخص الوظيفة' : 'Job Summary'}</h3>
                             <div className="space-y-6">
                                {job.company && (
                                    <div className="flex gap-4">
                                         <div className="bg-brand-50 dark:bg-brand-900/40 p-3 rounded-2xl text-brand-600">
                                             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                                         </div>
                                         <div>
                                             <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'الشركة' : 'Company'}</p>
                                             <p className="font-bold text-slate-900 dark:text-white">{isAr ? job.company.name : job.company.name}</p>
                                         </div>
                                     </div>
                                )}
                                <div className="flex gap-4">
                                     <div className="bg-brand-50 dark:bg-brand-900/40 p-3 rounded-2xl text-brand-600">
                                         <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                                     </div>
                                     
                                     <div>
                                         <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'المجال' : 'Category'}</p>
                                         <p className="font-bold text-slate-900 dark:text-white">{isAr ? job.category.name_ar : job.category.name_en}</p>
                                     </div>
                                </div>
                                <div className="flex gap-4">
                                     <div className="bg-brand-50 dark:bg-brand-900/40 p-3 rounded-2xl text-brand-600">
                                         <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                     </div>
                                     <div>
                                         <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'الموقع' : 'Location'}</p>
                                         <p className="font-bold text-slate-900 dark:text-white">{job.location}</p>
                                     </div>
                                </div>
                                <div className="flex gap-4">
                                     <div className="bg-brand-50 dark:bg-brand-900/40 p-3 rounded-2xl text-brand-600">
                                         <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                     </div>
                                     <div>
                                         <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'نوع العمل' : 'Work Type'}</p>
                                         <p className="font-bold text-slate-900 dark:text-white capitalize">{job.type}</p>
                                     </div>
                                </div>
                             </div>


                             {hasApplied ? (
                                <div className="mt-12 w-full py-5 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-black rounded-2xl text-center flex items-center justify-center gap-2">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    {isAr ? 'تم التقديم' : 'Applied'}
                                </div>
                            ) : (
                                <button 
                                    onClick={() => setIsModalOpen(true)}
                                    className="mt-12 w-full py-5 bg-slate-900 dark:bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-600 transition-colors shadow-xl"
                                >
                                    {isAr ? 'أريد التقدم الآن' : 'I am Interested'}
                                </button>
                            )}
                        </div>
                     </div>
                </div>
            </div>

            {/* Application Modal Overhaul */}
            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="2xl">
                <div className="p-10 lg:p-14 bg-white dark:bg-slate-950 font-sans">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                                {isAr ? 'طلب تقديم' : 'Launch Application'}
                            </h2>
                            <p className="text-slate-500 font-bold">{isAr ? 'أنت بصدد التقديم لوظيفة' : 'You are applying for'} <span className="text-brand-600">{isAr ? job.title_ar : job.title_en}</span></p>
                        </div>
                        <button onClick={() => setIsModalOpen(false)} className="bg-slate-100 dark:bg-slate-800 p-3 rounded-full hover:bg-slate-200 transition-colors">
                             <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>

                    <form onSubmit={submit} className="space-y-8">
                        {/* Template Fields with Smart Layout */}
                        <div className="space-y-6">
                            {(() => {
                                const fields = job.form_template?.fields || [];
                                const nameFields = fields.filter(f => 
                                    ['first_name', 'second_name', 'middle_name', 'family_name', 'last_name'].some(name => 
                                        f.id.toLowerCase().includes(name) || f.label.toLowerCase().includes('name')
                                    )
                                );
                                const otherFields = fields.filter(f => 
                                    !['first_name', 'second_name', 'middle_name', 'family_name', 'last_name'].some(name => 
                                        f.id.toLowerCase().includes(name) || f.label.toLowerCase().includes('name')
                                    )
                                );

                                return (
                                    <>
                                        {/* Name Fields in Grid */}
                                        {nameFields.length > 0 && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                {nameFields.map((field) => (
                                                    <div key={field.id}>
                                                        <InputLabel 
                                                            htmlFor={field.id} 
                                                            value={field.label} 
                                                            className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" 
                                                        />
                                                        <TextInput
                                                            id={field.id}
                                                            value={data.answers[field.id] || ''}
                                                            onChange={(e) => setData('answers', { ...data.answers, [field.id]: e.target.value })}
                                                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-900 focus:ring-brand-500"
                                                            required={field.required}
                                                        />
                                                        <InputError message={errors[`answers.${field.id}` as keyof typeof errors]} className="mt-2" />
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Other Fields Stacked */}
                                        {otherFields.map((field) => (
                                            <div key={field.id}>
                                    <InputLabel 
                                        htmlFor={field.id} 
                                        value={field.label} 
                                        className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" 
                                    />
                                    
                                    {field.type === 'textarea' ? (
                                        <textarea
                                            id={field.id}
                                            value={data.answers[field.id] || ''}
                                            onChange={(e) => setData('answers', { ...data.answers, [field.id]: e.target.value })}
                                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-900 focus:ring-brand-500 h-32"
                                            required={field.required}
                                        />
                                    ) : field.type === 'select' ? (
                                        <select
                                            id={field.id}
                                            value={data.answers[field.id] || ''}
                                            onChange={(e) => setData('answers', { ...data.answers, [field.id]: e.target.value })}
                                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-900 focus:ring-brand-500"
                                            required={field.required}
                                        >
                                            <option value="">Select Option</option>
                                            {field.options?.map((opt, i) => (
                                                <option key={i} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'file' ? (
                                        <div 
                                            onClick={() => {
                                                const input = document.getElementById(`file_${field.id}`) as HTMLInputElement;
                                                input?.click();
                                            }}
                                            className="mt-2 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl p-10 text-center cursor-pointer hover:border-brand-300 dark:hover:border-brand-700 transition-all bg-slate-50/50 dark:bg-slate-900/50"
                                        >
                                            <svg className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                                            </svg>
                                            <p className="text-slate-500 font-bold">
                                                {data.files[field.id]?.name || data.answers[field.id] || (isAr ? 'اضغط هنا لرفع الملف' : 'Click or Drag file to upload')}
                                            </p>
                                            <input 
                                                id={`file_${field.id}`}
                                                type="file"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        // Store the actual file AND its name
                                                        setData('files', { ...data.files, [field.id]: file });
                                                        setData('answers', { ...data.answers, [field.id]: file.name });
                                                    }
                                                }}
                                                className="hidden"
                                                required={field.required}
                                            />
                                        </div>
                                    ) : (
                                        <TextInput
                                            id={field.id}
                                            type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                                            value={data.answers[field.id] || ''}
                                            onChange={(e) => setData('answers', { ...data.answers, [field.id]: e.target.value })}
                                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-900 focus:ring-brand-500"
                                            required={field.required}
                                        />
                                    )}
                                    <InputError message={errors[`answers.${field.id}` as keyof typeof errors]} className="mt-2" />
                                </div>
                            ))}
                                    </>
                                );
                            })()}
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="px-8 py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors"
                            >
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </button>
                            <button 
                                disabled={processing}
                                className="bg-brand-600 hover:bg-brand-700 text-white font-black py-4 px-10 rounded-2xl shadow-xl shadow-brand-600/30 transition-all disabled:opacity-50"
                            >
                                {processing ? (isAr ? 'جاري الإرسال...' : 'Launching...') : (isAr ? 'إرسال الطلب' : 'Submit Application')}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>
        </PublicLayout>
    );
}
