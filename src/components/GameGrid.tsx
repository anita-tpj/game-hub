import {SimpleGrid, Text} from "@chakra-ui/react";
import UseGames, {Platform} from "@/hooks/useGames";
import {GameCard} from "@/components/GameCard";
import {GameCardSkeleton} from "@/components/GameCardSkeleton";
import {GameCardContainer} from "@/components/GameCardContainer";
import {Genre} from "@/hooks/useGenres";

interface Props {
    selectedGenre: Genre | null
    selectedPlatform: Platform | null
}

export const GameGrid = ({selectedGenre, selectedPlatform}: Props) => {

const {data, error, isLoading} = UseGames(selectedGenre, selectedPlatform)
    const skeletons = [1, 2, 3, 4, 5, 6];
    return (
        <SimpleGrid columns={{sm:1, md:2, lg:3, xl:4}} gap="10px" padding="10px">
            {error && <Text>{error}</Text>}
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