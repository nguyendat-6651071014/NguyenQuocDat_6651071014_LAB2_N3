import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer id="about" className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-white">
            Edu<span className="text-emerald-400">Learn</span>
          </h2>
          <p className="max-w-sm leading-7 text-gray-400">
            Nền tảng học trực tuyến giúp bạn tiếp cận kiến thức,
            phát triển kỹ năng và xây dựng tương lai.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Liên kết</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-emerald-400">Trang chủ</Link></li>
            <li><Link to="/#courses" className="hover:text-emerald-400">Khóa học</Link></li>
            <li><Link to="/#about" className="hover:text-emerald-400">Giới thiệu</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Thông tin bài tập</h3>
          <p className="mb-2">Dự án: EduLearn</p>
          <p className="mb-2">MSSV: 6651071014</p>
          <p>Chủ đề: Nền tảng học trực tuyến</p>
        </div>
      </div>

      <div className="border-t border-gray-800 px-4 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} EduLearn. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
