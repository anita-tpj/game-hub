import UseGenres from "@/hooks/useGenres";
import {HStack, Image, List, Text} from "@chakra-ui/react";
import GetCroppedImageUrl from "@/services/image-url";

export const GenresList = () => {
    const {data} = UseGenres();

    return (
        <List.Root variant="plain">
            {data.map(genre =>
                <List.Item paddingY={5} key={genre.id}>
                    <HStack>
                        <Image borderRadius={8} boxSize="32px" src={GetCroppedImageUrl(genre.image_background)}/>
                        <Text fontSize="lg">{genre.name}</Text>
                    </HStack>
                </List.Item>
            )}
        </List.Root>
    );
};