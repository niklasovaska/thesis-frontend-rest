import { getAlbumsPaginated } from "@/lib/api/getAlbumsPaginated";
import type { AlbumItem } from "@/types/album.types";
import { useEffect, useState } from "react";

export default function useFetchAlbumsPaginated(limit: number = 10) {
    const [items, setItems] = useState<AlbumItem[]>([]);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await getAlbumsPaginated(limit);
                setItems(result.items);
                const newCursor = result._links.nextCursor?.href ?? null;
                setNextCursor(newCursor);
                setHasMore(!!(newCursor));
                setError(null);
            } catch (err) {
                setError((err as Error).message);
                setHasMore(false);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [limit]);

    const loadMore = async () => {
        if (!hasMore || loading) return;
        
        setLoading(true);
        try {
            const result = await getAlbumsPaginated(limit, nextCursor ?? undefined);
            setItems(prev => [...prev, ...result.items]);
            const newCursor = result._links.nextCursor?.href ?? null;
            setNextCursor(newCursor);
            setHasMore(!!(newCursor));
            setError(null);
        } catch (err) {
            setError((err as Error).message);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };
    
    return { items, loading, error, loadMore, hasMore };
}