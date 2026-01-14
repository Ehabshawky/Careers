import { useState } from 'react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';

export type FieldType = 'text' | 'textarea' | 'number' | 'date' | 'select' | 'file';

export interface FormField {
    id: string;
    label: string;
    type: FieldType;
    required: boolean;
    options?: string[]; // For select inputs
}

interface FormBuilderProps {
    fields: FormField[];
    onChange: (fields: FormField[]) => void;
    isAr: boolean;
}

export default function FormBuilder({ fields, onChange, isAr }: FormBuilderProps) {
    // Safety check to prevent crashes if fields is not an array
    if (!Array.isArray(fields)) {
        return (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg">
                Error: Form fields data is invalid.
            </div>
        );
    }

    const addField = () => {
        const newField: FormField = {
            id: crypto.randomUUID(),
            label: '',
            type: 'text',
            required: false,
        };
        onChange([...fields, newField]);
    };

    const updateField = (id: string, updates: Partial<FormField>) => {
        onChange(fields.map(f => f.id === id ? { ...f, ...updates } : f));
    };

    const removeField = (id: string) => {
        onChange(fields.filter(f => f.id !== id));
    };

    const moveField = (index: number, direction: 'up' | 'down') => {
        const newFields = [...fields];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        
        if (targetIndex < 0 || targetIndex >= newFields.length) return;
        
        [newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]];
        onChange(newFields);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    {isAr ? 'بناء نموذج التقديم' : 'Form Fields Builder'}
                </h3>
                <button
                    type="button"
                    onClick={addField}
                    className="px-4 py-2 bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 font-bold rounded-xl text-sm hover:bg-brand-200 dark:hover:bg-brand-900/50 transition-colors flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    {isAr ? 'إضافة حقل جديد' : 'Add New Field'}
                </button>
            </div>

            {fields.length === 0 && (
                <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                    <p className="text-slate-500 font-medium">
                        {isAr ? 'لم يتم إضافة حقول مخصصة بعد' : 'No custom fields added yet'}
                    </p>
                </div>
            )}

            <div className="space-y-4">
                {fields.map((field, index) => (
                    <div key={field.id} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 relative group transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg hover:shadow-brand-500/5">
                        {/* Action Buttons */}
                        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {/* Move Up */}
                            <button
                                type="button"
                                onClick={() => moveField(index, 'up')}
                                disabled={index === 0}
                                className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title={isAr ? 'تحريك لأعلى' : 'Move Up'}
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                                </svg>
                            </button>
                            {/* Move Down */}
                            <button
                                type="button"
                                onClick={() => moveField(index, 'down')}
                                disabled={index === fields.length - 1}
                                className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title={isAr ? 'تحريك لأسفل' : 'Move Down'}
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {/* Delete */}
                            <button
                                type="button"
                                onClick={() => removeField(field.id)}
                                className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title={isAr ? 'حذف' : 'Delete'}
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                            <div className="md:col-span-1 flex items-center justify-center h-full pt-2">
                                <span className="w-8 h-8 flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-full text-slate-500 font-bold text-xs">
                                    {index + 1}
                                </span>
                            </div>
                            
                            <div className="md:col-span-6">
                                <InputLabel value={isAr ? 'عنوان الحقل' : 'Field Label'} className="mb-2 text-xs uppercase tracking-wider text-slate-400" />
                                <TextInput
                                    value={field.label}
                                    onChange={(e) => updateField(field.id, { label: e.target.value })}
                                    className="w-full text-sm font-bold"
                                    placeholder={isAr ? 'مثال: رابط المعرض' : 'e.g. Portfolio URL'}
                                />
                            </div>

                            <div className="md:col-span-3">
                                <InputLabel value={isAr ? 'نوع الحقل' : 'Input Type'} className="mb-2 text-xs uppercase tracking-wider text-slate-400" />
                                <select
                                    value={field.type}
                                    onChange={(e) => updateField(field.id, { type: e.target.value as FieldType })}
                                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold focus:ring-brand-500 focus:border-brand-500 py-3"
                                >
                                    <option value="text">Short Text</option>
                                    <option value="textarea">Long Text</option>
                                    <option value="number">Number</option>
                                    <option value="date">Date</option>
                                    <option value="select">Select Menu</option>
                                    <option value="file">File Upload</option>
                                </select>
                            </div>

                            <div className="md:col-span-2 pt-8">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={field.required}
                                        onChange={(e) => updateField(field.id, { required: e.target.checked })}
                                        className="w-5 h-5 rounded text-brand-600 focus:ring-brand-500 border-slate-300"
                                    />
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400">
                                        {isAr ? 'مطلوب؟' : 'Required?'}
                                    </span>
                                </label>
                            </div>
                        </div>

                        {field.type === 'select' && (
                            <div className="mt-4 pl-0 md:pl-12">
                                <InputLabel value={isAr ? 'الخيارات (افصل بينها بفاصلة)' : 'Options (comma separated)'} className="mb-2 text-xs uppercase tracking-wider text-slate-400" />
                                <TextInput
                                    value={field.options?.join(',') || ''}
                                    onChange={(e) => updateField(field.id, { options: e.target.value.split(',').map(s => s.trim()) })}
                                    className="w-full text-sm"
                                    placeholder="Option 1, Option 2, Option 3"
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
