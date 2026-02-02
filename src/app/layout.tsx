import "./globals.css";
import {ReactNode, Suspense} from "react";
import { getGenres } from "@/services/tmdb";
import Header from "@/components/header/Header";
import {IGenre} from "@/models/IGenre";
import {Metadata} from "next";

export const metadata:Metadata = {
    title: "Movies",
    description: "Browse popular movie — Next + TMDB",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
    let genres:IGenre[] = [];
    try {
        genres = await getGenres();
    } catch (err) {
        console.error("Failed to load genres in layout:", err);
        genres = [];
    }

    return (
        <html lang="en">
        <body className="min-h-screen text-slate-100 bg-gradient-to-br from-black via-slate-900 to-black">
        <Suspense fallback={<div className="text-center text-slate-400 py-6">Loading header...</div>}>
            <Header genres={genres} />
        </Suspense>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {children}
        </main>

        <footer className="w-full border-t border-white/10 bg-white/5 backdrop-blur py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-400">
                © The Movies App
            </div>
        </footer>
        </body>
        </html>
    );
}
