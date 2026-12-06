import { useQuery } from "@tanstack/react-query";
import { getGroups, getCaseGroups } from "../api.ts";

function useGroup(stage: Stage, groupId?: GroupId) {
    if (stage === "egg") {
        throw new Error("Stadie egg not implemented");
    }

    const isImago = stage === "imago";

    return useQuery({
        queryKey: [isImago ? "groups" : "case-groups"],
        queryFn: isImago ? getGroups : getCaseGroups,
        staleTime: Infinity,
        select: (data) => {
            const filteredResult = data.filter((item) => item.id === groupId);
            if (filteredResult.length === 0) {
                throw new Error("Ingen grupp med detta id");
            }

            return filteredResult[0];
        },
    });
}

export default useGroup;
