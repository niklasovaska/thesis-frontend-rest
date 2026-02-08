import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/card"
import { Link } from "react-router"
import type { AlbumItem } from "@/types/album.types"
import { useEffect, useState } from "react"
import type { Artist } from "@/types/artist.type"
import type { Genre } from "@/types/genre.types"

type Props = {
    album: AlbumItem
}

const AlbumCard = ({ album }: Props) => {
    const [artist, setArtist] = useState<Artist | null>(null);
    const [genre, setGenre] = useState<Genre | null>(null);

    useEffect(() => {
        const fetchData = async () => { 
            const [artistRes, genreRes] = await Promise.all([
                fetch(album._links.artist.href),
                fetch(album._links.genre.href)
            ]);
            const [artistData, genreData] = await Promise.all([
                artistRes.json(),
                genreRes.json()
            ]);
            setArtist(artistData);
            setGenre(genreData);
        };

        fetchData();
    }, [album]);

    return(
        <Link to={`/album/${album.slug}`}>
          <Card>
            <CardHeader>
              <CardTitle>{album.title}</CardTitle>
            </CardHeader>
            <CardContent>
              {artist ? <p>{artist.name}</p> : <p>Loading artist...</p>}
            </CardContent>
            <CardFooter>
              {album.year} | {genre ? <p>{genre.name}</p> : <p>Loading genre...</p>}
            </CardFooter>
          </Card>
        
        </Link>
    )
}

export default AlbumCard
