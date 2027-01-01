import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const TimelineContex = createContext();

const TimelineProvider = ({ children }) => {
  const [timeline, setTimeline] = useState([]);

  const handleCallFriend = (theFriend) => {
    // console.log('the friend ',theFriend,typeof theFriend);
    const addItem = { ...theFriend, type: "call" };
    setTimeline([...timeline, addItem]);
    toast.success(`Call with ${theFriend.name} added to timeline`);
  };

  const handleTextFriend = (theFriend) => {
    setTimeline([...timeline, { ...theFriend, type: "text" }]);
    toast.success(`Text with ${theFriend.name} added to timeline`);
  };

  const handleVideoFriend = (theFriend) => {
    setTimeline([...timeline, { ...theFriend, type: "video" }]);
    toast.success(`Video call with ${theFriend.name} added to timeline`);
  };

  const data = {
    handleCallFriend,
    handleTextFriend,
    handleVideoFriend,
    timeline,
  };
  return (
    <TimelineContex.Provider value={data}>{children}</TimelineContex.Provider>
  );
};

export default TimelineProvider;
