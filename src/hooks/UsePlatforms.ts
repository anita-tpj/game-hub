import useData from "@/hooks/useData";
import platforms from "@/data/platforms";

interface Platform {
    id: number,
    name: string,
    slug: string
}

//const UsePlatforms = () => useData<Platform>('/platforms/lists/parents')
const UsePlatforms = () => ({data: platforms, error: null, isLoading: false})

export default UsePlatforms;