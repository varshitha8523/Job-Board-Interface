import { useState, useMemo } from "react";
import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";

const INITIAL_FILTERS = {
  searchTerm: "",
  locationType: "All",
  jobType: "All",
  sortBy: "none",
};

const App = () => {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const filteredAndSortedJobs = useMemo(() => {
    let result = jobs.filter((job) => {
      const matchesSearch = job.title
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase());

      const matchesLocation =
        filters.locationType === "All" ||
        job.location === filters.locationType;

      const matchesType =
        filters.jobType === "All" ||
        job.type === filters.jobType;

      return matchesSearch && matchesLocation && matchesType;
    });

    if (filters.sortBy === "alphabetical") {
      result = [...result].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }, [filters]);

  const handleFilterChange = (updates) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const handleClear = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-indigo-900 text-white py-16 text-center">
        <h1 className="text-5xl md:text-5xl font-bold mb-4">
          ProHire Job Portal
        </h1>
        <p className="text-indigo-200 max-w-xl mx-auto">
          Browse  hand-picked jobs from top companies.
        </p>
      </header>

      {/* Filters */}
      <Filters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClear={handleClear}
      />

      {/* Main */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">
          {filteredAndSortedJobs.length}{" "}
          {filteredAndSortedJobs.length === 1 ? "Job" : "Jobs"} Available
        </h2>

        {filteredAndSortedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                searchTerm={filters.searchTerm}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold mb-4">
              No matching jobs found
            </h3>
            <button
              onClick={handleClear}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm">
         ProHire Job Portal
      </footer>
    </div>
  );
};

export default App;
