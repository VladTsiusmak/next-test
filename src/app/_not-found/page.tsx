import {Suspense} from "react";
import NotFoundClient from "@/app/_not-found/NotFoundClient";

export default function NotFoundPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <NotFoundClient/>
        </Suspense>
    );
}
