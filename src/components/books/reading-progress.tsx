import { calculateReadingProgress } from "@/lib/utils";

type ReadingProgressProps = {
  currentPage: number;
  totalPages: number | null;
};

export function ReadingProgress({
  currentPage,
  totalPages,
}: ReadingProgressProps) {
  const progress = calculateReadingProgress(currentPage, totalPages);

  if (!totalPages) {
    return (
      <p className="text-sm text-slate-500">
        Progress halaman belum tersedia.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
        <span>
          {currentPage}/{totalPages} halaman
        </span>
        <span>{progress}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}