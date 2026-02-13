const HighlightText = ({ text, highlight }) => {
  if (!highlight || !highlight.trim()) {
    return <span>{text}</span>;
  }

  const parts = text.split(new RegExp(`(${highlight})`, "gi"));

  return (
    <span>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-yellow-200 px-1 rounded">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

const JobCard = ({ job, searchTerm }) => {
  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      <h3 className="text-lg font-bold mb-2">
        <HighlightText text={job.title} highlight={searchTerm} />
      </h3>

      <p className="text-gray-600 mb-1">
        <strong>Company:</strong> {job.company}
      </p>

      <p className="text-gray-600 mb-1">
        <strong>Location:</strong> {job.location}
      </p>

      <p className="text-gray-600">
        <strong>Type:</strong> {job.type}
      </p>
    </div>
  );
};

export default JobCard;
