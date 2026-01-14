import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps, User } from '@/types';
import Pagination from '../../../Components/Pagination';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

interface UsersIndexProps extends PageProps {
    users: {
        data: User[];
        links: any[];
        meta: any;
    };
    filters: {
        search: string;
    };
}

export default function Index({ auth, users, filters, locale }: UsersIndexProps) {
    const isAr = locale === 'ar';
    const [search, setSearch] = useState(filters.search || '');
    
    // Modal State
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState<User | null>(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    // Forms
    const createForm = useForm({
        name: '',
        email: '',
        password: '',
        role: 'user',
    });

    const editForm = useForm({
        name: '',
        email: '',
        password: '',
        role: 'user',
    });

    // Create User
    const createUser = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(route('admin.users.store'), {
            onSuccess: () => {
                setShowCreateModal(false);
                createForm.reset();
            }
        });
    };

    // Open Edit Modal
    const openEditModal = (user: User) => {
        setEditingUser(user);
        editForm.setData({
            name: user.name,
            email: user.email,
            password: '', // Password optional for edit
            role: user.role,
        });
    };

    // Update User
    const updateUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;
        
        editForm.put(route('admin.users.update', editingUser.id), {
            onSuccess: () => {
                setEditingUser(null);
                editForm.reset();
            }
        });
    };

    // Delete User
    const deleteUser = () => {
        if (!confirmingUserDeletion) return;
        
        router.delete(route('admin.users.destroy', confirmingUserDeletion.id), {
            onSuccess: () => setConfirmingUserDeletion(null)
        });
    };

    // Calculate stats
    const totalUsers = users.meta ? users.meta.total : users.data.length;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white uppercase tracking-tight">{isAr ? 'إدارة المستخدمين' : 'User Management'}</h2>}
        >
            <Head title={isAr ? 'المستخدمين' : 'Users'} />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            {isAr ? 'إدارة المستخدمين' : 'User Management'}
                        </h1>
                        <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 text-sm font-bold rounded-full">
                            {totalUsers}
                        </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        {isAr ? 'إدارة حسابات المستخدمين والصلاحيات' : 'Manage user accounts and permissions'}
                    </p>
                </div>
                {auth.user.permissions.includes('create users') && (
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:from-cyan-600 dark:to-blue-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95"
                    >
                        <svg className="h-5 w-5 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        {isAr ? 'إضافة مستخدم' : 'Add User'}
                    </button>
                )}
            </div>

            {/* Content Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-50/50 to-white dark:from-slate-800/50 dark:to-slate-900">
                    <div className="relative w-full md:w-96">
                        <input 
                            type="text" 
                            placeholder={isAr ? 'بحث عن مستخدم...' : 'Search users...'}
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                router.get(route('admin.users.index'), { search: e.target.value }, { preserveState: true, replace: true });
                            }}
                            className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl w-full text-sm font-semibold focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
                        />
                        <svg className={`absolute top-3.5 h-5 w-5 text-slate-400 ${isAr ? 'right-4' : 'left-4'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Users Grid */}
                <div className="p-6">
                    {users.data.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {users.data.map((user) => (
                                <div key={user.id} className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden transition-all duration-300 hover:-translate-y-1">
                                    {/* Gradient Top Bar */}
                                    <div className={`h-2 bg-gradient-to-r ${
                                        user.role === 'admin' ? 'from-purple-500 to-pink-500' :
                                        user.role === 'hr' ? 'from-blue-500 to-indigo-500' :
                                        'from-cyan-500 to-blue-500'
                                    }`}></div>
                                    
                                    <div className="p-5">
                                        {/* Avatar & Role Badge */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black ${
                                                user.role === 'admin' ? 'bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 text-purple-600 dark:text-purple-400' :
                                                user.role === 'hr' ? 'bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/40 dark:to-indigo-900/40 text-blue-600 dark:text-blue-400' :
                                                'bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/40 dark:to-blue-900/40 text-cyan-600 dark:text-cyan-400'
                                            }`}>
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400' :
                                                user.role === 'hr' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' :
                                                'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                                            }`}>
                                                {user.role}
                                            </span>
                                        </div>
                                        
                                        {/* User Info */}
                                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 truncate">{user.name}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2 truncate">{user.email}</p>
                                        <p className="text-xs text-slate-400 mb-4">
                                            {isAr ? 'انضم' : 'Joined'}: {new Date(user.created_at).toLocaleDateString()}
                                        </p>
                                        
                                        {/* Actions */}
                                        <div className="flex justify-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                                            {auth.user.permissions.includes('edit users') && (
                                                <button 
                                                    onClick={() => openEditModal(user)}
                                                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-cyan-50 dark:hover:bg-cyan-900/30 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 rounded-lg transition-colors text-sm font-semibold"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                    {isAr ? 'تعديل' : 'Edit'}
                                                </button>
                                            )}
                                            {auth.user.permissions.includes('delete users') && user.id !== auth.user.id && (
                                                <button 
                                                    onClick={() => setConfirmingUserDeletion(user)}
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
                            <div className="bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/30 dark:to-blue-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                            <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">{isAr ? 'لا يوجد مستخدمين' : 'No users found'}</p>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">{isAr ? 'لم يتم العثور على مستخدمين.' : 'Try adjusting your search query.'}</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                    <Pagination links={users.links} />
                </div>
            </div>

            {/* Create Modal */}
            <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)}>
                <form onSubmit={createUser} className="p-6">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                        {isAr ? 'إضافة مستخدم جديد' : 'Add New User'}
                    </h2>
                    
                    <div className="space-y-4">
                        <div>
                            <InputLabel value={isAr ? 'الاسم' : 'Name'} />
                            <TextInput 
                                type="text"
                                value={createForm.data.name}
                                onChange={e => createForm.setData('name', e.target.value)}
                                className="w-full mt-1"
                                required
                            />
                            <InputError message={createForm.errors.name} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'البريد الإلكتروني' : 'Email'} />
                            <TextInput 
                                type="email"
                                value={createForm.data.email}
                                onChange={e => createForm.setData('email', e.target.value)}
                                className="w-full mt-1"
                                required
                            />
                            <InputError message={createForm.errors.email} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'كلمة المرور' : 'Password'} />
                            <TextInput 
                                type="password"
                                value={createForm.data.password}
                                onChange={e => createForm.setData('password', e.target.value)}
                                className="w-full mt-1"
                                required
                            />
                            <InputError message={createForm.errors.password} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'الدور' : 'Role'} />
                            <select 
                                value={createForm.data.role}
                                onChange={e => createForm.setData('role', e.target.value)}
                                className="w-full mt-1 rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 shadow-sm"
                            >
                                <option value="user">User</option>
                                <option value="hr">HR</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <SecondaryButton onClick={() => setShowCreateModal(false)}>
                            {isAr ? 'إلغاء' : 'Cancel'}
                        </SecondaryButton>
                        <PrimaryButton disabled={createForm.processing}>
                            {isAr ? 'إضافة' : 'Create User'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Edit Modal */}
            <Modal show={!!editingUser} onClose={() => setEditingUser(null)}>
                <form onSubmit={updateUser} className="p-6">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                        {isAr ? 'تعديل المستخدم' : 'Edit User'}
                    </h2>
                    
                    <div className="space-y-4">
                        <div>
                            <InputLabel value={isAr ? 'الاسم' : 'Name'} />
                            <TextInput 
                                type="text"
                                value={editForm.data.name}
                                onChange={e => editForm.setData('name', e.target.value)}
                                className="w-full mt-1"
                                required
                            />
                            <InputError message={editForm.errors.name} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'البريد الإلكتروني' : 'Email'} />
                            <TextInput 
                                type="email"
                                value={editForm.data.email}
                                onChange={e => editForm.setData('email', e.target.value)}
                                className="w-full mt-1"
                                required
                            />
                            <InputError message={editForm.errors.email} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'كلمة المرور (اتركها فارغة للإبقاء على الحالية)' : 'Password (Leave blank to keep current)'} />
                            <TextInput 
                                type="password"
                                value={editForm.data.password}
                                onChange={e => editForm.setData('password', e.target.value)}
                                className="w-full mt-1"
                            />
                            <InputError message={editForm.errors.password} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel value={isAr ? 'الدور' : 'Role'} />
                            <select 
                                value={editForm.data.role}
                                onChange={e => editForm.setData('role', e.target.value)}
                                className="w-full mt-1 rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 shadow-sm"
                            >
                                <option value="user">User</option>
                                <option value="hr">HR</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <SecondaryButton onClick={() => setEditingUser(null)}>
                            {isAr ? 'إلغاء' : 'Cancel'}
                        </SecondaryButton>
                        <PrimaryButton disabled={editForm.processing}>
                            {isAr ? 'حفظ التغييرات' : 'Save Changes'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Deletion Confirmation Modal */}
            <Modal show={!!confirmingUserDeletion} onClose={() => setConfirmingUserDeletion(null)}>
                <div className="p-6">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white mb-4">
                        {isAr ? 'حذف المستخدم' : 'Delete User'}
                    </h2>
                    
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        {isAr 
                            ? `هل أنت متأكد من حذف المستخدم ${confirmingUserDeletion?.name}؟ هذا الإجراء لا يمكن التراجع عنه.`
                            : `Are you sure you want to delete ${confirmingUserDeletion?.name}? This action cannot be undone.`
                        }
                    </p>

                    <div className="flex justify-end gap-3">
                        <SecondaryButton onClick={() => setConfirmingUserDeletion(null)}>
                            {isAr ? 'إلغاء' : 'Cancel'}
                        </SecondaryButton>
                        
                        <PrimaryButton className="bg-red-600 hover:bg-red-700" onClick={deleteUser}>
                            {isAr ? 'تأكيد الحذف' : 'Delete User'}
                        </PrimaryButton>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
