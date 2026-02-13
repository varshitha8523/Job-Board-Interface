const Filters = ({ filters, onFilterChange, onClear }) => {
  return (
    <div className="bg-white shadow-md p-6 -mt-10 relative z-10 max-w-6xl mx-auto rounded-xl">
      <div className="flex flex-col md:flex-row gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="Search by job title..."
          value={filters.searchTerm}
          onChange={(e) =>
            onFilterChange({ searchTerm: e.target.value })
          }
          className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Location */}
        <select
          value={filters.locationType}
          onChange={(e) =>
            onFilterChange({ locationType: e.target.value })
          }
          className="px-4 py-3 border rounded-lg"
        >
          <option value="All">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="On-site">On-site</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        {/* Job Type */}
        <select
          value={filters.jobType}
          onChange={(e) =>
            onFilterChange({ jobType: e.target.value })
          }
          className="px-4 py-3 border rounded-lg"
        >
          <option value="All">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>

        {/* Sort */}
        <button
          onClick={() =>
            onFilterChange({
              sortBy:
                filters.sortBy === "alphabetical"
                  ? "none"
                  : "alphabetical",
            })
          }
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Sort
        </button>

        {/* Reset */}
        <button
          onClick={onClear}
          className="px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Filters;
