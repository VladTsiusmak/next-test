"use client";

export const UserInfo = () => {
    return (
        <div className="flex items-center gap-3 cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-2 backdrop-blur transition hover:border-white/20 hover:bg-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 ring-1 ring-white/20" />
            <span className="text-sm text-slate-200">
                UserName
            </span>
        </div>
    );
};
