interface Props {
    title?: string;
    message?: string;
    onRetry?: () => void;
}

export default function ErrorState({
                                       title = 'Something went wrong',
                                       message = 'Please try again later.',
                                       onRetry,
                                   }: Props) {
    return(
        <div className={'rounded-xl border border-error-border bg-error-bg p-6 text-center'}>
            <h3 className={'text-lg font-semibold text-error-text'}>
                {title}
            </h3>

            <p className={'mt-2 text-sm text-error-text'}>
                {message}
            </p>

            {
                onRetry && (
                    <button
                        onClick={onRetry}
                        className={'mt-4 rounded-lg bg-destructive px-4 py-2 text-destructive-foreground hover:opacity-90'}>
                        Try again
                    </button>
                )
            }
        </div>
    )
}