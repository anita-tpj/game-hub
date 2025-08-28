import { Menu, Button } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import UsePlatforms from "@/hooks/UsePlatforms";
import {Platform} from "@/hooks/useGames";


interface Props {
    onSelectPlatform: (platform: Platform) => void
    selectedPlatform: Platform | null
}

export const PlatformSelector = ({onSelectPlatform, selectedPlatform}: Props) => {
    const {data, error} = UsePlatforms()

    //if (error) return null;

    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="inline-flex items-center gap-2"
                >
                    {selectedPlatform?.name || 'Platforms'}
                    <BsChevronDown className="h-4 w-4" />
                </Button>
            </Menu.Trigger>

            <Menu.Positioner>
                <Menu.Content>
                    {data.map(platform =>
                        <Menu.Item key={platform.id} onClick={() => onSelectPlatform(platform)}>{platform.name}</Menu.Item>
                    )}

                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root>
    );
};