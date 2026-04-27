import React from "react";

export default function CompareView({ movies, clear }) {
  if (movies.length === 0)
    return (
      <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 w-full">
        <h3 className="font-semibold text-center dark:text-gray-100">
          Compare
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
          Select two movies to compare them side-by-side.
        </p>
      </div>
    );

  return (
    <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 w-full">
      <h3 className="font-semibold text-center dark:text-gray-100 mb-3">
        Comparison
      </h3>
      <div className="grid grid-cols-2 gap-4 items-start">
        {movies.map((m) => (
          <div key={m.id} className="text-center w-full">
            <img
              src={m.poster}
              alt={m.title}
              className="w-full h-48 object-cover rounded-md mx-auto bg-gray-100"
            />
            <h4 className="text-sm mt-2 font-medium dark:text-gray-200 line-clamp-1">
              {m.title}
            </h4>
            <div className="mt-1 space-y-1">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {m.year} • {m.genre}
              </p>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Rating: {m.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <button
          onClick={clear}
          className="px-4 py-1.5 text-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30 rounded-md hover:bg-red-100 transition-colors"
        >
          Clear Comparison
        </button>
      </div>
    </div>
  );
}
