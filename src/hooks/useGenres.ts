import UseData from "@/hooks/useData";
import genres from '@/data/genres'


export interface Genre {
    id: number,
    name: string
    image_background: string
}

//const UseGenres = () => UseData<Genre>('/genres')
const UseGenres = () => ({data:genres, error: null, isLoading: false})


export default UseGenres;