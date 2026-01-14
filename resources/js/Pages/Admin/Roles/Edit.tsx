import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
}

interface EditProps extends PageProps {
    role: Role;
    permissions: Record<string, Permission[]>;
    rolePermissions: string[];
}

export default function Edit({ auth, role, permissions, rolePermissions, locale }: EditProps) {
    const isAr = locale === 'ar';
    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        permissions: rolePermissions || [],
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
            setData('permissions', data.permissions.filter(p => !groupPermissions.map(gp => gp.name).includes(p)));
        } else {
            const newPermissions = new Set([...data.permissions, ...groupPermissions.map(gp => gp.name)]);
            setData('permissions', Array.from(newPermissions));
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.roles.update', role.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white leading-tight">{isAr ? 'تعديل الدور' : 'Edit Role'}</h2>}
        >
            <Head title={isAr ? 'تعديل الدور' : 'Edit Role'} />

            <div className="max-w-5xl mx-auto">
                {/* Header Section */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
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
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                    {isAr ? 'تعديل الدور' : 'Edit Role'}
                                </h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                    {isAr ? 'تحديث اسم الدور وصلاحياته' : 'Update role settings and permissions'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm font-mono font-bold text-slate-500 capitalize">
                        {role.name}
                    </span>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Role Details Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                        <div className="p-6 lg:p-8">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">{isAr ? 'تفاصيل الدور' : 'Role Details'}</h3>
                            <p className="text-sm text-slate-500 mb-6">{isAr ? 'تعديل اسم الدور الوظيفي' : 'Modify the role identity'}</p>
                            
                            <div className="max-w-xl">
                                <InputLabel htmlFor="name" value={isAr ? 'اسم الدور' : 'Role Name'} className="text-slate-700 dark:text-slate-300 font-bold text-sm mb-2" />
                                <TextInput
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold px-4 py-3 focus:ring-brand-500 focus:border-brand-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                    required
                                    disabled={role.name === 'admin'}
                                />
                                {role.name === 'admin' && (
                                    <div className="mt-3 flex items-center gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                                        <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                                        </svg>
                                        <span className="text-sm text-amber-700 dark:text-amber-400 font-semibold">
                                            {isAr ? 'لا يمكن تغيير اسم المشرف الرئيسي' : 'Core Admin role name cannot be changed'}
                                        </span>
                                    </div>
                                )}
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
                                    <p className="text-sm text-slate-500">{isAr ? 'تعديل الصلاحيات المخصصة لهذا الدور' : 'Modify permissions for this role'}</p>
                                </div>
                                <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                    {data.permissions.length} {isAr ? 'محددة' : 'selected'}
                                </span>
                            </div>

                            {role.name === 'admin' && (
                                <div className="mb-6 flex items-center gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                                    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                    <span className="text-sm text-amber-700 dark:text-amber-400 font-semibold">
                                        {isAr ? 'يمتلك المشرف جميع الصلاحيات افتراضياً' : 'Super Admin inherits all permissions by default'}
                                    </span>
                                </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Object.entries(permissions).map(([group, groupPermissions]) => {
                                    const allSelected = groupPermissions.every(p => data.permissions.includes(p.name));
                                    
                                    return (
                                        <div key={group} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                                            <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200 dark:border-slate-700">
                                                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 capitalize">
                                                    {group}
                                                </h4>
                                                {role.name !== 'admin' && (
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
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                {groupPermissions.map((permission) => (
                                                    <label key={permission.id} className={`flex items-center group p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors ${role.name === 'admin' ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
                                                        <input
                                                            type="checkbox"
                                                            className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                                            checked={data.permissions.includes(permission.name)}
                                                            onChange={(e) => handlePermissionChange(permission.name, e.target.checked)}
                                                            disabled={role.name === 'admin'}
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
                            {processing ? (isAr ? 'جاري التحديث...' : 'Saving...') : (isAr ? 'حفظ التغييرات' : 'Save Changes')}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
