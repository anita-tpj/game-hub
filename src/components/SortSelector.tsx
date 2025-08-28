import {Button, Menu} from "@chakra-ui/react";
import {BsChevronDown} from "react-icons/bs";


export const SortSelector = () => {
    const sorting =[
        {value: '-released', label: 'Release date'},
        {value: 'name', label: 'Name'},
        {value: '-added', label: 'Date added'},
        {value: '-metacritic', label: 'Popularity'},
        {value: '-rating', label: 'Average rating'},
]
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="inline-flex items-center gap-2"
                >
                    Sort by: Relevance
                    <BsChevronDown className="h-4 w-4" />
                </Button>
            </Menu.Trigger>

            <Menu.Positioner>
                <Menu.Content>
                    {sorting.map(s =>
                            <Menu.Item key={s.value} value={s.value}>{s.label}</Menu.Item>
                    )}
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root>
    );
};