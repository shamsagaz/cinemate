import { Link, NavLink, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const queryTerm = new FormData(form).get("search")?.toString() ?? "";

    if (!queryTerm.trim()) return;

  form.reset();

    navigate(`/search?q=${encodeURIComponent(queryTerm)}`);
  }

  return (
    <header>
      <div
        style={{
          background:
            'linear-gradient(90deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%)',
        }}
        className="border-b border-indigo-700 text-white shadow-lg"
      >
        <div className="mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="m-0 text-2xl font-bold text-white">Taskmate</h1>
          <nav aria-label="Main navigation" className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Home
            </Link>
            <Link
              to="/movies/popular"
              className="rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Popular
            </Link>
            <Link
              to="/movies/top"
              className="rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Top Rated
            </Link>
            <Link
              to="/movies/upcoming"
              className="rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Upcoming
            </Link>

            <form onSubmit={handleSubmit}>
                  <input type="text" id="search-navbar" name="search" className="block p-2 pl-10 w-full text-gray-900 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search..." autoComplete="off" />
                </form>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
