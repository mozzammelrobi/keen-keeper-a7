import Banner from "../components/Banner";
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
    </div>
  );
};

export default Home;
