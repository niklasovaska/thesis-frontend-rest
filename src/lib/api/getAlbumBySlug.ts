import type { Album } from "@/types/album.types";
import { baseUrl } from "@/lib/utils";
const API_BASE_URL = `${baseUrl}/api/v1`;

export default async function getAlbumBySlug(slug: string) {
    
    const response = await fetch(`${API_BASE_URL}/albums/${slug}`);
    if (!response.ok) {
        throw new Error('Failed to fetch an album');
    }
    const data: Album = await response.json();

    return data;
}