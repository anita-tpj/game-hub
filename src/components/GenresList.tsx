import UseGenres, {Genre} from "@/hooks/useGenres";
import {HStack, Image, Link, List, Spinner} from "@chakra-ui/react";
import GetCroppedImageUrl from "@/services/image-url";

interface Props {
    onSelectGenre: (genre: Genre) => void,
    selectedGenre: Genre | null
}

export const GenresList = ({selectedGenre, onSelectGenre}: Props) => {
    const {data, isLoading, error} = UseGenres();

    if(error) return null;
    if(isLoading) return <Spinner />;

    return (
        <List.Root variant="plain">
            {data.map(genre =>
                <List.Item paddingY={5} key={genre.id}>
                    <HStack>
                        <Image borderRadius={8} boxSize="32px" src={GetCroppedImageUrl(genre.image_background)}/>
                        <Link variant="plain" fontWeight = {genre.id === selectedGenre?.id ? 'bold' : 'normal'} onClick = {() => onSelectGenre(genre)} fontSize="lg">{genre.name}</Link>
                    </HStack>
                </List.Item>
            )}
        </List.Root>
    );
};