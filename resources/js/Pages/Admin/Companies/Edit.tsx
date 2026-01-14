import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { FormEventHandler, useState } from 'react';

export default function Edit({ auth, company }: any) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: company.name,
        logo: null as File | null,
    });

    const [logoPreview, setLogoPreview] = useState<string | null>(company.logo ? `/storage/${company.logo}` : null);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('admin.companies.update', company.id));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('logo', file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Edit Company</h2>}
        >
            <Head title="Edit Company" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-slate-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <form onSubmit={submit} className="space-y-6">
                                
                                {/* Company Name */}
                                <div>
                                    <InputLabel htmlFor="name" value="Company Name" />
                                    <TextInput
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        isFocused
                                    />
                                    <InputError className="mt-2" message={errors.name} />
                                </div>

                                {/* Company Logo */}
                                <div>
                                    <InputLabel htmlFor="logo" value="Company Logo" />
                                    
                                    <div className="mt-2 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-6 hover:border-brand-500 transition-colors cursor-pointer relative"
                                         onClick={() => document.getElementById('logo')?.click()}
                                    >
                                        <input
                                            id="logo"
                                            type="file"
                                            className="hidden"
                                            onChange={handleFileChange}
                                            accept="image/*"
                                        />
                                        
                                        {logoPreview ? (
                                            <div className="relative w-32 h-32">
                                                <img 
                                                    src={logoPreview} 
                                                    alt="Preview" 
                                                    className="w-full h-full object-contain rounded-lg"
                                                />
                                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                                                    Change
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-center">
                                                <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <span className="mt-2 block text-sm font-semibold text-slate-500">
                                                    Upload logo
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <InputError className="mt-2" message={errors.logo} />
                                </div>

                                <div className="flex items-center justify-end gap-4">
                                    <Link
                                        href={route('admin.companies.index')}
                                        className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900"
                                    >
                                        Cancel
                                    </Link>
                                    <PrimaryButton disabled={processing}>
                                        Update Company
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
