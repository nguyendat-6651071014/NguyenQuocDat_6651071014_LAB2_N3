import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCourses } from '../hooks/useCourses';

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses } = useCourses();

  const course = courses.find((item) => item.id === Number(id));

  if (!course) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Không tìm thấy khóa học
        </h1>
        <p className="mt-3 text-gray-500">
          Khóa học có thể đã bị xóa hoặc đường dẫn không chính xác.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Quay về danh sách khóa học
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 font-semibold text-emerald-700 hover:text-emerald-900"
        >
          ← Quay lại
        </button>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img
              src={course.image}
              alt={`Hình minh họa ${course.title}`}
              className="h-64 w-full object-cover sm:h-96"
            />

            <div className="p-6 sm:p-8">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                {course.category}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
                {course.title}
              </h1>

              <p className="mt-4 leading-7 text-gray-600">
                {course.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Giảng viên</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {course.instructor}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Thời lượng</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {course.duration}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Trình độ</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {course.level}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Đánh giá</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    ★ {course.rating}/5
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Học viên</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {course.students.toLocaleString('vi-VN')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">
              HỌC PHÍ KHÓA HỌC
            </p>

            <p className="mt-2 text-3xl font-extrabold text-emerald-700">
              {course.price.toLocaleString('vi-VN')}đ
            </p>

            <div className="my-6 border-t border-gray-100" />

            <h2 className="font-bold text-gray-900">
              Bạn sẽ nhận được
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>✓ Nội dung học tập có hệ thống</li>
              <li>✓ Học trực tuyến linh hoạt</li>
              <li>✓ Phù hợp với trình độ {course.level.toLowerCase()}</li>
              <li>✓ Tự học theo tiến độ cá nhân</li>
            </ul>

            <button
              type="button"
              onClick={() => window.alert('Bạn đã đăng ký quan tâm khóa học!')}
              className="mt-7 w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700"
            >
              Đăng ký học ngay
            </button>

            <Link
              to="/"
              className="mt-3 block text-center text-sm font-semibold text-emerald-700 hover:underline"
            >
              Xem khóa học khác
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
