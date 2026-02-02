"use client";

import { IMovie } from "@/models/IMovie";
import Link from "next/link";
import { IGenre } from "@/models/IGenre";
import { GenreBadge } from "@/components/GenreBadge";
import { StarsRating } from "@/components/StarsRating";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

interface MovieCardProps {
    movie: IMovie;
    genres: IGenre[];
}

export const MovieCard = ({ movie, genres }: MovieCardProps) => {
    const searchParams = useSearchParams();
    const movieGenres = (movie.genre_ids || [])
        .map(id => genres.find(g => g.id === id))
        .filter(Boolean) as IGenre[];

    return (
        <Link
            href={`/movie/${movie.id}?${searchParams.toString()}`}
            className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/20"
        >
            <div className="relative w-full h-80">
                <Image
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-white truncate tracking-tight">
                    {movie.title}
                </h3>

                <div className="mt-2">
                    <StarsRating rating={movie.vote_average} />
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                    {movieGenres.map((g) => (
                        <GenreBadge key={g.id} name={g.name} />
                    ))}
                </div>
            </div>
        </Link>
    );
};
