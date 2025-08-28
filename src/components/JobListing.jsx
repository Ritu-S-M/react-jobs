import { Link } from "react-router-dom";
import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";

const JobListing = ({ job }) => {
  let description = job.description;

  const [showFullDescription, setShowFullDescription] = useState(false);
  if (!showFullDescription) {
    description = description.substring(0, 91) + "...";
  }
  if (showFullDescription) {
    description = job.description;
  }
  return (
    <div className="bg-white rounded-xl shadow-md relative h-full flex flex-col">
      <div className="p-4 flex flex-col flex-grow">
        {/* Job Type and Title */}
        <div className="mb-6">
          <div className="text-gray-600 mb-2">{job.type}</div>
          <h3 className="text-xl font-bold">{job.title}</h3>
        </div>

        {/* Description and More Button */}
        <div className="mb-2">{description}</div>
        <button
          onClick={() => setShowFullDescription((prev) => !prev)}
          className="text-indigo-500 mb-5 hover:text-indigo-600 text-sm text-left"
        >
          {showFullDescription ? "Less" : "More"}
        </button>

        {/* Spacer to push bottom section down */}
        <div className="flex-grow"></div>

        {/* Bottom Fixed Section */}
        <div className="pt-4">
          <h3 className="text-indigo-500 mb-4">{job.salary} / Year</h3>
          <div className="border-t border-gray-200 mb-4"></div>
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="text-orange-700 mb-3">
              <FaMapMarker className="inline-block mr-1 mb-1" />
              {job.location}
            </div>
            <Link
              to={`/jobs/${job.id}`}
              className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListing;
