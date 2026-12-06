import { useQuery } from "@tanstack/react-query";
import { getGroups, getCaseGroups } from "../api.ts";

function useGroups(stage: Stage) {
    if (stage === "egg") {
        throw new Error("Stadie egg not implemented");
    }

    const isImago = stage === "imago";

    return useQuery({
        queryKey: [isImago ? "groups" : "case-groups"],
        queryFn: isImago ? getGroups : getCaseGroups,
        staleTime: Infinity,
    });
}

export default useGroups;
