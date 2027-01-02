import { useContext } from "react";
import { LuMessageSquareMore, LuPhoneCall, LuVideo } from "react-icons/lu";
import {
  RiArchiveLine,
  RiDeleteBinLine,
  RiNotificationSnoozeLine,
} from "react-icons/ri";
import { useLoaderData, useParams } from "react-router";
import { TimelineContex } from "../context/TimelineContex";

// const friendsPromise = fetch("/friends.json").then((res) => res.json());

const FriendDetails = () => {
  // const friends = use(friendsPromise);
  const friends = useLoaderData();
  const { ID } = useParams();

  const theFriend = friends.find((frind) => frind.id === Number(ID));

  const {
    name,
    days_since_contact,
    picture,
    goal,
    email,
    status,
    next_due_date,
  } = theFriend;

  const { handleCallFriend, handleTextFriend, handleVideoFriend } =
    useContext(TimelineContex);

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-16">
      <div className=" grid items-start gap-6 lg:grid-cols-[355px_1fr]">
        {/* Left side */}
        <div className="space-y-4">
          <div className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm">
            <img
              src={picture}
              alt={name}
              className="h-20 w-20 rounded-full object-cover"
            />
            <h2 className="mt-3 text-xl font-semibold text-[#1f2937]">
              {name}
            </h2>
            <span className="badge mt-2 h-6 rounded-full border-none bg-[#ef4444] px-2 text-xs font-medium text-white">
              {status}
            </span>
            <span className="badge mt-2 h-6 rounded-full border-none bg-[#cbfadb] px-2 text-xs font-medium text-[#244d3f]">
              FAMILY
            </span>
            <p className="mt-3 text-base italic text-[#64748b]">
              Former colleague, great mentor
            </p>
            <p className="mt-1 text-sm text-[#64748b]">Preferred: {email}</p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              className="btn h-[54px] w-full border border-[#e9e9e9] bg-white text-base font-medium text-[#1f2937] shadow-none"
            >
              <RiNotificationSnoozeLine className="h-5 w-5" />
              Snooze 2 Weeks
            </button>
            <button
              type="button"
              className="btn h-[54px] w-full border border-[#e9e9e9] bg-white text-base font-medium text-[#1f2937] shadow-none"
            >
              <RiArchiveLine className="h-5 w-5" />
              Archive
            </button>
            <button
              type="button"
              className="btn h-[54px] w-full border border-[#e9e9e9] bg-white text-base font-medium text-[#ef4444] shadow-none"
            >
              <RiDeleteBinLine className="h-5 w-5" />
              Delete
            </button>
          </div>
        </div>

        {/* Right side */}
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex h-[136px] flex-col items-center justify-center gap-2 rounded-lg bg-white shadow-sm">
              <h3 className="text-3xl font-semibold text-[#244d3f]">
                {days_since_contact}
              </h3>
              <p className="text-lg text-[#64748b]">Days Since Contact</p>
            </div>
            <div className="flex h-[136px] flex-col items-center justify-center gap-2 rounded-lg bg-white shadow-sm">
              <h3 className="text-3xl font-semibold text-[#244d3f]">{goal}</h3>
              <p className="text-lg text-[#64748b]">Goal </p>
            </div>
            <div className="flex h-[136px] flex-col items-center justify-center gap-2 rounded-lg bg-white shadow-sm">
              <h3 className="text-3xl font-semibold text-[#244d3f]">
                {next_due_date}
              </h3>
              <p className="text-lg text-[#64748b]">Next Due</p>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium text-[#244d3f]">
                Relationship Goal
              </h3>
              <button
                type="button"
                className="btn btn-sm border border-[#e9e9e9] bg-[#f8fafc] px-4 text-[#1f2937] shadow-none"
              >
                Edit
              </button>
            </div>
            <p className="mt-4 text-lg text-[#64748b]">
              Connect every{" "}
              <span className="font-bold text-[#1f2937]">30 days</span>
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl font-medium text-[#244d3f]">
              Quick Check-In
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <button
                onClick={() => handleCallFriend(theFriend)}
                type="button"
                className="btn h-24 flex-col gap-2 border border-[#e9e9e9] bg-[#f8fafc] text-lg font-normal text-[#1f2937] shadow-none"
              >
                <LuPhoneCall className="h-7 w-7" />
                Call
              </button>
              <button
                onClick={() => handleTextFriend(theFriend)}
                type="button"
                className="btn h-24 flex-col gap-2 border border-[#e9e9e9] bg-[#f8fafc] text-lg font-normal text-[#1f2937] shadow-none"
              >
                <LuMessageSquareMore className="h-7 w-7" />
                Text
              </button>
              <button
                onClick={() => handleVideoFriend(theFriend)}
                type="button"
                className="btn h-24 flex-col gap-2 border border-[#e9e9e9] bg-[#f8fafc] text-lg font-normal text-[#1f2937] shadow-none"
              >
                <LuVideo className="h-7 w-7" />
                Video
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendDetails;
