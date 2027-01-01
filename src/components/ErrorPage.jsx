import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError(); // gets the error details

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f8fafc] px-4 text-center">
      <h1 className="text-8xl font-bold text-[#244d3f]">
        {error.status || "Oops!"}
      </h1>
      <h2 className="text-2xl font-semibold text-[#1f2937]">
        {error.status === 404 ? "Page not found" : "Something went wrong"}
      </h2>
      <p className="text-slate-500">{error.statusText || error.message}</p>

      <Link to="/" className="rounded-lg bg-[#244d3f] px-6 py-3 text-white">
        Go Back Home
      </Link>
    </div>
  );
};

export default ErrorPage;