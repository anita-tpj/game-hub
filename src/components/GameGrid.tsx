import {SimpleGrid, Text} from "@chakra-ui/react";
import UseGames from "@/hooks/useGames";
import {GameCard} from "@/components/GameCard";
import {GameCardSkeleton} from "@/components/GameCardSkeleton";
import {GameCardContainer} from "@/components/GameCardContainer";
import {GameQuery} from "@/App";

class gameQuery {
}

interface Props {
    gameQuery: GameQuery
}

export const GameGrid = ({gameQuery}: Props) => {

const {data, error, isLoading} = UseGames(gameQuery)
    const skeletons = [1, 2, 3, 4, 5, 6];

    if (error) return <Text paddingLeft={2}>{error}</Text>;
    return (
        <SimpleGrid columns={{sm:1, md:2, lg:3, xl:4}} gap={6} padding="10px">
            {isLoading && skeletons.map(skeleton =>
                <GameCardContainer  key={skeleton}>
                    <GameCardSkeleton />
                </GameCardContainer>

            )}
            {data.map(game =>
                <GameCardContainer key = {game.id}>
                    <GameCard game = {game} />
                </GameCardContainer>
            )}
        </SimpleGrid>
    );
};