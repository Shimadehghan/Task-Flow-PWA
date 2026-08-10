"use client"
import React, {useState} from "react";
import { makeQueryClient } from "@/shared/lib";
import {QueryClientProvider} from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';


export function QueryProvider({children} : {children : React.ReactNode}){
    const [queryClient] = useState(() => makeQueryClient())

    return(
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    )
}