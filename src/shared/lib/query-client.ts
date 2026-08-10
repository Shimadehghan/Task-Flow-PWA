import {QueryClient} from "@tanstack/query-core";

export function makeQueryClient(){
    return new QueryClient({
        defaultOptions:{
            queries:{
                staleTime: 1000 * 60,
                retry: 1,
                refetchOnWindowFocus: false,
            }
        }
    })
}