import {Task} from "@/entities/task/model/types";
import {http} from "@/shared/api/http";
import {tasksDtoSchema} from "@/entities/task/model/schema";
import {mapTaskDtoToTask} from "@/entities/task/lib/task-mapper";

export async function getTasks() : Promise<Task[]>{
    const response = await http.get('/todos' , {
        params: {
            _limit: 12,
        },
    })

    const dto = tasksDtoSchema.parse(response.data);

    return dto.map(mapTaskDtoToTask)
}