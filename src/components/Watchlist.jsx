import React from "react";

export default function Watchlist({ items, remove, clear }) {
  return (
    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg dark:text-gray-100">Watchlist</h3>
        {items.length > 0 && (
          <button
            onClick={clear}
            className="text-xs text-red-500 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your list is empty.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((m) => (
            <li key={m.id} className="flex items-center gap-3 group">
              <img
                src={m.poster}
                alt={m.title}
                className="w-10 h-14 object-cover rounded shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm dark:text-gray-200 truncate">
                  {m.title}
                </div>
                <button
                  onClick={() => remove(m.id)}
                  className="text-[11px] text-gray-400 hover:text-red-500 transition-colors uppercase tracking-wider font-bold"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
