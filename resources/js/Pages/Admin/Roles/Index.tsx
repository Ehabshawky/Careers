import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import Pagination from '@/Components/Pagination';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface Role {
    id: number;
    name: string;
    permissions_count: number;
    created_at: string;
}

interface RolesIndexProps extends PageProps {
    roles: {
        data: Role[];
        links: any[];
        meta: any;
    };
    filters: {
        search: string;
    };
}

export default function Index({ auth, roles, filters, locale }: RolesIndexProps) {
    const isAr = locale === 'ar';
    const [search, setSearch] = useState(filters.search || '');
    const [confirmingDeletion, setConfirmingDeletion] = useState<Role | null>(null);

    const handleDelete = () => {
        if (!confirmingDeletion) return;
        router.delete(route('admin.roles.destroy', confirmingDeletion.id), {
            onSuccess: () => setConfirmingDeletion(null),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 dark:text-white leading-tight">{isAr ? 'إدارة الأدوار والصلاحيات' : 'Role Management'}</h2>}
        >
            <Head title={isAr ? 'الأدوار' : 'Roles & Permissions'} />

            <div className="flex flex-col gap-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'الأدوار الوظيفية' : 'System Roles'}
                            </h1>
                            <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                {roles.data.length}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isAr ? 'تحديد الصلاحيات ومستويات الوصول' : 'Define access levels and permission scopes'}
                        </p>
                    </div>
                    {auth.user.permissions.includes('create roles') && (
                        <Link
                            href={route('admin.roles.create')}
                            className="group flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 active:scale-95"
                        >
                            <svg className="h-5 w-5 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            {isAr ? 'إضافة دور جديد' : 'Create New Role'}
                        </Link>
                    )}
                </div>

                {/* Content Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                    {/* Toolbar */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-50/50 to-white dark:from-slate-800/50 dark:to-slate-900">
                        <div className="relative w-full md:w-96">
                            <input 
                                type="text" 
                                placeholder={isAr ? 'بحث عن دور...' : 'Search roles...'}
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    router.get(route('admin.roles.index'), { search: e.target.value }, { preserveState: true, replace: true });
                                }}
                                className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl w-full text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                            />
                            <svg className={`absolute top-3.5 h-5 w-5 text-slate-400 ${isAr ? 'right-4' : 'left-4'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Role Cards Grid */}
                    <div className="p-6">
                        {roles.data.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {roles.data.map((role) => (
                                    <div key={role.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden transition-all duration-300 hover:-translate-y-1">
                                        {/* Gradient Top Bar */}
                                        <div className="h-2 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                                        
                                        <div className="p-5">
                                            {/* Icon & Badge */}
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-900/40 dark:to-purple-900/40 flex items-center justify-center">
                                                    <svg className="h-6 w-6 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                                    </svg>
                                                </div>
                                                <span className="px-3 py-1 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 text-xs font-bold rounded-lg">
                                                    {role.permissions_count} {isAr ? 'صلاحية' : 'Perms'}
                                                </span>
                                            </div>
                                            
                                            {/* Role Name */}
                                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 capitalize truncate">{role.name}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                                {role.name === 'admin' ? (isAr ? 'صلاحيات كاملة' : 'Full Access') : (isAr ? 'صلاحيات محدودة' : 'Custom Access')}
                                            </p>
                                            
                                            {/* Actions */}
                                            <div className="flex justify-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                                                {auth.user.permissions.includes('edit roles') && (
                                                    <Link 
                                                        href={route('admin.roles.edit', role.id)}
                                                        className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg transition-colors text-sm font-semibold"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                        {isAr ? 'تعديل' : 'Edit'}
                                                    </Link>
                                                )}
                                                {auth.user.permissions.includes('delete roles') && role.name !== 'admin' && (
                                                    <button 
                                                        onClick={() => setConfirmingDeletion(role)}
                                                        className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors text-sm font-semibold"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                        {isAr ? 'حذف' : 'Delete'}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-900/30 dark:to-purple-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">{isAr ? 'لا توجد أدوار' : 'No roles found'}</p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">{isAr ? 'لم يتم العثور على أدوار تطابق بحثك.' : 'Try adjusting your search query.'}</p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                        <Pagination links={roles.links} />
                    </div>
                </div>

                {/* Delete Confirmation Modal */}
                <Modal show={!!confirmingDeletion} onClose={() => setConfirmingDeletion(null)} maxWidth="md">
                    <div className="p-6">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                            {isAr ? 'حذف هذا الدور؟' : 'Delete Role?'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                            {isAr 
                                ? 'سيتم حذف هذا الدور نهائياً. تأكد من عدم تعيينه لأي مستخدمين.' 
                                : 'Are you sure you want to delete this role? This action cannot be undone.'}
                        </p>
                        <div className="flex justify-end gap-3">
                            <SecondaryButton onClick={() => setConfirmingDeletion(null)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <PrimaryButton 
                                onClick={handleDelete}
                                className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
                            >
                                {isAr ? 'حذف' : 'Delete Role'}
                            </PrimaryButton>
                        </div>
                    </div>
                </Modal>
            </div>
        </AuthenticatedLayout>
    );
}
