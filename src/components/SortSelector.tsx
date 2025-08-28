import {Button, Menu} from "@chakra-ui/react";
import {BsChevronDown} from "react-icons/bs";


interface Props {
    onSortOrderSelect: (sortOrder: string) => void,
    selectedSortOrder: string
}

export const SortSelector = ({onSortOrderSelect, selectedSortOrder}: Props) => {
    const sortOrders = [
        {value: '-released', label: 'Release date'},
        {value: 'name', label: 'Name'},
        {value: '-added', label: 'Date added'},
        {value: '-metacritic', label: 'Popularity'},
        {value: '-rating', label: 'Average rating'},
    ];

    const currentSortOrder = sortOrders.find(order => order.value === selectedSortOrder);

    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="inline-flex items-center gap-2"
                >
                    Order by: {currentSortOrder?.label || 'Relevance'}
                    <BsChevronDown className="h-4 w-4" />
                </Button>
            </Menu.Trigger>

            <Menu.Positioner>
                <Menu.Content>
                    {sortOrders.map(order =>
                            <Menu.Item key={order.value} value={order.value} onClick={() => onSortOrderSelect(order.value)}>{order.label}</Menu.Item>
                    )}
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root>
    );
};