import { useRef, useState, FormEventHandler } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import { useForm, usePage } from '@inertiajs/react';

export default function DeleteUserForm({ className = '' }: { className?: string }) {
    const { locale } = usePage().props as any;
    const isAr = locale === 'ar';
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef<HTMLInputElement>(null);

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser: FormEventHandler = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        reset();
    };

    return (
        <section className={className}>
            <button 
                onClick={confirmUserDeletion}
                className="px-10 py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-500/20 hover:scale-[1.02] active:scale-95 transition-all uppercase text-xs"
            >
                {isAr ? 'حذف الحساب نهائياً' : 'Terminate Identity'}
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-10 bg-white dark:bg-slate-900 rounded-[3rem]">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">
                        {isAr ? 'هل أنت متأكد من حذف الحساب؟' : 'Final Destruction Confirmation'}
                    </h2>

                    <p className="text-slate-400 font-bold text-sm leading-relaxed mb-8">
                        {isAr 
                            ? 'بمجرد حذف حسابك، سيتم مسح جميع بياناتك بشكل دائم. يرجى إدخال كلمة المرور لتأكيد رغبتك في حذف الحساب نهائياً.' 
                            : 'This protocol will permanently eradicate all enterprise records associated with your identity. Enter your key to continue.'}
                    </p>

                    <div className="mb-8">
                        <InputLabel htmlFor="password" value={isAr ? 'كلمة المرور' : 'Authorization Key'} className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-3" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="block w-full border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 font-black focus:ring-red-500"
                            isFocused
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="flex items-center justify-end gap-4">
                        <button 
                            type="button"
                            onClick={closeModal}
                            className="px-8 py-4 text-slate-400 font-black uppercase text-xs hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                            {isAr ? 'إلغاء' : 'Abort'}
                        </button>

                        <button 
                            type="submit"
                            disabled={processing}
                            className="px-8 py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-500/20 hover:scale-[1.05] active:scale-95 transition-all uppercase text-xs disabled:opacity-50"
                        >
                            {isAr ? 'تأكيد الحذف' : 'Destroy Now'}
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
