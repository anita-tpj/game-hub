import React from 'react';
import {Input, InputGroup} from "@chakra-ui/react";
import {BsSearch} from "react-icons/bs";

export const SerachInput = () => {
    return (
        <InputGroup startElement={<BsSearch />}>
            <Input borderRadius={20} variant="outline" placeholder="Serach games..."/>
        </InputGroup>

    );
};