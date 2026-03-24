'use client'

import { useParams } from "next/navigation"

export default function chatPage() {
    const params = useParams();
    const { chatId } = params;

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1>{chatId}</h1>
        </div>
    )
}