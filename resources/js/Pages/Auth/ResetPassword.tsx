import { useEffect, FormEventHandler } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function ResetPassword({ token, email }: { token: string, email: string }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.store'));
    };

    return (
        <GuestLayout>
            <Head title={isAr ? 'تعيين كلمة المرور' : 'Secure Reset'} />

            <div className="mb-8 text-center">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                    {isAr ? 'تعيين كلمة مرور جديدة' : 'Gateway Access Reset'}
                </h2>
                <p className="text-slate-500 font-bold text-sm">
                    {isAr ? 'يرجى إدخال كلمة المرور الجديدة وتأكيدها.' : 'Establish your new enterprise security credentials.'}
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="email" value={isAr ? 'البريد الإلكتروني' : 'Account Mail'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        readOnly
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <InputLabel htmlFor="password" value={isAr ? 'كلمة المرور الجديدة' : 'New Key'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                            autoComplete="new-password"
                            isFocused={true}
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="password_confirmation" value={isAr ? 'تأكيد كلمة المرور' : 'Confirm'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                        <TextInput
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                            autoComplete="new-password"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            required
                        />
                        <InputError message={errors.password_confirmation} className="mt-2" />
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        disabled={processing}
                        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-brand-600/30 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                        {processing ? (isAr ? 'جاري الحفظ...' : 'Synchronizing...') : (isAr ? 'تحديث كلمة المرور' : 'Deploy New Key')}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
