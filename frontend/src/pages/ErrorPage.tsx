import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
      <p className="mt-2 text-slate-500">
        An unexpected error happened. Please try again.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-slate-900 px-8 py-3 font-medium text-white transition hover:bg-emerald-600"
      >
        Back to home
      </Link>
    </div>
  );
};

export default ErrorPage;