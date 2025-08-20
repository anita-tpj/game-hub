import {Text} from "@chakra-ui/react";
import UseGames from "@/hooks/useGames";

export const GameGrid = () => {

const {games, error} = UseGames()
    return (
        <div>
            {error && <Text>{error}</Text>}
            <ul>
                {games.map(game => <li key={game.id}>{game.name}</li>)}
            </ul>
        </div>


    );
};