import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <p className="text-7xl font-extrabold text-emerald-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-500">
        The page you are looking for does not exist.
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

export default NotFoundPage;