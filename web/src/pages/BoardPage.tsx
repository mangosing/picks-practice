import clsx from "clsx";
import { useSearchParams } from "react-router";
import { isStat, useProjections } from "../api/projections";
import ProjectionCard from "../components/board/ProjectionCard";
import SportTabs from "../components/board/SportTabs";
import StatChips from "../components/board/StatChips";
import EmptyState from "../components/states/EmptyState";
import ErrorState from "../components/states/ErrorState";
import Skeleton from "../components/states/Skeleton";
import { useSlip, useSlipDispatch } from "../slip/slipContext";

const grid = "grid grid-cols-1 gap-3 tablet:grid-cols-2 desktop:grid-cols-3";

export default function BoardPage() {
  // The stat filter lives in the address (/?stat=rebounds), so it survives a refresh.
  const [params, setParams] = useSearchParams();
  const statParam = params.get("stat");
  const stat = isStat(statParam) ? statParam : null;

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useProjections(stat);

  const { picks } = useSlip();
  const dispatch = useSlipDispatch();

  function lines() {
    if (isPending) {
      return (
        <div role="status" aria-label="Loading lines" className={grid}>
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      );
    }

    if (isError) {
      return <ErrorState error={error} onRetry={() => refetch()} />;
    }

    if (data.projections.length === 0) {
      return stat ? (
        <EmptyState
          title="No open lines for this stat"
          action={{ label: "Show all stats", onClick: () => setParams({}) }}
        />
      ) : (
        <EmptyState
          title="No open lines right now"
          body="New lines show up before each game."
        />
      );
    }

    return (
      <ul
        aria-label="Lines"
        // Old cards stay, faded, while a new filter loads.
        aria-busy={isPlaceholderData}
        className={clsx(grid, isPlaceholderData && "opacity-60")}
      >
        {data.projections.map((projection) => (
          <li key={projection.id}>
            <ProjectionCard
              projection={projection}
              pick={
                picks.find((pick) => pick.projection.id === projection.id)
                  ?.direction
              }
              onPick={(direction) =>
                dispatch(
                  direction
                    ? { type: "pick", projection, direction }
                    : { type: "remove", projectionId: projection.id },
                )
              }
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">Board</h1>
      <SportTabs />
      <StatChips
        selected={stat}
        onSelect={(next) => setParams(next ? { stat: next } : {})}
      />
      {lines()}
    </div>
  );
}
