import { useEffect, useState } from "react";
import type { Album } from "@/types/album.types";
import getAlbumBySlug from "@/lib/api/getAlbumBySlug";

export default function useFetchAlbumBySlug(slug: string) {
    const [data, setData] = useState<Album | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
 
    useEffect(() => {
        if (!slug) return;
        const fetchAlbum = async () => {
            setLoading(true);
            try {  
                const result = await getAlbumBySlug(slug);
                setData(result);
                setError(null);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }       
        };
        fetchAlbum();
    }, [slug]);

    return { data, loading, error };

}