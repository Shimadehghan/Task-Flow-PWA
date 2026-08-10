import {z} from "zod";

export const taskDtoSchema = z.object({
    id: z.number(),
    title: z.string(),
    completed: z.boolean()
})

export const tasksDtoSchema = z.array(taskDtoSchema)

export type TaskDto = z.infer<typeof taskDtoSchema>