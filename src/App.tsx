
import { Link, Route, Routes } from 'react-router-dom';
import { CoursesProvider } from './hooks/useCourses';
import HomePage from './pages/HomePage';
import CourseDetailPage from './pages/CourseDetailPage';

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-xl font-black text-white">
            E
          </span>
          <span className="text-xl font-extrabold tracking-tight text-gray-900">
            Edu<span className="text-emerald-600">Learn</span>
          </span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-semibold text-gray-600">
          <Link to="/" className="transition hover:text-emerald-600">
            Trang chủ
          </Link>
          <Link
            to="/"
            className="hidden transition hover:text-emerald-600 sm:block"
          >
            Khóa học
          </Link>
          <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
            MSSV: 6651071014
          </span>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-12 bg-gray-900 px-5 py-10 text-gray-300">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row">
        <div>
          <p className="text-xl font-extrabold text-white">
            Edu<span className="text-emerald-400">Learn</span>
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">
            Nền tảng học trực tuyến giúp bạn tiếp cận tri thức và phát triển
            kỹ năng mọi lúc, mọi nơi.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-bold text-white">Thông tin dự án</p>
          <p className="mt-2">LAB2 - N3</p>
          <p>MSSV: 6651071014</p>
          <p className="mt-2 text-gray-500">
            © 2026 EduLearn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-7xl font-black text-emerald-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900">
        Trang không tồn tại
      </h1>
      <p className="mt-2 text-gray-500">
        Đường dẫn bạn truy cập không hợp lệ.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
      >
        Về trang chủ
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <CoursesProvider>
      <div className="flex min-h-screen flex-col">
        <Header />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/item/:id" element={<CourseDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </CoursesProvider>
  );
}

     
