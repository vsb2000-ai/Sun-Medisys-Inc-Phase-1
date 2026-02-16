import { Link } from "react-router-dom";
import { useSeries, getSeriesFromList } from "@/hooks/useProducts";

interface SeriesBadgeProps {
  seriesId: string;
  clickable?: boolean;
}

const SeriesBadge = ({ seriesId, clickable = true }: SeriesBadgeProps) => {
  const { data: seriesList = [] } = useSeries();
  const seriesData = getSeriesFromList(seriesList, seriesId);

  if (!seriesData) return null;

  const className = `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${seriesData.color}`;

  if (clickable) {
    return (
      <Link to={`/products/series/${seriesId}`} className={`${className} hover:opacity-80`}>
        {seriesData.name}
      </Link>
    );
  }

  return <span className={className}>{seriesData.name}</span>;
};

export default SeriesBadge;
