import UseGenres from "@/hooks/useGenres";

export const GenresList = () => {
    const {data} = UseGenres();

    return (
        <ul>
            {data.map(genre =>
                <li key={genre.id}>{genre.name}</li>
            )}
        </ul>
    );
};