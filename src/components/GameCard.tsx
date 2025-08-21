import React from 'react';
import {Card, CardBody, Heading, HStack, Image, Text} from "@chakra-ui/react";
import {Game} from "@/hooks/useGames";
import PlatformIconList from "@/components/PlatformIconList";
import {CriticScore} from "@/components/CriticScore";
import GetCroppedImageUrl from "@/services/image-url";


interface Props {
    game: Game
}


export const GameCard = ({game} : Props) => {
    return (
        <Card.Root overflow="hidden" width="300px">
            <Image src = {GetCroppedImageUrl(game.background_image)} />
            <CardBody>
                <Heading mt="2">{game.name}</Heading>
                <HStack justifyContent ="space-between">
                    <PlatformIconList platforms={game.parent_platforms.map(p=> p.platform)} />
                    <CriticScore score={game.metacritic} />
                </HStack>
            </CardBody>
        </Card.Root>
    );
};