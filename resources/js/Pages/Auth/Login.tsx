import { useEffect, FormEventHandler } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Login({ status, canResetPassword }: { status?: string, canResetPassword: boolean }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    const fillDemo = () => {
        setData({
            email: '',
            password: '',
            remember: true
        });
    };

    return (
        <GuestLayout>
            <Head title={isAr ? 'تسجيل الدخول' : 'Sign In'} />

            <div className="mb-8 text-center">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                    {isAr ? 'مرحباً بك مجدداً' : 'Welcome Back'}
                </h2>
                <p className="text-slate-500 font-bold text-sm">
                    {isAr ? 'سجل دخولك للوصول إلى لوحة التحكم' : 'Please authenticate to access your workspace'}
                </p>
            </div>
            {status && (
                <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl text-sm font-bold border border-emerald-100 dark:border-emerald-800">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="email" value={isAr ? 'البريد الإلكتروني' : 'Enterprise Email'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="john@company.com"
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <InputLabel htmlFor="password" value={isAr ? 'كلمة المرور' : 'Security Password'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest" />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-[10px] font-black uppercase text-brand-600 hover:text-brand-700 transition-colors"
                            >
                                {isAr ? 'نسيت كلمة المرور؟' : 'Forgot?'}
                            </Link>
                        )}
                    </div>
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="••••••••"
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer group">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded-lg border-slate-200 text-brand-600 focus:ring-brand-500 h-5 w-5"
                        />
                        <span className="ms-3 text-sm font-bold text-slate-500 group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">
                            {isAr ? 'تذكرني' : 'Persistent Session'}
                        </span>
                    </label>
                </div>

                <div className="pt-2">
                    <button 
                        disabled={processing}
                        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-brand-600/30 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                        {processing ? (isAr ? 'جاري التحقق...' : 'Verifying...') : (isAr ? 'دخول' : 'Authenticate')}
                    </button>
                </div>
                
                <div className="text-center pt-4">
                    <p className="text-sm font-bold text-slate-400">
                        {isAr ? 'ليس لديك حساب؟' : "Don't have an account?"}{' '}
                        <Link href={route('register')} className="text-brand-600 hover:text-brand-700 font-black">
                            {isAr ? 'سجل الآن' : 'Initialize Account'}
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
