import { useParams } from "react-router"
import Loader from "@/components/ui/spinloader"
import AlbumContainer from "@/components/features/AlbumContainter"
import useFetchAlbumBySlug from "@/hooks/useFetchAlbumBySlug"

const AlbumPage = () => {
    const params = useParams<{ slug: string }>()
    
    const { data, loading, error } = useFetchAlbumBySlug(params.slug || "");

    return(
        <div className='flex flex-col items-center w-full p-6'>
            {!data && loading && <Loader size='lg'/>}
            {error && <p>Error: {error}</p>}
            <AlbumContainer album={data} />
        </div>
    )
}

export default AlbumPage