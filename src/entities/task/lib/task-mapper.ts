import {TaskDto} from "@/entities/task/model/schema";
import {Task} from "@/entities/task/model/types";

export function mapTaskDtoToTask(dto : TaskDto): Task{
    return {
        id: dto.id,
        title: dto.title,
        description: 'Sample task description',
        status: dto.completed ? "done" : "todos",
        createdAt: new Date().toISOString()
    }
}