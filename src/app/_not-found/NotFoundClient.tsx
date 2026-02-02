'use client'

import Header from "@/components/header/Header";

export default function NotFoundClient() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
            <Header genres={[]} />
            <h1 className="mt-32 text-center text-5xl font-semibold text-white tracking-wide drop-shadow-lg">
                Page not found
            </h1>
        </div>
    );
}
