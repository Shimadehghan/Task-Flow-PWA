"use client"
import {useOnlineStatus} from "@/shared/hooks";

export default function OfflineBanner() {
    const isOnline = useOnlineStatus();

    if (isOnline) return null;

    return (
        <div className={'bg-red-500 px-4 py-3 text-center text-sm font-medium text-white'}>
            🔌 You are offline. Cached data is being shown.
        </div>
    )
}