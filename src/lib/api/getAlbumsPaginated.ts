import { type AlbumsPaginatedQuery } from "@/types/album.types";
import { baseUrl } from "@/lib/utils";

const API_BASE_URL = `${baseUrl}/api/v1`;

export const getAlbumsPaginated = async (limit: number = 10, cursor?: string): Promise<AlbumsPaginatedQuery> => {
    const params = new URLSearchParams();

    if (!cursor) params.append('limit', limit.toString());

    const response = await fetch(cursor ? cursor : `${API_BASE_URL}/albums?${params.toString()}`);
    if (!response.ok) {
        throw new Error('Failed to fetch albums');
    }
    const data: AlbumsPaginatedQuery = await response.json();
    return data;
}