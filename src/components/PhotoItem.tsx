import { ReactEventHandler } from "react";
//import styled from "@emotion/styled";
import NoPhoto from "./NoPhoto";
import * as stylex from "@stylexjs/stylex";

interface Props {
    src?: string;
    onLoad?: ReactEventHandler<HTMLImageElement>;
    onClick?: ReactEventHandler<HTMLImageElement>;
    /** Fill the parent and scale the image to fit both width and height */
    fit?: boolean;
    alt?: string;
}

function PhotoItem({ src, onLoad, onClick, fit, alt = "" }: Props) {
    // Keyboard navigation is handled globally by the fullscreen slideshow (arrow keys / Escape)
    return src ? (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <img alt={alt} {...stylex.props(styles.root, fit && styles.fit)} src={import.meta.env.BASE_URL + src.substring(1)} onLoad={onLoad} onClick={onClick} />
    ) : (
        <NoPhoto />
    );
    //return src ? <Image src={import.meta.env.BASE_URL + src.substring(1)} onLoad={onLoad} onClick={onClick} /> : <NoPhoto />;
}

export default PhotoItem;

/*
const Image = styled.img`
    display: block;

    box-sizing: border-box;
    max-width: 100%;
    height: auto;

    border: 1px solid black;
`;
*/

const styles = stylex.create({
    root: {
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#000",
        display: "block",
        boxSizing: "border-box",
        maxWidth: "100%",
        height: "auto",
    },
    fit: {
        width: "100%",
        height: "100%",
        objectFit: "contain",
    },
});
