export type AlbumsPaginatedQuery = {
    items: AlbumItem[]
    _links: {
        self: { href: string },
        nextCursor: { href: string }
    }   
}

export type AlbumItem = {
    id: string
    title: string
    slug: string
    year: number
    _links: {
        self: { href: string },
        artist: { href: string },
        genre: { href: string },
        tracks: { href: string },
        reviews: { href: string }
    }
}

export type Album = {
    id: string
    title: string
    slug: string
    imageUrl: string
    year: number
    _links: {
        self: { href: string },
        artist: { href: string },
        genre: { href: string },
        tracks: { href: string },
        reviews: { href: string }
    }
}