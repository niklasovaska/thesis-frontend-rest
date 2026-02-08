export type Artist = {
    id: string
    name: string
    _links: {
        self: { href: string },
        albums: { href: string[] },
    }
}