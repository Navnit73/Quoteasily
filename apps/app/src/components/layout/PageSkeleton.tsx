import { Skeleton } from "@/components/ui/skeleton";
import { CONTAINER } from "./Page";
import { cn } from "@/lib/utils";

// Loading states mirror the real page layout, so nothing jumps when the data arrives.

function Title() {
  return (
    <div className={cn(CONTAINER, "pt-6 md:pt-8")}>
      <Skeleton className="h-7 w-40 md:h-8" />
      <Skeleton className="mt-2 h-4 w-64 max-w-full" />
    </div>
  );
}

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <Title />
      <div className={cn(CONTAINER, "flex flex-col gap-4 py-6 md:pb-8")}>
        <Skeleton className="h-11 w-full rounded-lg" />
        <div className="divide-y overflow-hidden rounded-xl border bg-card">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex items-center justify-between gap-3 px-4 py-4">
              <div className="flex-1 space-y-2"><Skeleton className="h-4 w-1/3" /><Skeleton className="h-3 w-1/2" /></div>
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <Title />
      <div className={cn(CONTAINER, "flex flex-col gap-4 py-6 md:pb-8")}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Skeleton className="col-span-2 h-52 rounded-xl lg:row-span-2 lg:h-auto" />
          {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
        <div className="grid gap-4 md:grid-cols-[2fr_3fr]">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function BuilderSkeleton() {
  return (
    <div role="status" aria-label="Loading quote" className="flex min-h-dvh flex-col">
      <div className="flex h-14 items-center gap-3 border-b bg-card px-4"><Skeleton className="size-8" /><Skeleton className="h-4 w-32" /></div>
      <div className="mx-auto w-full max-w-3xl space-y-4 px-3 py-4 md:px-6">
        <Skeleton className="h-14 w-full rounded-xl" />
        <Skeleton className="h-11 w-full rounded-lg" />
        {Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
      </div>
    </div>
  );
}
