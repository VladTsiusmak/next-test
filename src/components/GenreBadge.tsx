"use client";

interface GenreBadgeProps {
    name: string;
}

export const GenreBadge = ({ name }: GenreBadgeProps) => {
    return (
        <span className="
            px-3 py-1
            rounded-full
            text-xs
            font-medium
            text-slate-200
            border border-white/10
            bg-white/5
            backdrop-blur
            shadow-sm
            transition
            hover:bg-white/10
            hover:border-white/20
        ">
            {name}
        </span>
    );
};
