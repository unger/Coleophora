import { useState } from "react";
import { usePhotos } from "../hooks";
import PhotoDescription from "./PhotoDescription";
import PhotoItem from "./PhotoItem";
import PhotoFullscreenSlideShow from "./PhotoFullscreenSlideShow";
import NoPhoto from "./NoPhoto";

interface Props {
    inData?: TaxonPhoto[];
    slug: string;
    stage: Stage;
    headline: string;
}

function PhotoList({ slug, stage, inData }: Props) {
    if (inData !== undefined) {
        return <PhotoListContent data={inData} isFetching={false} />;
    }

    return <PhotoListQuery slug={slug} stage={stage} />;
}

function PhotoListQuery({ slug, stage }: Pick<Props, "slug" | "stage">) {
    const { isPending, error, data, isFetching } = usePhotos(stage, undefined, slug, false);

    if (isPending) return "Loading...";

    if (error) return "An error has occurred: " + error.message;

    if (data === undefined) return "no data";

    return <PhotoListContent data={data} isFetching={isFetching} />;
}

function PhotoListContent({ data, isFetching }: { data: TaxonPhoto[]; isFetching: boolean }) {
    const [openIndex, setOpenIndex] = useState<number>(-1);

    return (
        <>
            <h2>
                <small>
                    ({data.length} bild{data.length !== 1 && "er"})
                </small>
            </h2>
            <div className="large-thumbnails">
                {data.length === 0 ? (
                    <NoPhoto />
                ) : (
                    data.map((item: TaxonPhoto, index: number) => {
                        return (
                            <div key={item.bildId}>
                                <PhotoItem
                                    src={item.image}
                                    alt={`${item.latin} - ${item.name}`}
                                    onClick={() => {
                                        setOpenIndex(index);
                                    }}
                                ></PhotoItem>
                                <PhotoDescription photo={item}></PhotoDescription>
                            </div>
                        );
                    })
                )}
            </div>
            {isFetching && <div>Updating...</div>}

            {openIndex !== -1 && <PhotoFullscreenSlideShow data={data} selectedIndex={openIndex} setSelectedIndex={setOpenIndex}></PhotoFullscreenSlideShow>}
        </>
    );
}

export default PhotoList;
