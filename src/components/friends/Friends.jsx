// import { use } from "react";
import FriendsCard from "../friendsCard/FriendsCard";
import { useLoaderData } from "react-router";

// const friendsPromise = fetch("/friends.json").then((res) => res.json());

const Friends = () => {
  // const friends = use(friendsPromise);
  const friends  = useLoaderData()

  // console.log(friends);
  return (
    <div>
      <div className="grid grid-cols-4 gap-4">
        {friends.map((friend) => (
          <FriendsCard key={friend.id} friend={friend}></FriendsCard>
        ))}
      </div>
    </div>
  );
};

export default Friends;
