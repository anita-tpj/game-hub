import React from 'react';
import {Card, CardBody, Heading, HStack, Image} from "@chakra-ui/react";
import {Game} from "@/hooks/useGames";
import PlatformIconList from "@/components/PlatformIconList";
import {CriticScore} from "@/components/CriticScore";
import GetCroppedImageUrl from "@/services/image-url";
import {RaitingEmoji} from "@/components/RaitingEmoji";


interface Props {
    game: Game
}


export const GameCard = ({game} : Props) => {
    return (
        <Card.Root>
            <Image src = {GetCroppedImageUrl(game.background_image)} />
            <CardBody>
                <HStack justifyContent ="space-between" marginBottom={3}>
                    <PlatformIconList platforms={game.parent_platforms.map(p=> p.platform)} />
                    <CriticScore score={game.metacritic} />
                </HStack>
                <Heading mt="2">{game.name}</Heading>
                <RaitingEmoji raiting={game.rating_top}/>
            </CardBody>
        </Card.Root>
    );
};