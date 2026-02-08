import { Bar, BarChart, XAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart"
import { type ChartConfig } from "@/components/ui/chart"

interface Props {
    ratingData: {
        rating: number;
        count: number;
    }[];
}

const StatChart = ({ ratingData }: Props) => {

    const chartConfig = {
        rating: {
            label: "Rating",
            color: "var(--chart-3)",
        },
    } satisfies ChartConfig

    if (!ratingData || ratingData.length === 0) {
        return <p>No rating data available</p>;
    }


    return(
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={ratingData}>
                <XAxis 
                    dataKey="rating"
                    tickLine={false}
                    tickMargin={4}
                    axisLine={false}
                    fontSize={16}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-rating)" radius={4} />
            </BarChart>
        </ChartContainer>
    )
}

export default StatChart