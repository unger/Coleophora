import { useQuery } from "@tanstack/react-query";
import { getImagoPhotos, getCasePhotos } from "../api.ts";
import { reduceBy } from "../helpers";

function usePhotos(stage: Stage, groupId?: GroupId, slug?: string, unsure?: boolean, reduceByFn?: (item: TaxonPhoto) => string) {
    function selectItems(data: TaxonPhoto[]): TaxonPhoto[] {
        if (groupId) {
            data = data.filter((item) => item.group.includes(groupId));
        }

        if (slug) {
            data = data.filter((item) => item.slug === slug);
        }

        if (unsure != undefined) {
            data = data.filter((item) => item.unsure === unsure);
        }

        if (reduceByFn) {
            data = reduceBy(data, reduceByFn);
        }

        return data;
    }

    if (stage === "egg") {
        throw new Error("Stage egg not implemented");
    }

    const isImago = stage === "imago";

    return useQuery({
        queryKey: [isImago ? "imago-photos" : "case-photos"],
        queryFn: isImago ? getImagoPhotos : getCasePhotos,
        staleTime: Infinity,
        select: selectItems,
    });
}

export default usePhotos;
