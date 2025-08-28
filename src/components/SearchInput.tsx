import React, {useRef} from 'react';
import {Input, InputGroup} from "@chakra-ui/react";
import {BsSearch} from "react-icons/bs";

interface Props {
    onSearch: (serachQuery: string) => void,
}

export const SearchInput = ({onSearch}: Props) => {
    const ref = useRef<HTMLInputElement>(null);

    return (
        <form onSubmit={(event) => {
            event.preventDefault();
            if (ref.current) onSearch(ref.current.value)

        }}>
            <InputGroup startElement={<BsSearch />}>
                <Input ref={ref} borderRadius={20} variant="outline" placeholder="Serach games..."/>
            </InputGroup>
        </form>
    );
};