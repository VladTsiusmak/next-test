'use client';

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect } from "react";
import { IGenre } from "@/models/IGenre";
import { UserInfo } from "@/components/user-info/UserInfo";

interface ISearchForm {
    query: string;
    genre: string;
}

export default function Header({ genres }: { genres: IGenre[] }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const { register, watch, reset } = useForm<ISearchForm>({
        defaultValues: {
            query: searchParams.get("query") || "",
            genre: searchParams.get("genre") || "",
        },
    });

    const watchedQuery = watch("query");
    const watchedGenre = watch("genre");

    useEffect(() => {
        reset({
            query: searchParams.get("query") || "",
            genre: searchParams.get("genre") || "",
        });
    }, [searchParams, reset]);

    useEffect(() => {
        if (pathname !== "/") return;

        const currentQuery = searchParams.get("query") || "";
        const currentGenre = searchParams.get("genre") || "";

        const params = new URLSearchParams(searchParams.toString());

        if (watchedQuery) params.set("query", watchedQuery);
        else params.delete("query");

        if (watchedGenre) params.set("genre", watchedGenre);
        else params.delete("genre");

        const filtersChanged =
            watchedQuery !== currentQuery || watchedGenre !== currentGenre;

        if (filtersChanged) params.set("page", "1");

        router.replace(`/?${params.toString()}`);
    }, [watchedQuery, watchedGenre, searchParams, router, pathname]);

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        reset({ query: "", genre: "" });
        router.replace("/");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
                <Link
                    href="/"
                    onClick={handleLogoClick}
                    className="text-2xl font-bold text-white tracking-tight hover:text-slate-200 transition-colors"
                >
                    🎬 Movies
                </Link>

                <form className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <input
                        {...register("query")}
                        placeholder="Search movies..."
                        className="
              rounded-2xl
              border border-white/10
              bg-white/5
              placeholder-slate-400
              px-4 py-3
              text-slate-100
              text-base
              focus:outline-none
              focus:ring-2 focus:ring-white/20
              focus:border-white/20
              w-full
              sm:w-[420px]
              transition
              hover:border-white/20
              shadow-lg
            "
                    />

                    <select
                        {...register("genre")}
                        className="
              rounded-2xl
              border border-white/10
              bg-white/5
              text-slate-100
              px-4 py-3
              text-base
              focus:outline-none
              focus:ring-2 focus:ring-white/20
              focus:border-white/20
              w-full
              sm:w-52
              transition
              hover:border-white/20
              shadow-lg
              appearance-none
            "
                    >
                        <option value="" className="bg-slate-900 text-slate-100">
                            All genres
                        </option>
                        {genres.map((g) => (
                            <option
                                key={g.id}
                                value={g.id}
                                className="bg-slate-900 text-slate-100"
                            >
                                {g.name}
                            </option>
                        ))}
                    </select>
                </form>

                <UserInfo />
            </div>
        </header>
    );
}
