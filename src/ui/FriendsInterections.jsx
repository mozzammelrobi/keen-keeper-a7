const stats = [
  { value: 10, label: "Total Friends" },
  { value: 3, label: "On Track" },
  { value: 6, label: "Need Attention" },
  { value: 12, label: "Interactions This Month" },
];

const FriendsInterections = () => {
  return (
    <div className="">
      <div className="grid grid-cols-2 gap-6 border-b border-[#e9e9e9] pb-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card bg-white shadow-sm">
            <div className="card-body items-center justify-center gap-2 p-8 text-center">
              <h2 className="text-3xl font-semibold text-[#244d3f]">
                {stat.value}
              </h2>
              <p className="text-lg text-[#64748b]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FriendsInterections;
