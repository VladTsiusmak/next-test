import { IGenre } from "@/models/IGenre";
import { IMovie } from "@/models/IMovie";
import {GenreBadge} from "@/components/GenreBadge";
import {StarsRating} from "@/components/StarsRating";

interface MovieInfoProps {
    movie: IMovie;
    genres: IGenre[];
}

export default function MovieInfo({ movie, genres }: MovieInfoProps) {
    const movieGenres =
        movie.genres?.length
            ? movie.genres
            : (movie.genre_ids || [])
                .map(id => genres.find(g => g.id === id))
                .filter(Boolean) as IGenre[];

    return (
        <div className="text-slate-100">
            <h1 className="text-4xl font-bold tracking-tight text-white">
                {movie.title}
            </h1>

            {movie.release_date && (
                <p className="mt-2 text-sm text-slate-400">
                    Release: {movie.release_date}
                </p>
            )}

            <div className="mt-4">
                <StarsRating rating={movie.vote_average} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                {movieGenres.map(g => (
                    <GenreBadge key={g.id} name={g.name} />
                ))}
            </div>

            {movie.overview && (
                <p className="mt-6 leading-7 text-slate-300">
                    {movie.overview}
                </p>
            )}
        </div>
    );
}
