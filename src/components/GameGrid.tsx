import {SimpleGrid, Text} from "@chakra-ui/react";
import UseGames from "@/hooks/useGames";
import {GameCard} from "@/components/GameCard";

export const GameGrid = () => {

const {games, error} = UseGames()
    return (
        <SimpleGrid columns={{sm:1, md:2, lg:4}} gap="10px" padding="10px">
            {error && <Text>{error}</Text>}
            {games.map(game =>
                <GameCard key = {game.id} game = {game} />
            )}
        </SimpleGrid>
    );
};