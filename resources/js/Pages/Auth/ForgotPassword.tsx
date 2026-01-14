import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';

    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title={isAr ? 'نسيت كلمة المرور' : 'Reset Access'} />

            <div className="mb-8 text-center">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                    {isAr ? 'استعادة الوصول' : 'Access Recovery'}
                </h2>
                <p className="text-slate-500 font-bold text-sm leading-relaxed">
                    {isAr 
                        ? 'أدخل بريدك الإلكتروني وسنرسل لك رابطاً لتعيين كلمة مرور جديدة.' 
                        : 'Forgot your credentials? Enter your enterprise mail and we will transmit a secure reset link.'}
                </p>
            </div>

            {status && (
                <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl text-sm font-bold border border-emerald-100 dark:border-emerald-800">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="email" value={isAr ? 'البريد الإلكتروني' : 'Registered Mail'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full border-slate-200 dark:border-slate-800 rounded-2xl p-4 font-bold bg-slate-50 dark:bg-slate-950 focus:ring-brand-500"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="john@company.com"
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="pt-2">
                    <button 
                        disabled={processing}
                        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-brand-600/30 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                        {processing ? (isAr ? 'جاري الإرسال...' : 'Transmitting...') : (isAr ? 'إرسال الرابط' : 'Send Recovery Link')}
                    </button>
                </div>

                <div className="text-center pt-4">
                    <Link href={route('login')} className="text-sm font-black text-brand-600 hover:text-brand-700 uppercase tracking-widest">
                        &larr; {isAr ? 'العودة لتسجيل الدخول' : 'Back to Gateway'}
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
