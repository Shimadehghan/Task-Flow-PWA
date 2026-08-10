import {getTasks} from "@/entities/task";
import { DashboardPage } from "@/pages/dashboard";

export const revalidate = 300;

export default async function HomePage(){
  const tasks = await getTasks();

  return <DashboardPage initialTasks={tasks}/>
}