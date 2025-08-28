import {HStack, Image, Text} from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import {ColorModeButton} from "@/components/ui/color-mode";
import {SerachInput} from "@/components/SerachInput";

export const NavBar = () => {
    return (
        <HStack padding="10px">
            <Image src={logo} boxSize='60px' />
            <SerachInput />
            <ColorModeButton />
        </HStack>
    );
};