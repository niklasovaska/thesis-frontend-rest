import { useEffect, useState } from "react"
import TrackList from "./TrackList"
import RatingsSections from "./RatingsSections"
import CommentSection from "./CommentSection"
import type { Album } from "@/types/album.types"
import type { Artist } from "@/types/artist.type"
import type { Genre } from "@/types/genre.types"

type Props = {
    album: Album | null
}

const AlbumContainer = ({ album }: Props) => {
    const [artist, setArtist] = useState<Artist | null>(null);
    const [genre, setGenre] = useState<Genre | null>(null);

    // Artist and genre fetching
    useEffect(() => {
        const fetchData = async () => { 
            if (!album || !album._links.artist.href || !album._links.genre.href) return;
            const [artistRes, genreRes] = await Promise.all([
                fetch(album._links.artist.href),
                fetch(album._links.genre.href),
            ]);
            const [artistData, genreData] = await Promise.all([
                artistRes.json(),
                genreRes.json(),
            ]);
            setArtist(artistData);
            setGenre(genreData);
        };

        fetchData();
    }, [album]);

    return(
        <section className="bg-background py-10">
            <div className="container">
                <div className="grid gap-2 md:grid-cols-2">
                    <div className="flex flex-col items-center bg-muted rounded-lg p-6">
                        <h1 className="mb-3 mt-2 text-balance text-3xl font-semibold md:text-4xl">
                            {album?.title}
                        </h1>
                        <p className="mb-3 text-muted-foreground max-w-xl text-lg">
                            {artist ? artist.name : 'Loading artist...'}
                        </p>
                        <p className="text-muted-foreground max-w-xl text-sm mb-6">
                            {album?.year} | {genre? genre.name : 'Loading genre...'}
                        </p>
                        <img 
                            src='/album_img_1.png' 
                            width='380' 
                            height='380'
                            className='rounded-full object-scale-down' 
                            alt='An image of vinyl disc' 
                        />
                    </div>
                    <div className="flex flex-col items-center bg-muted rounded-lg p-6">
                        <h1 className="mb-6 mt-2 text-balance text-2xl font-semibold md:text-3xl">Track listing</h1>
                        <TrackList tracksUrl={album?._links.tracks.href}/>
                    </div>
                    <div className="flex flex-col items-center bg-muted rounded-lg p-6">
                        <h1 className="mb-10 mt-2 text-balance text-2xl font-semibold md:text-3xl">Ratings</h1>
                        {album?.id && <RatingsSections id={album.id} />}
                    </div>
                <div className="flex flex-col items-center bg-muted rounded-lg p-6">
                    <h1 className="mt-2 text-balance text-2xl font-semibold md:text-3xl">Comments</h1>
                    <CommentSection slug={album?.slug} />
                </div>
                </div>
            </div>
        </section>
    )
}

export default AlbumContainer