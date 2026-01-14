import { Link } from '@inertiajs/react';

export default function Pagination({ links }: { links: any[] }) {
    if (links.length <= 3) return null;

    return (
        <div className="flex justify-center gap-2">
            {links.map((link, index) => (
                <Link
                    key={index}
                    href={link.url || '#'}
                    className={`h-10 min-w-[2.5rem] px-3 flex items-center justify-center rounded-xl text-xs font-black transition-all ${
                        link.active 
                            ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20' 
                            : 'bg-white dark:bg-slate-900 text-slate-500 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    } ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
