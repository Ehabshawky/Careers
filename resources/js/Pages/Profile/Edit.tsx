import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';

export default function Edit({ auth, mustVerifyEmail, status }: PageProps<{ mustVerifyEmail: boolean, status?: string }>) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-900 dark:text-white uppercase tracking-tight">{isAr ? 'الملف الشخصي' : 'Account Intelligence'}</h2>}
        >
            <Head title={isAr ? 'الملف الشخصي' : 'Profile Settings'} />

            <div className="max-w-5xl mx-auto space-y-10">
                {/* Header Section */}
                <div className="bg-brand-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-brand-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black mb-2">{isAr ? 'إعدادات الحساب' : 'Security & Identity'}</h3>
                        <p className="text-brand-100 font-bold opacity-80">{isAr ? 'إدارة معلوماتك الشخصية ومعايير الأمان.' : 'Manage your professional identity and secure access tokens.'}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10">
                    {/* Information Form */}
                    <div className="bg-white dark:bg-slate-900 shadow-premium p-8 lg:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="w-full"
                        />
                    </div>

                    {/* Password Form */}
                    <div className="bg-white dark:bg-slate-900 shadow-premium p-8 lg:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                        <UpdatePasswordForm className="w-full" />
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-red-50 dark:bg-red-900/10 shadow-premium p-8 lg:p-12 rounded-[2.5rem] border border-red-100 dark:border-red-900/30">
                        <div className="mb-8">
                             <h4 className="text-xl font-black text-red-600 mb-2 uppercase tracking-tight">{isAr ? 'منطقة الخطر' : 'Terminal Action'}</h4>
                             <p className="text-red-400 font-bold text-sm tracking-wide">{isAr ? 'بمجرد حذف حسابك، سيتم مسح جميع بياناتك بشكل دائم.' : 'Permanent deletion of all identity records and access privilege.'}</p>
                        </div>
                        <DeleteUserForm className="w-full" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
