import React from 'react';
import {Card, CardBody, CardTitle, Image} from "@chakra-ui/react";
import {Game} from "@/hooks/useGames";


interface Props {
    game: Game
}
export const GameCard = ({game} : Props) => {
    return (
        <Card.Root overflow="hidden">
            <Image src = {game.background_image} />
            <CardBody>
                <CardTitle mt="2">{game.name}</CardTitle>
            </CardBody>
        </Card.Root>
    );
};