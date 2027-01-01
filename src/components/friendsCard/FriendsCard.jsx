import { Link } from "react-router";

const FriendsCard = ({ friend }) => {
  const { id, name, days_since_contact, status,picture } = friend;
  return (
    <Link
      to={`/friendDetails/${id}`}
      className="card w-full max-w-64.5 rounded-lg bg-white shadow-md"
    >
      <div className="card-body items-center gap-0 p-6 text-center">
        <img
          src={picture}
          alt={name}
          className="h-20 w-20 rounded-full object-cover"
        />

        <h3 className="mt-3 text-xl font-semibold text-[#1f2937]">{name}</h3>

        <p className="mt-2 text-xs text-[#64748b]">{days_since_contact}d ago</p>

        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <span className="badge h-6 rounded-full border-none bg-[#cbfadb] px-2 text-xs font-medium text-[#244d3f]">
            WORK
          </span>
        </div>

        <span className="badge mt-2 h-6 rounded-full border-none bg-[#efad44] px-2 text-xs font-medium text-white">
          {status}
        </span>
      </div>
    </Link>
  );
};

export default FriendsCard;
