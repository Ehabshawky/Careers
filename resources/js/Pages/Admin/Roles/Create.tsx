import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

interface Permission {
    id: number;
    name: string;
}

interface CreateProps extends PageProps {
    permissions: Record<string, Permission[]>;
}

export default function Create({ auth, permissions, locale }: CreateProps) {
    const isAr = locale === 'ar';
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        permissions: [] as string[],
    });

    const handlePermissionChange = (permissionName: string, checked: boolean) => {
        if (checked) {
            setData('permissions', [...data.permissions, permissionName]);
        } else {
            setData('permissions', data.permissions.filter(p => p !== permissionName));
        }
    };

    const toggleGroupPermissions = (groupPermissions: Permission[], allSelected: boolean) => {
        if (allSelected) {
            // Deselect all in group
            setData('permissions', data.permissions.filter(p => !groupPermissions.map(gp => gp.name).includes(p)));
        } else {
            // Select all in group
            const newPermissions = new Set([...data.permissions, ...groupPermissions.map(gp => gp.name)]);
            setData('permissions', Array.from(newPermissions));
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.roles.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white leading-tight">{isAr ? 'إنشاء دور جديد' : 'Create New Role'}</h2>}
        >
            <Head title={isAr ? 'إنشاء دور' : 'New Role'} />

            <div className="max-w-5xl mx-auto">
                {/* Header Section */}
                <div className="flex items-center gap-4 mb-8">
                    <Link 
                        href={route('admin.roles.index')}
                        className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                    >
                        <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'إنشاء دور جديد' : 'Create New Role'}
                            </h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                {isAr ? 'حدد اسم الدور وصلاحياته' : 'Define role identity and permissions'}
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Role Details Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'تفاصيل الدور' : 'Role Details'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'حدد اسم الدور الوظيفي' : 'Define the role identity'}</p>
                            
                            <div className="max-w-xl">
                                <InputLabel htmlFor="name" value={isAr ? 'اسم الدور' : 'Role Name'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                <TextInput
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500"
                                    required
                                    placeholder={isAr ? 'مثال: مدير المحتوى' : 'e.g. Content Moderator'}
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>
                        </div>
                    </div>

                    {/* Permissions Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <div className="p-6 lg:p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'الصلاحيات' : 'Permissions'}</h3>
                                    <p className="text-sm text-slate-500">{isAr ? 'اختر الصلاحيات المخصصة لهذا الدور' : 'Select permissions for this role'}</p>
                                </div>
                                <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                    {data.permissions.length} {isAr ? 'محددة' : 'selected'}
                                </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Object.entries(permissions).map(([group, groupPermissions]) => {
                                    const allSelected = groupPermissions.every(p => data.permissions.includes(p.name));
                                    const someSelected = groupPermissions.some(p => data.permissions.includes(p.name));
                                    
                                    return (
                                        <div key={group} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                                            <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200 dark:border-slate-700">
                                                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 capitalize">
                                                    {group}
                                                </h4>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleGroupPermissions(groupPermissions, allSelected)}
                                                    className={`text-xs font-bold px-2 py-1 rounded-lg transition-colors ${
                                                        allSelected 
                                                            ? 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' 
                                                            : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400 hover:bg-brand-100 hover:text-brand-600'
                                                    }`}
                                                >
                                                    {allSelected ? (isAr ? 'إلغاء الكل' : 'Deselect') : (isAr ? 'تحديد الكل' : 'Select All')}
                                                </button>
                                            </div>
                                            <div className="space-y-2">
                                                {groupPermissions.map((permission) => (
                                                    <label key={permission.id} className="flex items-center group cursor-pointer p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors">
                                                        <input
                                                            type="checkbox"
                                                            className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500 transition-all cursor-pointer"
                                                            checked={data.permissions.includes(permission.name)}
                                                            onChange={(e) => handlePermissionChange(permission.name, e.target.checked)}
                                                        />
                                                        <span className="ml-3 text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors capitalize">
                                                            {permission.name.replace(/_/g, ' ').replace(group + ' ', '')}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3">
                        <Link
                            href={route('admin.roles.index')}
                            className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                        >
                            {isAr ? 'إلغاء' : 'Cancel'}
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-8 py-3 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? (isAr ? 'جاري الحفظ...' : 'Creating...') : (isAr ? 'إنشاء الدور' : 'Create Role')}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
