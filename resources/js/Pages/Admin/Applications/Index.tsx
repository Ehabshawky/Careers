import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Pagination from '@/Components/Pagination';
import { FormField } from '@/Components/FormBuilder';

interface Application {
    id: number;
    status: 'pending'|'reviewed'|'interview_scheduled'|'shortlisted'|'accepted'|'rejected';
    created_at: string;
    cv_path: string;
    cover_letter?: string;
    interview_date?: string;
    meeting_link?: string;
    interview_type?: 'phone'|'video'|'onsite';
    interview_notes?: string;
    job: {
        id: number;
        title_en: string;
        title_ar: string;
        form_template?: {
            id: number;
            name: string;
            fields: FormField[];
        };
    };
    answers: Record<string, any> | null;
    applicant: {
        first_name: string;
        last_name: string;
        email: string;
        phone: string;
    };
}

interface IndexProps extends PageProps {
    applications: {
        data: Application[];
        links: any[];
        total: number;
    };
    locale: string;
}

export default function Index({ auth, applications, locale }: IndexProps) {
    const isAr = locale === 'ar';
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const [statusToSet, setStatusToSet] = useState<string>('');
    const [showModal, setShowModal] = useState(false);
    
    // Filter State
    const [statusFilter, setStatusFilter] = useState<string | null>(null);
    const [jobFilter, setJobFilter] = useState<number | null>(null);
    
    // Interview Form State
    const [interviewData, setInterviewData] = useState({
        interview_date: '',
        meeting_link: '',
        interview_type: 'video',
        interview_notes: '',
        evaluation_notes: '',
    });
    
    // Filtered applications
    const filteredApplications = applications.data.filter(app => {
        if (statusFilter && app.status !== statusFilter) return false;
        if (jobFilter && app.job.id !== jobFilter) return false;
        return true;
    });
    
    // Helper function to get field value from answers
    const getAnswerValue = (app: Application, fieldLabel: string): string | null => {
        if (!app.job.form_template?.fields || !app.answers) return null;
        
        const field = app.job.form_template.fields.find(f => 
            f.label.toLowerCase().includes(fieldLabel.toLowerCase())
        );
        
        return field ? app.answers[field.id] || null : null;
    };
    
    // Helper function to calculate age from date of birth
    const calculateAge = (dateOfBirth: string | null): number | null => {
        if (!dateOfBirth) return null;
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };
    
    // Get unique jobs for filter
    const uniqueJobs = Array.from(new Set(applications.data.map(a => a.job.id)))
        .map(id => applications.data.find(a => a.job.id === id)!.job);

    const openStatusModal = (app: Application, status: string) => {
        setSelectedApp(app);
        setStatusToSet(status);
        
        // Pre-fill interview data if updating an existing interview
        if (status === 'interview_scheduled' && app.status === 'interview_scheduled') {
            setInterviewData({
                interview_date: app.interview_date || '',
                meeting_link: app.meeting_link || '',
                interview_type: app.interview_type || 'video',
                interview_notes: app.interview_notes || '',
                evaluation_notes: '',
            });
        } else {
            // Reset for new interview
            setInterviewData({
                interview_date: '',
                meeting_link: '',
                interview_type: 'video',
                interview_notes: '',
                evaluation_notes: '',
            });
        }
        
        if (['interview_scheduled', 'accepted', 'rejected'].includes(status)) {
            setShowModal(true);
        } else {
            submitStatusChange(app.id, status);
        }
    };

    const submitStatusChange = (id: number, status: string, extraData = {}) => {
        router.patch(route('admin.applications.status', id), { 
            status, 
            ...extraData 
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setShowModal(false);
                setInterviewData({ interview_date: '', meeting_link: '', interview_type: 'video', interview_notes: '', evaluation_notes: '' });
            }
        });
    };

    const handleModalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedApp) {
            submitStatusChange(selectedApp.id, statusToSet, interviewData);
        }
    };

    // Bulk Selection State
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [showBulkInterviewModal, setShowBulkInterviewModal] = useState(false);

    const toggleSelection = (id: number) => {
        setSelectedIds(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredApplications.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredApplications.map(a => a.id));
        }
    };

    const bulkUpdateStatus = (status: string) => {
        if (selectedIds.length === 0) return;
        
        // Show modal for interview scheduling
        if (status === 'interview_scheduled') {
            setShowBulkInterviewModal(true);
            return;
        }
        
        // Show modal for accept/reject with evaluation notes
        if (status === 'accepted') {
            setShowBulkAcceptModal(true);
            return;
        }
        
        if (status === 'rejected') {
            setShowBulkRejectModal(true);
            return;
        }
        
        router.patch(route('admin.applications.bulk-status'), {
            ids: selectedIds,
            status: status,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedIds([]);
            }
        });
    };

    // Bulk modals state
    const [showBulkAcceptModal, setShowBulkAcceptModal] = useState(false);
    const [showBulkRejectModal, setShowBulkRejectModal] = useState(false);
    const [bulkEvaluationNotes, setBulkEvaluationNotes] = useState('');

    const handleBulkInterviewSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.patch(route('admin.applications.bulk-status'), {
            ids: selectedIds,
            status: 'interview_scheduled',
            ...interviewData,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedIds([]);
                setShowBulkInterviewModal(false);
                setInterviewData({ interview_date: '', meeting_link: '', interview_type: 'video', interview_notes: '', evaluation_notes: '' });
            }
        });
    };

    const handleBulkAcceptSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.patch(route('admin.applications.bulk-status'), {
            ids: selectedIds,
            status: 'accepted',
            evaluation_notes: bulkEvaluationNotes,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedIds([]);
                setShowBulkAcceptModal(false);
                setBulkEvaluationNotes('');
            }
        });
    };

    const handleBulkRejectSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.patch(route('admin.applications.bulk-status'), {
            ids: selectedIds,
            status: 'rejected',
            evaluation_notes: bulkEvaluationNotes,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedIds([]);
                setShowBulkRejectModal(false);
                setBulkEvaluationNotes('');
            }
        });
    };

    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [viewApp, setViewApp] = useState<Application | null>(null);

    const openViewModal = (app: Application) => {
        setViewApp(app);
        setViewModalOpen(true);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-xl text-slate-800 dark:text-white leading-tight">{isAr ? 'إدارة الطلبات' : 'Applications'}</h2>}
        >
            <Head title={isAr ? 'الطلبات' : 'Applications'} />

            <div className="flex flex-col gap-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isAr ? 'طلبات التوظيف' : 'Applications'}
                            </h1>
                            <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                {applications.total}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isAr ? 'إدارة ومتابعة طلبات المتقدمين' : 'Manage and track applicant pipeline'}
                        </p>
                    </div>
                    <select 
                        value={jobFilter || ''}
                        onChange={(e) => setJobFilter(e.target.value ? Number(e.target.value) : null)}
                        className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 min-w-[200px]"
                    >
                        <option value="">{isAr ? 'كل الوظائف' : 'All Jobs'}</option>
                        {uniqueJobs.map(job => (
                            <option key={job.id} value={job.id}>
                                {isAr ? job.title_ar : job.title_en}
                            </option>
                        ))}
                    </select>
                </div>

            {/* Quick Filter / Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'pending' ? null : 'pending')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'pending' 
                            ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-400 ring-2 ring-yellow-400' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'قيد الانتظار' : 'Pending'}</span>
                     </div>
                     <span className="text-2xl font-black text-slate-900 dark:text-white">{applications.data.filter(a => a.status === 'pending').length}</span>
                 </div>
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'reviewed' ? null : 'reviewed')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'reviewed' 
                            ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400 ring-2 ring-blue-400' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-blue-400"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'تمت المراجعة' : 'Reviewed'}</span>
                     </div>
                     <span className="text-2xl font-black text-slate-900 dark:text-white">{applications.data.filter(a => a.status === 'reviewed').length}</span>
                 </div>
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'interview_scheduled' ? null : 'interview_scheduled')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'interview_scheduled' 
                            ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-400 ring-2 ring-purple-400' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-purple-400"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'مقابلة' : 'Interview'}</span>
                     </div>
                     <span className="text-2xl font-black text-slate-900 dark:text-white">{applications.data.filter(a => a.status === 'interview_scheduled').length}</span>
                     <div className="flex gap-2 text-[10px] font-bold">
                         <span className="text-slate-400">📞 {applications.data.filter(a => a.status === 'interview_scheduled' && a.interview_type === 'phone').length}</span>
                         <span className="text-slate-400">💻 {applications.data.filter(a => a.status === 'interview_scheduled' && a.interview_type === 'video').length}</span>
                         <span className="text-slate-400">🏢 {applications.data.filter(a => a.status === 'interview_scheduled' && a.interview_type === 'onsite').length}</span>
                     </div>
                 </div>
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'shortlisted' ? null : 'shortlisted')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'shortlisted' 
                            ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-400 ring-2 ring-emerald-400' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'مقبول مبدئياً' : 'Shortlisted'}</span>
                     </div>
                     <span className="text-2xl font-black text-slate-900 dark:text-white">{applications.data.filter(a => a.status === 'shortlisted').length}</span>
                 </div>
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'accepted' ? null : 'accepted')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'accepted' 
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-500 ring-2 ring-green-500' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-green-500"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'مقبول' : 'Accepted'}</span>
                     </div>
                     <span className="text-2xl font-black text-green-600">{applications.data.filter(a => a.status === 'accepted').length}</span>
                 </div>
                 <div 
                    onClick={() => setStatusFilter(statusFilter === 'rejected' ? null : 'rejected')}
                    className={`px-6 py-3 rounded-2xl shadow-sm border flex flex-col gap-2 cursor-pointer transition-all hover:scale-105 ${
                        statusFilter === 'rejected' 
                            ? 'bg-red-50 dark:bg-red-900/20 border-red-500 ring-2 ring-red-500' 
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}>
                     <div className="flex items-center gap-2">
                         <span className="h-3 w-3 rounded-full bg-red-500"></span>
                         <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{isAr ? 'مرفوض' : 'Rejected'}</span>
                     </div>
                     <span className="text-2xl font-black text-red-600">{applications.data.filter(a => a.status === 'rejected').length}</span>
                 </div>
            </div>

            {/* Bulk Action Bar */}
            {filteredApplications.length > 0 && (
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedIds.length === filteredApplications.length && filteredApplications.length > 0}
                                onChange={toggleSelectAll}
                                className="h-5 w-5 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500"
                            />
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                {isAr ? 'تحديد الكل' : 'Select All'}
                            </span>
                        </label>
                        {selectedIds.length > 0 && (
                            <span className="px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-bold rounded-full">
                                {selectedIds.length} {isAr ? 'محدد' : 'selected'}
                            </span>
                        )}
                    </div>
                    
                    {selectedIds.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            <button onClick={() => bulkUpdateStatus('reviewed')} className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-lg transition-colors">
                                {isAr ? 'تمت المراجعة' : 'Mark Reviewed'}
                            </button>
                            <button onClick={() => bulkUpdateStatus('interview_scheduled')} className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/30 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-400 text-xs font-bold rounded-lg transition-colors">
                                {isAr ? 'مقابلة' : 'Schedule Interview'}
                            </button>
                            <button onClick={() => bulkUpdateStatus('shortlisted')} className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-lg transition-colors">
                                {isAr ? 'قبول مبدئي' : 'Shortlist'}
                            </button>
                            <button onClick={() => bulkUpdateStatus('accepted')} className="px-3 py-1.5 bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50 text-green-700 dark:text-green-400 text-xs font-bold rounded-lg transition-colors">
                                {isAr ? 'قبول' : 'Accept All'}
                            </button>
                            <button onClick={() => bulkUpdateStatus('rejected')} className="px-3 py-1.5 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 text-xs font-bold rounded-lg transition-colors">
                                {isAr ? 'رفض' : 'Reject All'}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Applications Cards */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
                <div className="p-6">
                    {filteredApplications.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {filteredApplications.map((app) => {
                                const statusColors: Record<string, string> = {
                                    pending: 'from-yellow-400 to-orange-400',
                                    reviewed: 'from-blue-400 to-cyan-400',
                                    interview_scheduled: 'from-purple-400 to-pink-400',
                                    shortlisted: 'from-emerald-400 to-teal-400',
                                    accepted: 'from-green-500 to-emerald-500',
                                    rejected: 'from-red-400 to-rose-400',
                                };
                                
                                const statusBgColors: Record<string, string> = {
                                    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400',
                                    reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
                                    interview_scheduled: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
                                    shortlisted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
                                    accepted: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
                                    rejected: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
                                };
                                
                                return (
                                    <div 
                                        key={app.id}
                                        className={`group bg-slate-50 dark:bg-slate-800/50 rounded-xl border overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all ${
                                            selectedIds.includes(app.id) 
                                                ? 'border-brand-500 ring-2 ring-brand-500/30' 
                                                : 'border-slate-100 dark:border-slate-700'
                                        }`}
                                    >
                                        {/* Gradient Top Bar */}
                                        <div className={`h-1 bg-gradient-to-r ${statusColors[app.status]}`}></div>
                                        
                                        <div className="p-5">
                                            {/* Header: Checkbox + Avatar + Name + Status */}
                                            <div className="flex items-start gap-3 mb-4">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedIds.includes(app.id)}
                                                    onChange={() => toggleSelection(app.id)}
                                                    className="h-5 w-5 mt-1 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500 cursor-pointer"
                                                />
                                                <div className="h-12 w-12 bg-gradient-to-br from-brand-500 to-purple-500 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-brand-500/20 flex-shrink-0">
                                                    {app.applicant.first_name.charAt(0)}{app.applicant.last_name.charAt(0)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-bold text-slate-900 dark:text-white truncate">
                                                        {getAnswerValue(app, 'first') || app.applicant.first_name} {getAnswerValue(app, 'second')} {getAnswerValue(app, 'family') || getAnswerValue(app, 'last') || app.applicant.last_name}
                                                    </h3>
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase mt-1 ${statusBgColors[app.status]}`}>
                                                        {app.status.replace('_', ' ')}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            {/* Job Info */}
                                            <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-900 rounded-lg mb-3">
                                                <svg className="h-4 w-4 text-brand-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">
                                                    {isAr ? app.job.title_ar : app.job.title_en}
                                                </p>
                                            </div>
                                            
                                            {/* Contact Info */}
                                            <div className="space-y-2 mb-4">
                                                <a href={`mailto:${app.applicant.email}`} className="flex items-center gap-2 text-xs text-slate-500 hover:text-brand-600 transition-colors">
                                                    <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                                    </svg>
                                                    <span className="truncate">{app.applicant.email}</span>
                                                </a>
                                                {app.applicant.phone && (
                                                    <a href={`tel:${app.applicant.phone}`} className="flex items-center gap-2 text-xs text-slate-500 hover:text-brand-600 transition-colors" dir="ltr">
                                                        <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                                        </svg>
                                                        {app.applicant.phone}
                                                    </a>
                                                )}
                                                {(() => {
                                                    const dob = getAnswerValue(app, 'birth');
                                                    const age = calculateAge(dob);
                                                    return age ? (
                                                        <div className="flex items-center gap-2 text-xs text-purple-600 dark:text-purple-400 font-semibold">
                                                            <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                                            </svg>
                                                            {age} {isAr ? 'سنة' : 'years old'}
                                                        </div>
                                                    ) : null;
                                                })()}
                                                {(() => {
                                                    const area = getAnswerValue(app, 'residence') || getAnswerValue(app, 'area');
                                                    return area ? (
                                                        <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                                                            <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                                            </svg>
                                                            {area}
                                                        </div>
                                                    ) : null;
                                                })()}
                                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                                    <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                                    </svg>
                                                    {new Date(app.created_at).toLocaleDateString()}
                                                </div>
                                            </div>
                                            
                                            {/* Interview Info (if scheduled) */}
                                            {app.status === 'interview_scheduled' && app.interview_date && (
                                                <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg mb-4 border border-purple-200 dark:border-purple-800">
                                                    <p className="text-xs font-bold text-purple-600 dark:text-purple-400">
                                                        📅 {new Date(app.interview_date).toLocaleString()}
                                                    </p>
                                                    <p className="text-[10px] text-purple-500 uppercase font-semibold mt-1">
                                                        {app.interview_type === 'phone' ? '📞 Phone' : app.interview_type === 'video' ? '💻 Video' : '🏢 On-site'}
                                                    </p>
                                                </div>
                                            )}
                                            
                                            {/* Actions */}
                                            <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                                                <a 
                                                    href={`/admin/applications/cv/${app.cv_path}`} 
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg text-xs font-semibold transition-colors"
                                                >
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                    CV
                                                </a>
                                                <button
                                                    onClick={() => openViewModal(app)}
                                                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg text-xs font-semibold transition-colors"
                                                >
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                    {isAr ? 'عرض' : 'View'}
                                                </button>
                                                <select 
                                                    value={app.status}
                                                    onChange={(e) => openStatusModal(app, e.target.value)}
                                                    className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-700 border-0 rounded-lg text-xs font-semibold text-slate-600 dark:text-white cursor-pointer focus:ring-2 focus:ring-brand-500"
                                                >
                                                    <option value="pending">{isAr ? 'قيد الانتظار' : 'Pending'}</option>
                                                    <option value="reviewed">{isAr ? 'تمت المراجعة' : 'Reviewed'}</option>
                                                    <option value="interview_scheduled">{isAr ? 'مقابلة' : 'Interview'}</option>
                                                    <option value="shortlisted">{isAr ? 'مقبول مبدئياً' : 'Shortlist'}</option>
                                                    <option value="accepted">{isAr ? 'قبول' : 'Accept'}</option>
                                                    <option value="rejected">{isAr ? 'رفض' : 'Reject'}</option>
                                                </select>
                                                {app.status === 'interview_scheduled' && (
                                                    <button
                                                        onClick={() => openStatusModal(app, 'interview_scheduled')}
                                                        className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 hover:bg-purple-200 rounded-lg transition-colors"
                                                        title="Update Interview"
                                                    >
                                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-900/30 dark:to-purple-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <p className="text-slate-900 dark:text-white font-bold text-xl mb-2">{isAr ? 'لا يوجد متقدمين' : 'No candidates yet'}</p>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">{isAr ? 'ستظهر طلبات التوظيف هنا' : 'Applications will appear here'}</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                    <Pagination links={applications.links} />
                </div>
            </div>

            {/* Status Change Modal */}
            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <div className="p-6">
                    {/* Premium Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className={`p-2 bg-gradient-to-br rounded-xl shadow-lg ${
                            statusToSet === 'interview_scheduled' ? 'from-purple-500 to-pink-500 shadow-purple-500/20' :
                            statusToSet === 'accepted' ? 'from-green-500 to-emerald-500 shadow-green-500/20' :
                            statusToSet === 'rejected' ? 'from-red-500 to-rose-500 shadow-red-500/20' :
                            'from-brand-500 to-blue-500 shadow-brand-500/20'
                        }`}>
                            {statusToSet === 'interview_scheduled' ? (
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            ) : statusToSet === 'accepted' ? (
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            ) : statusToSet === 'rejected' ? (
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            )}
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                {statusToSet === 'interview_scheduled' ? (
                                    selectedApp?.status === 'interview_scheduled' 
                                        ? (isAr ? 'تحديث المقابلة' : 'Update Interview')
                                        : (isAr ? 'جدولة مقابلة' : 'Schedule Interview')
                                ) : 
                                 statusToSet === 'accepted' ? (isAr ? 'قبول المتقدم' : 'Accept Candidate') : 
                                 statusToSet === 'rejected' ? (isAr ? 'رفض المتقدم' : 'Reject Candidate') : 
                                 (isAr ? 'تحديث الحالة' : 'Update Status')}
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {selectedApp ? `#${selectedApp.id} - ${isAr ? selectedApp.job.title_ar : selectedApp.job.title_en}` : ''}
                            </p>
                        </div>
                    </div>

                    {selectedApp && (
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700 mb-6 flex items-start gap-4">
                            <div className="h-10 w-10 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 text-sm">
                                {selectedApp.applicant.first_name.charAt(0)}{selectedApp.applicant.last_name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-slate-900 dark:text-white text-sm">
                                    {selectedApp.applicant.first_name} {selectedApp.applicant.last_name}
                                </p>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                                    <a href={`mailto:${selectedApp.applicant.email}`} className="text-xs text-slate-500 hover:text-brand-500 flex items-center gap-1">
                                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                        {selectedApp.applicant.email}
                                    </a>
                                    {selectedApp.applicant.phone && (
                                        <a href={`tel:${selectedApp.applicant.phone}`} className="text-xs text-slate-500 hover:text-brand-500 flex items-center gap-1" dir="ltr">
                                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                                            {selectedApp.applicant.phone}
                                        </a>
                                    )}
                                    <a href={`/storage/${selectedApp.cv_path}`} target="_blank" className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 font-bold">
                                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
                                        {isAr ? 'عرض السيرة الذاتية' : 'View CV'}
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleModalSubmit} className="mt-6 space-y-6">
                        {statusToSet === 'interview_scheduled' && selectedApp?.status === 'interview_scheduled' && (
                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4">
                                <p className="text-xs text-blue-700 dark:text-blue-300">
                                    💡 <strong>Tip:</strong> You can update the interview details below (e.g., change from Phone to Onsite interview after initial screening).
                                </p>
                            </div>
                        )}
                        {statusToSet === 'interview_scheduled' && (
                            <>
                                <div>
                                    <InputLabel htmlFor="interview_date" value="Date & Time" />
                                    <TextInput 
                                        id="interview_date" 
                                        type="datetime-local" 
                                        className="mt-1 block w-full" 
                                        value={interviewData.interview_date}
                                        onChange={(e) => setInterviewData({...interviewData, interview_date: e.target.value})}
                                        required
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="interview_type" value="Type" />
                                    <select 
                                        className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        value={interviewData.interview_type}
                                        onChange={(e) => setInterviewData({...interviewData, interview_type: e.target.value})}
                                    >
                                        <option value="video">Video Call</option>
                                        <option value="phone">Phone Call</option>
                                        <option value="onsite">On-site</option>
                                    </select>
                                </div>
                                <div>
                                    <InputLabel 
                                        htmlFor="meeting_link" 
                                        value={
                                            interviewData.interview_type === 'phone' 
                                                ? 'Phone Number' 
                                                : interviewData.interview_type === 'video'
                                                ? 'Meeting Link (Zoom, Teams, etc.)'
                                                : 'Location / Address'
                                        } 
                                    />
                                    <TextInput 
                                        id="meeting_link" 
                                        type={
                                            interviewData.interview_type === 'phone' 
                                                ? 'tel' 
                                                : interviewData.interview_type === 'video'
                                                ? 'url'
                                                : 'text'
                                        }
                                        className="mt-1 block w-full" 
                                        placeholder={
                                            interviewData.interview_type === 'phone' 
                                                ? 'e.g., +20 123 456 7890' 
                                                : interviewData.interview_type === 'video'
                                                ? 'e.g., https://zoom.us/j/123456789'
                                                : 'e.g., Office Building, Floor 3'
                                        }
                                        value={interviewData.meeting_link}
                                        onChange={(e) => setInterviewData({...interviewData, meeting_link: e.target.value})}
                                        required
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="interview_notes" value="Notes for Candidate" />
                                    <textarea 
                                        className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        rows={3}
                                        value={interviewData.interview_notes}
                                        onChange={(e) => setInterviewData({...interviewData, interview_notes: e.target.value})}
                                    />
                                </div>
                            </>
                        )}

                        {['accepted', 'rejected'].includes(statusToSet) && (
                            <div>
                                <InputLabel htmlFor="evaluation_notes" value="Evaluation Notes (Internal)" />
                                <textarea 
                                    className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                    rows={4}
                                    value={interviewData.evaluation_notes}
                                    onChange={(e) => setInterviewData({...interviewData, evaluation_notes: e.target.value})}
                                />
                            </div>
                        )}

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setShowModal(false)}>Cancel</SecondaryButton>
                            <PrimaryButton className="ml-3">
                                {statusToSet === 'interview_scheduled' ? (
                                    selectedApp?.status === 'interview_scheduled'
                                        ? (isAr ? 'تحديث المقابلة' : 'Update Interview')
                                        : (isAr ? 'إرسال الدعوة' : 'Send Invitation')
                                ) : (isAr ? 'تأكيد القرار' : 'Confirm Decision')}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Bulk Interview Modal */}
            <Modal show={showBulkInterviewModal} onClose={() => setShowBulkInterviewModal(false)}>
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                {isAr ? 'جدولة مقابلات جماعية' : 'Schedule Bulk Interviews'}
                            </h2>
                            <p className="text-sm text-slate-500">
                                {selectedIds.length} {isAr ? 'متقدم محدد' : 'candidates selected'}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleBulkInterviewSubmit} className="space-y-4">
                        <div>
                            <InputLabel htmlFor="bulk_interview_date" value={isAr ? 'التاريخ والوقت' : 'Date & Time'} />
                            <TextInput 
                                id="bulk_interview_date" 
                                type="datetime-local" 
                                className="mt-1 block w-full" 
                                value={interviewData.interview_date}
                                onChange={(e) => setInterviewData({...interviewData, interview_date: e.target.value})}
                                required
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="bulk_interview_type" value={isAr ? 'نوع المقابلة' : 'Interview Type'} />
                            <select 
                                className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                value={interviewData.interview_type}
                                onChange={(e) => setInterviewData({...interviewData, interview_type: e.target.value})}
                            >
                                <option value="video">{isAr ? 'مكالمة فيديو' : 'Video Call'}</option>
                                <option value="phone">{isAr ? 'مكالمة هاتفية' : 'Phone Call'}</option>
                                <option value="onsite">{isAr ? 'حضوري' : 'On-site'}</option>
                            </select>
                        </div>
                        <div>
                            <InputLabel 
                                htmlFor="bulk_meeting_link" 
                                value={
                                    interviewData.interview_type === 'phone' 
                                        ? (isAr ? 'رقم الهاتف' : 'Phone Number')
                                        : interviewData.interview_type === 'video'
                                        ? (isAr ? 'رابط الاجتماع' : 'Meeting Link')
                                        : (isAr ? 'الموقع / العنوان' : 'Location / Address')
                                } 
                            />
                            <TextInput 
                                id="bulk_meeting_link" 
                                type="text"
                                className="mt-1 block w-full" 
                                placeholder={
                                    interviewData.interview_type === 'phone' 
                                        ? '+20 123 456 7890' 
                                        : interviewData.interview_type === 'video'
                                        ? 'https://zoom.us/j/...'
                                        : 'Office Building, Floor 3'
                                }
                                value={interviewData.meeting_link}
                                onChange={(e) => setInterviewData({...interviewData, meeting_link: e.target.value})}
                                required
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="bulk_interview_notes" value={isAr ? 'ملاحظات للمتقدمين' : 'Notes for Candidates'} />
                            <textarea 
                                className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                rows={3}
                                value={interviewData.interview_notes}
                                onChange={(e) => setInterviewData({...interviewData, interview_notes: e.target.value})}
                                placeholder={isAr ? 'أي تعليمات إضافية...' : 'Any additional instructions...'}
                            />
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setShowBulkInterviewModal(false)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                            >
                                {isAr ? 'إرسال الدعوات' : `Send ${selectedIds.length} Invitations`}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Bulk Accept Modal */}
            <Modal show={showBulkAcceptModal} onClose={() => setShowBulkAcceptModal(false)}>
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                {isAr ? 'قبول المتقدمين' : 'Accept Candidates'}
                            </h2>
                            <p className="text-sm text-slate-500">
                                {selectedIds.length} {isAr ? 'متقدم سيتم قبولهم' : 'candidates will be accepted'}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleBulkAcceptSubmit} className="space-y-4">
                        <div>
                            <InputLabel htmlFor="bulk_accept_notes" value={isAr ? 'ملاحظات التقييم (داخلية)' : 'Evaluation Notes (Internal)'} />
                            <textarea 
                                id="bulk_accept_notes"
                                className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-green-500 dark:focus:border-green-600 focus:ring-green-500 dark:focus:ring-green-600 rounded-md shadow-sm"
                                rows={4}
                                value={bulkEvaluationNotes}
                                onChange={(e) => setBulkEvaluationNotes(e.target.value)}
                                placeholder={isAr ? 'سبب القبول أو ملاحظات...' : 'Reason for accepting or notes...'}
                            />
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setShowBulkAcceptModal(false)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all"
                            >
                                {isAr ? 'تأكيد القبول' : `Accept ${selectedIds.length} Candidates`}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Bulk Reject Modal */}
            <Modal show={showBulkRejectModal} onClose={() => setShowBulkRejectModal(false)}>
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-red-500 to-rose-500 rounded-xl">
                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                {isAr ? 'رفض المتقدمين' : 'Reject Candidates'}
                            </h2>
                            <p className="text-sm text-slate-500">
                                {selectedIds.length} {isAr ? 'متقدم سيتم رفضهم' : 'candidates will be rejected'}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleBulkRejectSubmit} className="space-y-4">
                        <div>
                            <InputLabel htmlFor="bulk_reject_notes" value={isAr ? 'ملاحظات التقييم (داخلية)' : 'Evaluation Notes (Internal)'} />
                            <textarea 
                                id="bulk_reject_notes"
                                className="mt-1 block w-full border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 focus:border-red-500 dark:focus:border-red-600 focus:ring-red-500 dark:focus:ring-red-600 rounded-md shadow-sm"
                                rows={4}
                                value={bulkEvaluationNotes}
                                onChange={(e) => setBulkEvaluationNotes(e.target.value)}
                                placeholder={isAr ? 'سبب الرفض أو ملاحظات...' : 'Reason for rejection or notes...'}
                            />
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <SecondaryButton onClick={() => setShowBulkRejectModal(false)}>
                                {isAr ? 'إلغاء' : 'Cancel'}
                            </SecondaryButton>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-500 text-white font-bold rounded-lg hover:from-red-600 hover:to-rose-600 transition-all"
                            >
                                {isAr ? 'تأكيد الرفض' : `Reject ${selectedIds.length} Candidates`}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* View Details Modal */}
            <Modal show={viewModalOpen} onClose={() => setViewModalOpen(false)}>
                {viewApp && (
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 bg-gradient-to-br from-brand-500 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-brand-500/20">
                                    {viewApp.applicant.first_name.charAt(0)}{viewApp.applicant.last_name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-slate-900 dark:text-white">
                                        {viewApp.applicant.first_name} {viewApp.applicant.last_name}
                                    </h2>
                                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                        {isAr ? viewApp.job.title_ar : viewApp.job.title_en}
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setViewModalOpen(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>

                        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                            {/* Contact Info */}
                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700">
                                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <svg className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                    {isAr ? 'معلومات الاتصال' : 'Contact Information'}
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">{isAr ? 'البريد الإلكتروني' : 'Email'}</p>
                                        <p className="font-semibold text-slate-900 dark:text-white">{viewApp.applicant.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">{isAr ? 'رقم الهاتف' : 'Phone'}</p>
                                        <p className="font-semibold text-slate-900 dark:text-white" dir="ltr">{viewApp.applicant.phone || '-'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Dynamic Answers from Template */}
                            {viewApp.job.form_template && viewApp.job.form_template.fields && viewApp.job.form_template.fields.length > 0 && (
                                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700">
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <svg className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                        {isAr ? 'إجابات النموذج' : 'Application Answers'}
                                    </h3>
                                    <div className="space-y-4">
                                        {viewApp.job.form_template.fields.map((field) => {
                                            const answer = viewApp.answers ? viewApp.answers[field.id] : null;
                                            return (
                                                <div key={field.id} className="pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
                                                    <p className="text-xs text-slate-500 uppercase font-bold mb-1.5">{field.label}</p>
                                                    <div className="font-semibold text-slate-900 dark:text-white whitespace-pre-wrap">
                                                        {field.type === 'file' ? (
                                                            answer ? <span className="text-brand-600">📎 {answer}</span> : <span className="text-slate-400 italic">No file uploaded</span>
                                                        ) : (
                                                            answer || <span className="text-slate-400 italic">No answer provided</span>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* CV & Cover Letter */}
                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700">
                                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <svg className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                    {isAr ? 'المرفقات' : 'Attachments'}
                                </h3>
                                <div className="flex gap-3">
                                    <a 
                                        href={`/storage/${viewApp.cv_path}`} 
                                        target="_blank"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-brand-600 hover:text-brand-700 hover:border-brand-300 transition-all shadow-sm"
                                    >
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                        {isAr ? 'عرض السيرة الذاتية' : 'View CV'}
                                    </a>
                                </div>
                                {viewApp.cover_letter && (
                                    <div className="mt-4">
                                        <p className="text-xs text-slate-400 uppercase font-bold mb-2">{isAr ? 'رسالة التغطية' : 'Cover Letter'}</p>
                                        <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                                            {viewApp.cover_letter}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                             <SecondaryButton onClick={() => setViewModalOpen(false)}>
                                {isAr ? 'إغلاق' : 'Close'}
                            </SecondaryButton>
                            <PrimaryButton onClick={() => {
                                setViewModalOpen(false);
                                openStatusModal(viewApp, viewApp.status);
                            }}>
                                {isAr ? 'تحديث الحالة' : 'Update Status'}
                            </PrimaryButton>
                        </div>
                    </div>
                )}
            </Modal>
            </div>
        </AuthenticatedLayout>
    );
}
