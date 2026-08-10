export type TaskStatus =
    | 'todos'
    | 'in-progress'
    | 'done';


export interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: string;
}