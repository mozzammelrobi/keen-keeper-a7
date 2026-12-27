import Banner from "../components/Banner";
import Friends from "../components/friends/Friends";
import FriendsInterections from "../ui/FriendsInterections";

const Home = () => {
  return (
    <div>
      <div>
        <Banner />
      </div>
      <div className="mt-10">
        <FriendsInterections />
      </div>

      <Friends />
    </div>
  );
};

export default Home;
