import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import FormBuilder, { FormField } from '@/Components/FormBuilder';

interface FormTemplate {
    id: number;
    name: string;
    description: string | null;
    fields: FormField[];
}

interface EditProps extends PageProps {
    template: FormTemplate;
    locale: string;
}

export default function Edit({ auth, template, locale }: EditProps) {
    const isAr = locale === 'ar';
    
    const { data, setData, put, processing, errors } = useForm({
        name: template.name,
        description: template.description || '',
        fields: template.fields as FormField[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.form-templates.update', template.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white leading-tight">{isAr ? 'تعديل القالب' : 'Edit Template'}</h2>}
        >
            <Head title={isAr ? 'تعديل القالب' : 'Edit Template'} />

            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link 
                            href={route('admin.form-templates.index')}
                            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                        >
                            <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                    {isAr ? 'تعديل القالب' : 'Edit Template'}
                                </h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                    {template.name}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Template Info */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'معلومات القالب' : 'Template Information'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'اسم ووصف القالب' : 'Name and description of this template'}</p>
                            
                            <div className="space-y-6">
                                <div>
                                    <InputLabel htmlFor="name" value={isAr ? 'اسم القالب' : 'Template Name'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <TextInput
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold px-4 py-3"
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="description" value={isAr ? 'الوصف (اختياري)' : 'Description (Optional)'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white font-medium px-4 py-3 h-24"
                                    />
                                    <InputError message={errors.description} className="mt-2" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Fields Builder */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                        <div className="p-6 lg:p-8">
                            <FormBuilder
                                fields={data.fields}
                                onChange={(fields) => setData('fields', fields)}
                                isAr={isAr}
                            />
                            {errors.fields && (
                                <InputError message={typeof errors.fields === 'string' ? errors.fields : 'Please add at least one field'} className="mt-4" />
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-6">
                        <Link
                            href={route('admin.form-templates.index')}
                            className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                        >
                            {isAr ? 'إلغاء' : 'Cancel'}
                        </Link>
                        <button
                            type="submit"
                            disabled={processing || data.fields.length === 0}
                            className="px-8 py-3 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? (isAr ? 'جاري الحفظ...' : 'Saving...') : (isAr ? 'حفظ التغييرات' : 'Save Changes')}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
