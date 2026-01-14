import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { FormField } from '@/Components/FormBuilder';

interface FormTemplate {
    id: number;
    name: string;
    description: string | null;
    fields: FormField[];
    created_by: number;
    created_at: string;
    creator?: {
        name: string;
    };
}

interface IndexProps extends PageProps {
    templates: {
        data: FormTemplate[];
        links: any[];
        total: number;
    };
    locale: string;
}

export default function Index({ auth, templates, locale }: IndexProps) {
    const isAr = locale === 'ar';

    const deleteTemplate = (id: number) => {
        if (confirm(isAr ? 'هل أنت متأكد من حذف هذا القالب؟' : 'Are you sure you want to delete this template?')) {
            router.delete(route('admin.form-templates.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 dark:text-white leading-tight">{isAr ? 'قوالب النماذج' : 'Form Templates'}</h2>}
        >
            <Head title={isAr ? 'قوالب النماذج' : 'Form Templates'} />

            <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'قوالب النماذج' : 'Form Templates'}
                            </h1>
                            <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                {templates.total}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isAr ? 'أنشئ قوالب قابلة لإعادة الاستخدام لنماذج التقديم' : 'Create reusable templates for job application forms'}
                        </p>
                    </div>
                    <Link
                        href={route('admin.form-templates.create')}
                        className="px-6 py-3 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
                        </svg>
                        {isAr ? 'قالب جديد' : 'New Template'}
                    </Link>
                </div>

                {/* Templates Grid */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                    <div className="p-6">
                        {templates.data.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {templates.data.map((template) => (
                                    <div
                                        key={template.id}
                                        className="group bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate mb-1">
                                                    {template.name}
                                                </h3>
                                                {template.description && (
                                                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                                                        {template.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 mb-4 text-xs text-slate-400">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                            </svg>
                                            <span className="font-bold">{template.fields.length} {isAr ? 'حقل' : 'fields'}</span>
                                        </div>

                                        <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                                            <Link
                                                href={route('admin.form-templates.edit', template.id)}
                                                className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-brand-900/30 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg text-xs font-semibold transition-colors text-center"
                                            >
                                                {isAr ? 'تعديل' : 'Edit'}
                                            </Link>
                                            <button
                                                onClick={() => deleteTemplate(template.id)}
                                                className="flex-1 px-3 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg text-xs font-semibold transition-colors"
                                            >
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
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                    </svg>
                                </div>
                                <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">
                                    {isAr ? 'لا توجد قوالب بعد' : 'No templates yet'}
                                </p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                                    {isAr ? 'ابدأ بإنشاء قالب جديد لنماذج التقديم' : 'Get started by creating your first form template'}
                                </p>
                                <Link
                                    href={route('admin.form-templates.create')}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
                                    </svg>
                                    {isAr ? 'إنشاء قالب جديد' : 'Create First Template'}
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
