"use client"
import {getTasks} from "@/entities/task/api/get-tasks";
import {useQuery} from "@tanstack/react-query";
import {Task} from "@/entities/task/model/types";

export const useTasks = (initialData?: Task[]) =>
    useQuery({
        queryKey: ['tasks'],
        queryFn: getTasks,
        initialData,
    });