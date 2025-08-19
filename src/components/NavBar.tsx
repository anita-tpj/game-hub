import {HStack, Image, Text} from "@chakra-ui/react";
import logo from "../assets/logo.webp";

export const NavBar = () => {
    return (
        <HStack JustifyConte>
            <Image src={logo} boxSize='60px' />
            <Text>Nav Bar</Text>
        </HStack>
    );
};