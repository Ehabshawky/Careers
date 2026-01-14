import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import FormBuilder, { FormField } from '@/Components/FormBuilder';

interface Category {
    id: number;
    name_en: string;
    name_ar: string;
}

interface Company {
    id: number;
    name: string;
}

interface FormTemplate {
    id: number;
    name: string;
    description: string | null;
}

interface Job {
    id: number;
    title_en: string;
    title_ar: string;
    description_en: string;
    description_ar: string;
    category_id: number;
    company_id: number | null;
    location: string;
    type: string;
    is_active: boolean;
    form_template_id: number | null;
}

interface EditProps extends PageProps {
    job: Job;
    categories: Category[];
    companies: Company[];
    templates: FormTemplate[];
    locale: string;
}

export default function Edit({ auth, job, categories, companies, templates, locale }: EditProps) {
    const isAr = locale === 'ar';
    const { data, setData, put, processing, errors } = useForm({
        title_en: job.title_en,
        title_ar: job.title_ar,
        description_en: job.description_en,
        description_ar: job.description_ar,
        category_id: job.category_id,
        company_id: job.company_id || '',
        location: job.location,
        type: job.type,
        is_active: job.is_active,
        form_template_id: job.form_template_id || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.jobs.update', job.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white leading-tight">{isAr ? 'تعديل الوظيفة' : 'Edit Job'}</h2>}
        >
            <Head title={isAr ? 'تعديل الوظيفة' : 'Edit Job'} />

            <div className="max-w-5xl mx-auto">
                {/* Header Section */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link 
                            href={route('admin.jobs.index')}
                            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                        >
                            <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                    {isAr ? 'تعديل الوظيفة' : 'Edit Job'}
                                </h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                    {isAr ? 'تحديث تفاصيل الوظيفة' : 'Update job details and settings'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <span className={`px-4 py-2 rounded-xl text-sm font-bold ${
                        job.is_active 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}>
                        {job.is_active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'مسودة' : 'Draft')}
                    </span>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Job Details Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'معلومات الوظيفة' : 'Job Information'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'تعديل تفاصيل المسمى الوظيفي والموقع' : 'Modify job title, category and location'}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="title_en" value="Job Title (English)" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <TextInput
                                        id="title_en"
                                        value={data.title_en}
                                        onChange={(e) => setData('title_en', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                        required
                                    />
                                    <InputError message={errors.title_en} className="mt-2" />
                                </div>

                                <div dir="rtl">
                                    <InputLabel htmlFor="title_ar" value="اسم الوظيفة (العربية)" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2 text-right" />
                                    <TextInput
                                        id="title_ar"
                                        value={data.title_ar}
                                        onChange={(e) => setData('title_ar', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold px-4 py-3 text-right focus:ring-brand-500 focus:border-brand-500"
                                        required
                                    />
                                    <InputError message={errors.title_ar} className="mt-2 text-right" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="category_id" value="Category" className="text-slate-700 dark:text-slate-300  font-bold text-sm mb-2" />
                                    <select
                                        id="category_id"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', Number(e.target.value))}
                                        className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                        required
                                    >
                                        <option value="">{isAr ? 'اختر الفئة' : 'Select a Category'}</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {isAr ? cat.name_ar : cat.name_en}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.category_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="company_id" value="Company (Optional)" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <select
                                        id="company_id"
                                        value={data.company_id}
                                        onChange={(e) => setData('company_id', e.target.value)}
                                        className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                    >
                                        <option value="">{isAr ? 'اختر الشركة (اختياري)' : 'Select a Company (Optional)'}</option>
                                        {companies.map((company) => (
                                            <option key={company.id} value={company.id}>
                                                {company.name}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.company_id} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="type" value="Employment Type" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <select
                                        id="type"
                                        value={data.type}
                                        onChange={(e) => setData('type', e.target.value)}
                                        className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                        required
                                    >
                                        <option value="full-time">{isAr ? 'دوام كامل' : 'Full Time'}</option>
                                        <option value="part-time">{isAr ? 'دوام جزئي' : 'Part Time'}</option>
                                        <option value="remote">{isAr ? 'عن بعد' : 'Remote'}</option>
                                        <option value="contract">{isAr ? 'عقد' : 'Contract'}</option>
                                        <option value="freelance">{isAr ? 'عمل حر' : 'Freelance'}</option>
                                    </select>
                                    <InputError message={errors.type} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="location" value="Location" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <TextInput
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800  font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                        required
                                    />
                                    <InputError message={errors.location} className="mt-2" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'الوصف الوظيفي' : 'Job Description'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'تعديل المهام والمسؤوليات' : 'Update responsibilities and requirements'}</p>
                            
                            <div className="space-y-6">
                                <div>
                                    <InputLabel htmlFor="description_en" value="Description (English)" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <textarea
                                        id="description_en"
                                        value={data.description_en}
                                        onChange={(e) => setData('description_en', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-medium px-4 py-3 focus:ring-brand-500 focus:border-brand-500 h-40"
                                        required
                                    />
                                    <InputError message={errors.description_en} className="mt-2" />
                                </div>

                                <div dir="rtl">
                                    <InputLabel htmlFor="description_ar" value="الوصف (العربية)" className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2 text-right" />
                                    <textarea
                                        id="description_ar"
                                        value={data.description_ar}
                                        onChange={(e) => setData('description_ar', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-medium px-4 py-3 focus:ring-brand-500 focus:border-brand-500 h-40 text-right"
                                        required
                                    />
                                    <InputError message={errors.description_ar} className="mt-2 text-right" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Template Selection */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                         <div className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'نموذج التقديم' : 'Application Form Template'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'اختر قالباً جاهزاً أو اتركه فارغاً لعدم طلب حقول إضافية' : 'Select a template or leave empty for standard fields only'}</p>
                            
                            <div>
                                <InputLabel htmlFor="form_template_id" value={isAr ? 'القالب' : 'Form Template (Optional)'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                <select
                                    id="form_template_id"
                                    value={data.form_template_id}
                                    onChange={(e) => setData('form_template_id', e.target.value)}
                                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                >
                                    <option value="">{isAr ? 'لا يوجد - حقول أساسية فقط' : 'None - Standard fields only'}</option>
                                    {templates.map((template) => (
                                        <option key={template.id} value={template.id}>
                                            {template.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.form_template_id} className="mt-2" />
                                <p className="text-xs text-slate-400 mt-2">
                                    {isAr ? 'يمكنك إدارة القوالب من قسم "قوالب النماذج" في القائمة' : 'Manage templates from "Form Templates" in the sidebar'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-6">
                        <div className="w-full sm:w-auto">
                            <InputLabel htmlFor="is_active" value={isAr ? 'الحالة' : 'Status'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                            <select
                                id="is_active"
                                value={data.is_active ? '1' : '0'}
                                onChange={(e) => setData('is_active', e.target.value === '1')}
                                className="w-full sm:w-48 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                            >
                                <option value="1">{isAr ? 'نشط (منشور)' : 'Active (Published)'}</option>
                                <option value="0">{isAr ? 'مسودة' : 'Draft'}</option>
                            </select>
                        </div>

                        <div className="flex gap-3 w-full sm:w-auto">
                            <Link
                                href={route('admin.jobs.index')}
                                className="flex-1 sm:flex-none px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-center"
                            >
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 sm:flex-none px-8 py-3 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? (isAr ? 'جاري الحفظ...' : 'Saving...') : (isAr ? 'حفظ التغييرات' : 'Save Changes')}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
