import {Task} from "@/entities/task";
import { TaskBoard } from "@/widgets/task-board";
import {Header} from "@/widgets/header";
import OfflineBanner from "@/widgets/offline-banner/ui/offline-banner";

interface Props{
    initialTasks: Task[];
}

export default function DashboardPage({initialTasks,}:Props){
    return(
       <div className={'min-h-screen'}>
           <Header/>

           <OfflineBanner/>

           <main className={'container mx-auto p-4'}>
               <section className={'mb-6'}>
                   <h1 className={'font-bold text-3xl'}>
                       TaskFlow Dashboard
                   </h1>

                   <p className={'text-gray-600 mt-2'}>
                       Manage your tasks offline and sync when online.
                   </p>
               </section>

               <TaskBoard initialData={initialTasks}/>
           </main>
       </div>
    )
}