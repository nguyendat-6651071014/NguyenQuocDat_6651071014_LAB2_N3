import { Link } from 'react-router-dom';
import { formatCurrency, formatNumber } from '../utils';
import type { Course } from '../data/courses';

export type { Course } from '../data/courses';

interface CourseCardProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: number) => void;
}

function CourseCard({
  course,
  onEdit,
  onDelete,
}: CourseCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img
        src={course.image}
        alt={`Hình minh họa khóa học ${course.title}`}
        className="h-44 w-full object-cover"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {course.category}
          </span>

          <span className="text-xs text-gray-500">
            {course.level}
          </span>
        </div>

        <h2 className="mb-3 text-xl font-bold text-gray-900">
          {course.title}
        </h2>

        <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">
          {course.description}
        </p>

        <div className="mb-4 space-y-2 text-sm text-gray-500">
          <p>Giảng viên: {course.instructor}</p>
          <p>Thời lượng: {course.duration}</p>
          <p>Đánh giá: ⭐ {course.rating}</p>
          <p>Số học viên: {formatNumber(course.students)}</p>
        </div>

        <div className="mt-auto border-t border-gray-100 pt-4">
          <p className="mb-4 text-xl font-bold text-emerald-600">
            {formatCurrency(course.price)}
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              to={`/item/${course.id}`}
              className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Xem chi tiết
            </Link>

            <button
              type="button"
              onClick={() => onEdit(course)}
              aria-label={`Sửa khóa học ${course.title}`}
              className="rounded-lg border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              Sửa
            </button>

            <button
              type="button"
              onClick={() => onDelete(course.id)}
              aria-label={`Xóa khóa học ${course.title}`}
              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
            >
              Xóa
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
