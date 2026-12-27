const Banner = () => {
  return (
    <section className=" px-4 pt-10 pb-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold leading-tight text-[#1f2937] md:text-5xl md:leading-[48px]">
          Friends to keep close in your life
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-6 text-[#64748b]">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>

        <button
          type="button"
          className="btn mt-8 h-11 min-h-11 rounded-md border-none bg-[#244d3f] px-4 font-semibold text-white shadow-none hover:bg-[#1b3b30]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add a Friend
        </button>
      </div>
    </section>
  );
};

export default Banner;
