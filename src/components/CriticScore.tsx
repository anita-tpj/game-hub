import React from 'react';
import {Badge} from "@chakra-ui/react";

interface Props {
    score: number
}
export const CriticScore = ({score}: Props) => {
    let color = score > 75 ? 'green'  : score > 60 ? 'yellow' : ''

    return (
        <Badge color={color} paddingX={2} borderRadius="4px" fontSize="14px">{score}</Badge>
    );
};