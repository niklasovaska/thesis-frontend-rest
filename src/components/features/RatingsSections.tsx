import useFetchData from "@/hooks/useFetchData"
import StatChart from "./StatChart";
import { baseUrl } from "@/lib/utils";

interface StatsData {
    totalCount: number;
    averageRating: number;
    oneCount: number;
    twoCount: number;
    threeCount: number;
    fourCount: number;
    fiveCount: number;
    
}

export default function RatingsSections({ id }: { id: string }) {

    const { data, loading, error } = useFetchData<StatsData>(`${baseUrl}/api/v1/albums/stats/${id}`);

    if (loading) return <p>Loading ratings...</p>;
    
    if (error) return <p>Error: {error}</p>;

    if(!data) return <p>Error getting ratings</p>;

     const ratingData = [
        { rating: 1, count: data.oneCount},
        { rating: 2, count: data.twoCount},
        { rating: 3, count: data.threeCount},
        { rating: 4, count: data.fourCount},
        { rating: 5, count: data.fiveCount},
    ]

    return (
        <>
            <div className="flex gap-20 mb-10">
                <div className="flex flex-col items-center">
                    <h3>Total count</h3>
                    <p className="font-bold text-xl"
                    >{data?.totalCount}</p>
                </div>
                <div className="flex flex-col items-center">
                    <h3>Average rating</h3>
                    <p className="font-bold text-xl"
                    >{data?.averageRating.toFixed(1)}</p>
                </div>
            </div>

            {data?.totalCount === 0 && <p>No ratings added yet</p>}

            <StatChart ratingData={ratingData} />
        </>
    )
}