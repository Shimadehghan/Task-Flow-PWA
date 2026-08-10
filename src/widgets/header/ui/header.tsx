import {ThemeToggle} from "@/features/toggle-theme";

export default function Header(){
    return(
        <header className={'sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur '}>
            <div className={'container mx-auto flex h-16 items-center justify-between px-4'}>
                <div>
                    <h1 className={'font-bold text-xl'}>TaskFlow</h1>
                    <p className={'text-xs text-muted-foreground'}>Offline-first Task Manager</p>
                </div>
                <ThemeToggle/>
            </div>
        </header>
    )
}