import React from "react";

export default function MovieCard({
  movie,
  onToggleCompare,
  onAdd,
  isCompared,
}) {
  return (
    <div className="flex gap-3 p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-20 h-28 object-cover rounded-md bg-gray-200"
      />
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {movie.year} • {movie.genre}
          </p>
        </div>

        <div className="flex gap-2 mt-3">
          <button
            onClick={onToggleCompare}
            className={`px-2 py-1 text-xs font-medium border rounded transition-colors ${
              isCompared
                ? "bg-amber-50 border-amber-200 text-amber-700"
                : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
            }`}
          >
            {isCompared ? "Remove" : "Compare"}
          </button>
          <button
            onClick={onAdd}
            className="px-3 py-1 text-xs font-medium rounded bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
