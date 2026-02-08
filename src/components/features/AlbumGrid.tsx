import AlbumCard from "@/components/features/AlbumCard"
import type { AlbumItem } from "@/types/album.types"

type Props = {
    albums: AlbumItem[]
}

const AlbumGrid = ({ albums }: Props) => {
    return(
        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10 p-10 mt-6 w-full'>
            {albums?.map((a) => (
                <AlbumCard 
                    key={a.slug}
                    album={a}
                />
            ))}
        </div>
    )
}

export default AlbumGrid