import {SimpleGrid, Text} from "@chakra-ui/react";
import UseGames from "@/hooks/useGames";
import {GameCard} from "@/components/GameCard";
import {GameCardSkeleton} from "@/components/GameCardSkeleton";

export const GameGrid = () => {

const {games, error, isLoading} = UseGames()
    const skeletons = [1, 2, 3, 4, 5, 6];
    return (
        <SimpleGrid columns={{sm:1, md:2, lg:4}} gap="10px" padding="10px">
            {error && <Text>{error}</Text>}
            {isLoading && skeletons.map(skeleton =>
                <GameCardSkeleton key={skeleton} />
            )}
            {games.map(game =>
                <GameCard key = {game.id} game = {game} />
            )}
        </SimpleGrid>
    );
};