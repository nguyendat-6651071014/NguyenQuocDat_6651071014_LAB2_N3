import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-xl font-bold text-white">
            E
          </span>
          <span className="text-2xl font-bold text-gray-900">
            Edu<span className="text-emerald-600">Learn</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Điều hướng chính"
        >
          <Link to="/" className="font-medium text-gray-700 hover:text-emerald-600">
            Trang chủ
          </Link>
          <Link to="/#courses" className="font-medium text-gray-700 hover:text-emerald-600">
            Khóa học
          </Link>
          <Link to="/#about" className="font-medium text-gray-700 hover:text-emerald-600">
            Giới thiệu
          </Link>
        </nav>

        <Link
          to="/#courses"
          className="rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white hover:bg-emerald-700"
        >
          Học ngay
        </Link>
      </div>
    </header>
  );
}

export default Header;
