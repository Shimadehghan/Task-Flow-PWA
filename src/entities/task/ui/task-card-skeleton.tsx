export default function TaskCardSkeleton(){
    return(
        <div className={'animate-pulse rounded-xl border border-border bg-card p-4'}>
            <div className={'h-5 w-3/4 rounded bg-skeleton'}></div>

            <div className={'mt-3 space-y-2'}>
                <div className={'h-4 rounded bg-skeleton'}></div>
                <div className={'h-4 w-5/6 rounded bg-skeleton'}></div>
            </div>

            <div className={'mt-4 h-6 w-20 rounded bg-skeleton'}></div>
        </div>
    )
}