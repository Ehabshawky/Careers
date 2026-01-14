import { useEffect, FormEventHandler } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Register() {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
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
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title={isAr ? 'إنشاء حساب' : 'Initialize Account'} />

            <div className="mb-8 text-center">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                    {isAr ? 'انضم إلينا' : 'Join the Ecosystem'}
                </h2>
                <p className="text-slate-500 font-bold text-sm">
                    {isAr ? 'أنشئ حسابك للبدء في استخدام المنصة' : 'Establish your enterprise credentials'}
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="name" value={isAr ? 'الاسم بالكامل' : 'Full Name'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        placeholder="e.g. John Doe"
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="email" value={isAr ? 'البريد الإلكتروني' : 'Enterprise Email'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        placeholder="john@company.com"
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <InputLabel htmlFor="password" value={isAr ? 'كلمة المرور' : 'Password'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                            autoComplete="new-password"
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
                        {processing ? (isAr ? 'جاري الإنشاء...' : 'Initializing...') : (isAr ? 'إنشاء الحساب' : 'Create Account')}
                    </button>
                </div>

                <div className="text-center pt-4">
                    <p className="text-sm font-bold text-slate-400">
                        {isAr ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
                        <Link href={route('login')} className="text-brand-600 hover:text-brand-700 font-black">
                            {isAr ? 'دخول' : 'Sign In'}
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
