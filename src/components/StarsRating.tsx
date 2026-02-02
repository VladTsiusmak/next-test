"use client";

import { Star } from "lucide-react";

interface StarsRatingProps {
    rating: number;
}

export const StarsRating = ({ rating }: StarsRatingProps) => {
    const stars = Math.round(rating / 2);

    return (
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    size={16}
                    className={
                        i < stars
                            ? "text-slate-200 fill-slate-200 drop-shadow-sm"
                            : "text-white/30"
                    }
                />
            ))}
            <span className="ml-2 text-sm text-slate-400">
                {rating.toFixed(1)}
            </span>
        </div>
    );
};
