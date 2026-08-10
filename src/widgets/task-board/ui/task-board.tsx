"use client";

import {Task, TaskCardSkeleton, useTasks} from "@/entities/task";
import {ErrorState} from "@/shared/ui";

interface Props {
    initialData: Task[];
}

export default function TaskBoard({initialData}: Props) {
    const {data, isLoading, error} = useTasks(initialData);

    if (isLoading) {
        return (
            <div className="grid gap-4 md:grid-cols-3">
                {Array.from({length: 6}).map((_, index) => (
                    <TaskCardSkeleton key={index}/>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <ErrorState
                title="Failed to load tasks"
                message="Please check your connection and try again."
            />
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {data?.map((task) => (
                <article
                    key={task.id}
                    className="
            rounded-xl
            border
            border-border
            bg-card
            p-4
            text-card-foreground
            shadow-sm
            transition-colors
          "
                >
                    <h2 className="font-semibold">
                        {task.title}
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {task.description}
                    </p>

                    <span
                        className="
              mt-3
              inline-flex
              rounded-md
              bg-secondary
              px-2
              py-1
              text-xs
              text-secondary-foreground
            "
                    >
            {task.status}
          </span>
                </article>
            ))}
        </div>
    );
}