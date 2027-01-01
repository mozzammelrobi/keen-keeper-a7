import { useContext } from "react";
import { TimelineContex } from "../context/TimelineContex";

const Timeline = () => {
  const { timeline } = useContext(TimelineContex);

  return (
    <div>
      <div className="mb-4 bg-[#f8fafc] px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold text-[#1f2937]">Timeline</h1>

          <select
            defaultValue=""
            className="mt-10 h-16 w-full max-w-100 cursor-pointer rounded-lg border border-gray-200 bg-transparent px-4 text-lg text-slate-500 shadow-sm outline-none focus:border-slate-400"
          >
            <option value="" disabled>
              Filter timeline
            </option>
            <option value="all">All</option>
            <option value="call">Call</option>
            <option value="text">Text</option>
            <option value="video">Video</option>
          </select>
        </div>
      </div>
      {/* card container  */}
      <div className="space-y-3">
        {/* ONE CARD  */}
        {timeline.map((friend, index) => (
          <div key={index} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-4 shadow-sm">
            <span className="text-3xl">
              {friend.type == "call"
                ? "📞"
                : friend.type == "text"
                  ? "💬"
                  : friend.type == "video"
                    ? "📹"
                    : "👥"}
            </span>

            <div>
              <p className="flex items-center gap-2">
                <span className="text-lg font-medium text-[#244d3f]">
                  {friend.type == "call"
                    ? "Call"
                    : friend.type == "text"
                      ? "Text"
                      : friend.type == "video"
                        ? "Video"
                        : "Meetup"}
                </span>
                <span className="text-slate-500">with {friend.name}</span>
              </p>
              <p className="text-sm text-slate-500">March 29, 2026</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
