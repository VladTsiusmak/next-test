import { getGenres, getMovieDetails } from "@/services/tmdb";
import Link from "next/link";
import MovieInfo from "@/components/movie-info/MovieInfo";
import Image from "next/image";

interface MovieDetailsPageProps {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MovieDetailsPage({ params, searchParams }: MovieDetailsPageProps) {
    const awaitedParams = await params;
    const movieId = Number(awaitedParams.id);

    const sp = searchParams ? await searchParams : {};
    const backSearch = Object.keys(sp).length
        ? `?${new URLSearchParams(sp as Record<string, string>).toString()}`
        : "";
    const backHref = `/${backSearch}`;

    const [movie, genres] = await Promise.all([getMovieDetails(movieId), getGenres()]);

    return (
        <div className="min-h-[calc(100vh-80px)] w-full grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
                <div className="relative w-full h-[560px] md:h-[640px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-white/5 backdrop-blur">
                    {/* контейнер для fill */}
                    <Image
                        src={
                            movie.poster_path
                                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                : "/no-poster.png"
                        }
                        alt={movie.title}
                        fill
                        className="object-cover"
                    />
                </div>

                <Link
                    href={backHref}
                    className="inline-flex items-center gap-2 mt-5 text-slate-300 hover:text-white transition-colors duration-200"
                >
                    ← Back to Movies
                </Link>
            </div>

            <div className="md:col-span-2">
                <div className="rounded-3xl bg-white/5 backdrop-blur shadow-2xl ring-1 ring-white/10 p-5 md:p-7">
                    <MovieInfo movie={movie} genres={genres} />
                </div>
            </div>
        </div>
    );
}
