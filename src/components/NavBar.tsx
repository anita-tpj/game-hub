import {HStack, Image, Text} from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import {ColorModeButton} from "@/components/ui/color-mode";
import {SearchInput} from "@/components/SearchInput";


interface Props {
    onSearch: (serachQuery: string) => void,
}
export const NavBar = ({onSearch}: Props) => {
    return (
        <HStack padding="10px">
            <Image src={logo} boxSize='60px' />
            <SearchInput onSearch = {onSearch} />
            <ColorModeButton />
        </HStack>
    );
};