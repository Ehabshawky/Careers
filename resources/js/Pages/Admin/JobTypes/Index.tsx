import { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import Pagination from '@/Components/Pagination';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

interface JobType {
    id: number;
    name_en: string;
    name_ar: string;
    slug: string;
    is_active: boolean;
    created_at: string;
}

interface JobTypesIndexProps extends PageProps {
    types: {
        data: JobType[];
        links: any[];
        meta: any;
    };
    filters: {
        search: string;
    };
}

export default function Index({ auth, types, filters, locale }: JobTypesIndexProps) {
    const isAr = locale === 'ar';
    const [search, setSearch] = useState(filters.search || '');
    
    // Modal State
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingType, setEditingType] = useState<JobType | null>(null);
    const [confirmingDeletion, setConfirmingDeletion] = useState<JobType | null>(null);

    // Create Form
    const { data: createData, setData: setCreateData, post: createType, processing: creating, errors: createErrors, reset: resetCreate } = useForm({
        name_en: '',
        name_ar: '',
        slug: '',
        is_active: true,
    });

    // Edit Form
    const { data: editData, setData: setEditData, put: updateType, processing: updating, errors: editErrors, reset: resetEdit } = useForm({
        name_en: '',
        name_ar: '',
        slug: '',
        is_active: true,
    });

    useEffect(() => {
        if (editingType) {
            setEditData({
                name_en: editingType.name_en,
                name_ar: editingType.name_ar,
                slug: editingType.slug,
                is_active: editingType.is_active,
            });
        }
    }, [editingType]);

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        createType(route('admin.job-types.store'), {
            onSuccess: () => {
                setShowCreateModal(false);
                resetCreate();
            },
        });
    };

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingType) return;
        updateType(route('admin.job-types.update', editingType.id), {
            onSuccess: () => {
                setEditingType(null);
                resetEdit();
            },
        });
    };

    const handleDelete = () => {
        if (!confirmingDeletion) return;
        router.delete(route('admin.job-types.destroy', confirmingDeletion.id), {
            onSuccess: () => setConfirmingDeletion(null),
        });
    };

    const toggleStatus = (type: JobType) => {
        router.patch(route('admin.job-types.toggle-status', type.id), {}, {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 dark:text-white leading-tight">{isAr ? 'إدارة أنواع الوظائف' : 'Manage Work Protocols'}</h2>}
        >
            <Head title={isAr ? 'أنواع الوظائف' : 'Job Types'} />

            <div className="flex flex-col gap-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'بروتوكولات العمل' : 'Work Protocols'}
                            </h1>
                            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-sm font-bold rounded-full">
                                {types.data.length}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isAr ? 'إدارة أنواع العقود وطرق العمل' : 'Define and manage employment contract types'}
                        </p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="group flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95"
                    >
                        <svg className="h-5 w-5 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        {isAr ? 'إضافة نوع جديد' : 'Add Protocol'}
                    </button>
                </div>

                {/* Content Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                    {/* Toolbar */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-50/50 to-white dark:from-slate-800/50 dark:to-slate-900">
                        <div className="relative w-full md:w-96">
                            <input 
                                type="text" 
                                placeholder={isAr ? 'بحث عن نوع...' : 'Search protocols...'}
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    router.get(route('admin.job-types.index'), { search: e.target.value }, { preserveState: true, replace: true });
                                }}
                                className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl w-full text-sm font-semibold focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                            <svg className={`absolute top-3.5 h-5 w-5 text-slate-400 ${isAr ? 'right-4' : 'left-4'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Job Types Grid */}
                    <div className="p-6">
                        {types.data.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {types.data.map((type) => (
                                    <div key={type.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden transition-all duration-300 hover:-translate-y-1">
                                        {/* Gradient Top Bar */}
                                        <div className={`h-2 ${type.is_active ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                                        
                                        <div className="p-5">
                                            {/* Icon & Status */}
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/40 flex items-center justify-center">
                                                    <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </div>
                                                <button 
                                                    onClick={() => toggleStatus(type)}
                                                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                                        type.is_active 
                                                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-400' 
                                                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400'
                                                    }`}
                                                >
                                                    {type.is_active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'مخفي' : 'Hidden')}
                                                </button>
                                            </div>
                                            
                                            {/* Type Names */}
                                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 truncate">{type.name_en}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 truncate font-arabic">{type.name_ar}</p>
                                            
                                            {/* Slug */}
                                            <div className="mb-4">
                                                <span className="text-xs font-mono text-slate-400 truncate block">{type.slug}</span>
                                            </div>
                                            
                                            {/* Actions */}
                                            <div className="flex justify-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                                                <button 
                                                    onClick={() => setEditingType(type)}
                                                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-colors text-sm font-semibold"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                    {isAr ? 'تعديل' : 'Edit'}
                                                </button>
                                                <button 
                                                    onClick={() => setConfirmingDeletion(type)}
                                                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors text-sm font-semibold"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                    {isAr ? 'حذف' : 'Delete'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">{isAr ? 'لا توجد أنواع' : 'No protocols found'}</p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">{isAr ? 'لم يتم العثور على نتائج تطابق بحثك.' : 'Try adjusting your search query.'}</p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                        <Pagination links={types.links} />
                    </div>
                </div>

                {/* Create Modal */}
                <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)}>
                    <form onSubmit={handleCreate} className="p-6">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                            {isAr ? 'إضافة نوع جديد' : 'New Work Protocol'}
                        </h2>
                        
                        <div className="space-y-4">
                            <div>
                                <InputLabel value={isAr ? 'الاسم (English)' : 'Name (English)'} />
                                <TextInput
                                    value={createData.name_en}
                                    onChange={(e) => {
                                        setCreateData('name_en', e.target.value);
                                        // Auto-generate slug from English name
                                        const slug = e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                                        setCreateData(data => ({ ...data, name_en: e.target.value, slug }));
                                    }}
                                    className="mt-1 block w-full"
                                />
                                <InputError message={createErrors.name_en} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel value={isAr ? 'الاسم (Arabic)' : 'Name (Arabic)'} />
                                <TextInput
                                    value={createData.name_ar}
                                    onChange={(e) => setCreateData('name_ar', e.target.value)}
                                    className="mt-1 block w-full text-right"
                                />
                                <InputError message={createErrors.name_ar} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel value={isAr ? 'Slug (URL friendly)' : 'Slug (URL friendly)'} />
                                <TextInput
                                    value={createData.slug}
                                    onChange={(e) => setCreateData('slug', e.target.value)}
                                    className="mt-1 block w-full font-mono text-sm"
                                />
                                <InputError message={createErrors.slug} className="mt-2" />
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setCreateData('is_active', !createData.is_active)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                                        createData.is_active ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700'
                                    }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            createData.is_active ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                    />
                                </button>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                    {isAr ? 'نشط (متاح للاختيار)' : 'Active (Available for selection)'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setShowCreateModal(false)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <PrimaryButton disabled={creating}>
                                {isAr ? 'حفظ' : 'Save Protocol'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Modal>

                {/* Edit Modal */}
                <Modal show={!!editingType} onClose={() => setEditingType(null)}>
                    <form onSubmit={handleUpdate} className="p-6">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                            {isAr ? 'تعديل النوع' : 'Edit Protocol'}
                        </h2>
                        
                        <div className="space-y-4">
                            <div>
                                <InputLabel value={isAr ? 'الاسم (English)' : 'Name (English)'} />
                                <TextInput
                                    value={editData.name_en}
                                    onChange={(e) => setEditData('name_en', e.target.value)}
                                    className="mt-1 block w-full"
                                />
                                <InputError message={editErrors.name_en} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel value={isAr ? 'الاسم (Arabic)' : 'Name (Arabic)'} />
                                <TextInput
                                    value={editData.name_ar}
                                    onChange={(e) => setEditData('name_ar', e.target.value)}
                                    className="mt-1 block w-full text-right"
                                />
                                <InputError message={editErrors.name_ar} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel value={isAr ? 'Slug (URL friendly)' : 'Slug (URL friendly)'} />
                                <TextInput
                                    value={editData.slug}
                                    onChange={(e) => setEditData('slug', e.target.value)}
                                    className="mt-1 block w-full font-mono text-sm"
                                />
                                <InputError message={editErrors.slug} className="mt-2" />
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditData('is_active', !editData.is_active)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                                        editData.is_active ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700'
                                    }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            editData.is_active ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                    />
                                </button>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                    {isAr ? 'نشط (متاح للاختيار)' : 'Active (Available for selection)'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setEditingType(null)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <PrimaryButton disabled={updating}>
                                {isAr ? 'حفظ التغييرات' : 'Save Changes'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Modal>

                {/* Delete Confirmation Modal */}
                <Modal show={!!confirmingDeletion} onClose={() => setConfirmingDeletion(null)} maxWidth="md">
                    <div className="p-6">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                            {isAr ? 'حذف هذا النوع؟' : 'Delete Protocol?'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                            {isAr 
                                ? 'لا يمكن التراجع عن هذا الإجراء. يرجى التأكد من عدم وجود وظائف مرتبطة بهذا النوع.' 
                                : 'Are you sure you want to delete this protocol? Ensure no active missions depend on it.'}
                        </p>
                        <div className="flex justify-end gap-3">
                            <SecondaryButton onClick={() => setConfirmingDeletion(null)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <PrimaryButton 
                                onClick={handleDelete}
                                className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
                            >
                                {isAr ? 'حذف' : 'Delete Protocol'}
                            </PrimaryButton>
                        </div>
                    </div>
                </Modal>
            </div>
        </AuthenticatedLayout>
    );
}
