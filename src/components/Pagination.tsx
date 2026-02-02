"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
    page: number;
    totalPages: number;
}

const MAX_VISIBLE_PAGES = 5;

export default function Pagination({ page, totalPages }: PaginationProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const updatePage = (newPage: number) => {
        if (newPage === page) return;

        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());

        router.replace(`/?${params.toString()}`);
    };

    const handlePrev = () => updatePage(Math.max(1, page - 1));
    const handleNext = () => updatePage(Math.min(totalPages, page + 1));

    const getPageNumbers = () => {
        let start = Math.max(1, page - Math.floor(MAX_VISIBLE_PAGES / 2));
        const end = Math.min(totalPages, start + MAX_VISIBLE_PAGES - 1);
        start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);

        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    };

    const pages = getPageNumbers();

    return (
        <div className="flex justify-center items-center mt-10 gap-2 flex-wrap">
            <button
                onClick={handlePrev}
                disabled={page === 1}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-200 backdrop-blur shadow-lg transition hover:bg-white/10 hover:border-white/20 disabled:opacity-40 disabled:hover:bg-white/5"
            >
                Prev
            </button>

            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => updatePage(p)}
                    className={`px-4 py-2 rounded-full border backdrop-blur shadow-lg transition ${
                        p === page
                            ? "border-white/30 bg-white/15 text-white"
                            : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:border-white/20"
                    }`}
                >
                    {p}
                </button>
            ))}

            <button
                onClick={handleNext}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-200 backdrop-blur shadow-lg transition hover:bg-white/10 hover:border-white/20 disabled:opacity-40 disabled:hover:bg-white/5"
            >
                Next
            </button>
        </div>
    );
}
