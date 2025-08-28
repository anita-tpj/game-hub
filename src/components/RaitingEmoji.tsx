import BullsEye from '../assets/bulls-eye.webp'
import Meh from '../assets/meh.webp'
import ThumbsUp from '../assets/thumbs-up.webp'
import {Image, ImageProps} from "@chakra-ui/react";

interface Props {
    raiting: number
}

export const RaitingEmoji = ({raiting}: Props) => {
    if (raiting < 3) return null;

    const EmojiMap: { [key: number]: ImageProps } = {
        5: {src: BullsEye, alt: 'exceptional', boxSize: '20px'},
        4: {src: ThumbsUp, alt: 'recommended', boxSize: '20px'},
        3: {src: Meh, alt: 'meh', boxSize: '20px'},
    }
    return (
        <Image {...EmojiMap[raiting]} marginTop={1}/>
    );
};