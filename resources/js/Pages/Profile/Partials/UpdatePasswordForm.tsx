import { useRef, FormEventHandler } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';

export default function UpdatePasswordForm({ className = '' }: { className?: string }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header className="mb-10">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    {isAr ? 'الأمان' : 'Access Tokens'}
                </h2>
                <p className="mt-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                    {isAr ? 'تحديث مفتاح الدخول الخاص بك للحفاظ على أمان حسابك.' : 'Update your security credentials to maintain encrypted ecosystem access.'}
                </p>
            </header>

            <form onSubmit={updatePassword} className="space-y-8">
                <div>
                    <InputLabel htmlFor="current_password" value={isAr ? 'كلمة المرور الحالية' : 'Current Authorization Key'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                    <TextInput
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        type="password"
                        className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-brand-500"
                        autoComplete="current-password"
                    />
                    <InputError message={errors.current_password} className="mt-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <InputLabel htmlFor="password" value={isAr ? 'كلمة المرور الجديدة' : 'New Security Token'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                        <TextInput
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            type="password"
                            className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-brand-500"
                            autoComplete="new-password"
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="password_confirmation" value={isAr ? 'تأكيد كلمة المرور' : 'Confirm Key'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                        <TextInput
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            type="password"
                            className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-brand-500"
                            autoComplete="new-password"
                        />
                        <InputError message={errors.password_confirmation} className="mt-2" />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button 
                        disabled={processing}
                        className="px-10 py-4 bg-brand-600 text-white font-black rounded-2xl shadow-xl shadow-brand-500/20 hover:scale-[1.02] active:scale-95 transition-all uppercase text-xs"
                    >
                        {isAr ? 'تحديث' : 'Rotate Key'}
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0 translate-x-4"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0 -translate-x-4"
                    >
                        <p className="text-emerald-500 font-black uppercase text-[10px] tracking-widest">
                            {isAr ? 'تم التحديث بنجاح.' : 'Key Rotation Successful.'}
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
