import useFetchAlumsPaginated from "@/hooks/useFetchAlbumsPaginated"
import AlbumGrid from "@/components/features/AlbumGrid";
import { Button } from "@/components/ui/button";
import LoadingAlbumGrid from "@/components/features/LoadingAlbumCard";


    const HomePage = () => {
        const { items, loading, error, loadMore, hasMore } = useFetchAlumsPaginated(6);

        if (error) return <div>Error: {error}</div>;

        if(items.length === 0) { 
            return <p>No albums found.</p>
        }        

        return(
        <div className='flex flex-col items-center'>
            <AlbumGrid albums={items} />
            {hasMore && (
                <Button 
                    onClick={loadMore} 
                    disabled={loading} 
                    className="self-center mb-10">
                        {loading ? 'Loading...' : 'Load More'}
                </Button>
            )}
            {!items && loading && <LoadingAlbumGrid />}
            
        </div>
    )
}

export default HomePage