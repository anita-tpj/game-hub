import {
    FaWindows,
    FaPlaystation,
    FaXbox,
    FaApple,
    FaLinux,
    FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from 'react-icons/md';
import { SiNintendo } from 'react-icons/si';
import { BsGlobe } from 'react-icons/bs';
import { HStack, Icon } from "@chakra-ui/react";
import { Platform } from "@/hooks/useGames";
import { IconType } from "react-icons";

interface Props {
    platforms: Platform[];
}

const PlatformIconList = ({ platforms = [] }: Props) => {
        const iconMap: Record<string, IconType> = {
            pc: FaWindows,
            playstation: FaPlaystation,
            xbox: FaXbox,
            nintendo: SiNintendo,
            mac: FaApple,
            linux: FaLinux,
            android: FaAndroid,
            ios: MdPhoneIphone,
            web: BsGlobe,
        };

    return (
        <HStack marginY={1}>
            {platforms.map((platform) => {
                const IconComp = iconMap[platform.slug];
                if (!IconComp) {
                    // optional: log unknown slugs so you can add them
                    console.warn("Unknown platform slug:", platform.slug);
                    return null;
                }
                return <Icon as={IconComp} key={platform.id ?? platform.slug} color="gray.500" />;
            })}
        </HStack>
    );
};

export default PlatformIconList;