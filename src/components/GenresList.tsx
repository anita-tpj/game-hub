import UseGenres, {Genre} from "@/hooks/useGenres";
import {Button, HStack, Image, List, Spinner, Text} from "@chakra-ui/react";
import GetCroppedImageUrl from "@/services/image-url";

interface Props {
    onSelectGenre: (genre: Genre) => void
}

export const GenresList = ({onSelectGenre}: Props) => {
    const {data, isLoading, error} = UseGenres();

    if(error) return null;
    if(isLoading) return <Spinner />;

    return (
        <List.Root variant="plain">
            {data.map(genre =>
                <List.Item paddingY={5} key={genre.id}>
                    <HStack>
                        <Image borderRadius={8} boxSize="32px" src={GetCroppedImageUrl(genre.image_background)}/>
                        <Button onClick = {() => onSelectGenre(genre)} fontSize="lg" variant="plain">{genre.name}</Button>
                    </HStack>
                </List.Item>
            )}
        </List.Root>
    );
};