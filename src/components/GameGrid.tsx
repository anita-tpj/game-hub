import {SimpleGrid, Text} from "@chakra-ui/react";
import UseGames from "@/hooks/useGames";
import {GameCard} from "@/components/GameCard";
import {GameCardSkeleton} from "@/components/GameCardSkeleton";
import {GameCardContainer} from "@/components/GameCardContainer";

export const GameGrid = () => {

const {data, error, isLoading} = UseGames()
    const skeletons = [1, 2, 3, 4, 5, 6];
    return (
        <SimpleGrid columns={{sm:1, md:2, lg:3, xl:4}} gap="10px" padding="10px">
            {error && <Text>{error}</Text>}
            {isLoading && skeletons.map(skeleton =>
                <GameCardContainer>
                    <GameCardSkeleton key={skeleton} />
                </GameCardContainer>

            )}
            {data.map(game =>
                <GameCardContainer>
                    <GameCard key = {game.id} game = {game} />
                </GameCardContainer>
            )}
        </SimpleGrid>
    );
};