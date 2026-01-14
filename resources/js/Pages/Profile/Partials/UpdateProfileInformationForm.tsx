import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import { FormEventHandler } from 'react';
import { PageProps } from '@/types';

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }: { mustVerifyEmail: boolean, status?: string, className?: string }) {
    const { auth, locale } = usePage<PageProps & { locale: string }>().props;
    const user = auth.user;
    const isAr = locale === 'ar';

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header className="mb-10">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {isAr ? 'المعلومات الشخصية' : 'Identity Metadata'}
                </h2>
                <p className="mt-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                    {isAr ? 'قم بتحديث معلوماتك الشخصية وعنوان بريدك الإلكتروني.' : 'Update your professional name and enterprise communication mail.'}
                </p>
            </header>

            <form onSubmit={submit} className="space-y-8">
                <div>
                    <InputLabel htmlFor="name" value={isAr ? 'الاسم' : 'Full Name'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                    <TextInput
                        id="name"
                        className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-brand-500"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />
                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <InputLabel htmlFor="email" value={isAr ? 'البريد الإلكتروني' : 'Communication Email'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                    <TextInput
                        id="email"
                        type="email"
                        className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-brand-500"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl border border-yellow-100 dark:border-yellow-900/30">
                        <p className="text-sm font-bold text-yellow-700 dark:text-yellow-400">
                            {isAr ? 'بريدك الإلكتروني غير مفعل.' : 'Your communication email remains unverified.'}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="ms-2 underline text-yellow-600 dark:text-yellow-500 hover:text-yellow-800 transition-colors"
                            >
                                {isAr ? 'اضغط هنا لإعادة إرسال رابط التفعيل.' : 'Re-transmit verification protocol.'}
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 font-black text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                                {isAr ? 'تم إرسال رابط تفعيل جديد.' : 'Transmission Successful: Check your inbox.'}
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-6">
                    <button 
                        disabled={processing}
                        className="px-10 py-4 bg-brand-600 text-white font-black rounded-2xl shadow-xl shadow-brand-500/20 hover:scale-[1.02] active:scale-95 transition-all uppercase text-xs"
                    >
                        {isAr ? 'حفظ' : 'Deploy Changes'}
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0 translate-x-4"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0 -translate-x-4"
                    >
                        <p className="text-emerald-500 font-black uppercase text-[10px] tracking-widest">
                            {isAr ? 'تم الحفظ بنجاح.' : 'Data Sync Successful.'}
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
