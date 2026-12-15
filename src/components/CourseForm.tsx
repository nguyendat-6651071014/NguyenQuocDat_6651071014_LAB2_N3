
import { useState, type FormEvent } from 'react';
import type { Course } from '../data/courses';

interface CourseFormProps {
  initialCourse?: Course;
  onSubmit: (course: Omit<Course, 'id'>) => void;
  onCancel: () => void;
}

const emptyCourse: Omit<Course, 'id'> = {
  title: '',
  category: 'Lập trình Web',
  instructor: '',
  description: '',
  duration: '10 giờ',
  level: 'Cơ bản',
  price: 199000,
  rating: 5,
  students: 0,
  image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
};

export default function CourseForm({
  initialCourse,
  onSubmit,
  onCancel,
}: CourseFormProps) {
  const [form, setForm] = useState<Omit<Course, 'id'>>(() => {
    if (!initialCourse) return emptyCourse;

    const { id: _id, ...courseData } = initialCourse;
    return courseData;
  });

  const handleChange = (
    field: keyof Omit<Course, 'id'>,
    value: string | number,
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim() || !form.instructor.trim()) {
      return;
    }

    onSubmit({
      ...form,
      title: form.title.trim(),
      instructor: form.instructor.trim(),
      description: form.description.trim(),
    });
  };

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="course-title" className="mb-1 block text-sm font-semibold">
          Tên khóa học *
        </label>
        <input
          id="course-title"
          className={inputClass}
          value={form.title}
          onChange={(event) => handleChange('title', event.target.value)}
          required
          maxLength={100}
          placeholder="Nhập tên khóa học"
        />
      </div>

      <div>
        <label htmlFor="course-instructor" className="mb-1 block text-sm font-semibold">
          Giảng viên *
        </label>
        <input
          id="course-instructor"
          className={inputClass}
          value={form.instructor}
          onChange={(event) => handleChange('instructor', event.target.value)}
          required
          placeholder="Tên giảng viên"
        />
      </div>

      <div>
        <label htmlFor="course-category" className="mb-1 block text-sm font-semibold">
          Danh mục
        </label>
        <select
          id="course-category"
          className={inputClass}
          value={form.category}
          onChange={(event) => handleChange('category', event.target.value)}
        >
          {[
            'Lập trình Web',
            'Lập trình',
            'Cơ sở dữ liệu',
            'Thiết kế',
            'Marketing',
            'Tin học văn phòng',
            'Trí tuệ nhân tạo',
            'Công cụ lập trình',
          ].map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="course-description" className="mb-1 block text-sm font-semibold">
          Mô tả
        </label>
        <textarea
          id="course-description"
          className={inputClass}
          rows={3}
          value={form.description}
          onChange={(event) => handleChange('description', event.target.value)}
          placeholder="Mô tả nội dung khóa học"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="course-duration" className="mb-1 block text-sm font-semibold">
            Thời lượng
          </label>
          <input
            id="course-duration"
            className={inputClass}
            value={form.duration}
            onChange={(event) => handleChange('duration', event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="course-level" className="mb-1 block text-sm font-semibold">
            Trình độ
          </label>
          <select
            id="course-level"
            className={inputClass}
            value={form.level}
            onChange={(event) => handleChange('level', event.target.value)}
          >
            <option value="Cơ bản">Cơ bản</option>
            <option value="Trung cấp">Trung cấp</option>
            <option value="Nâng cao">Nâng cao</option>
          </select>
        </div>

        <div>
          <label htmlFor="course-price" className="mb-1 block text-sm font-semibold">
            Giá khóa học (VNĐ)
          </label>
          <input
            id="course-price"
            type="number"
            min={0}
            className={inputClass}
            value={form.price}
            onChange={(event) => handleChange('price', Number(event.target.value))}
          />
        </div>

        <div>
          <label htmlFor="course-image" className="mb-1 block text-sm font-semibold">
            Đường dẫn hình ảnh
          </label>
          <input
            id="course-image"
            type="url"
            className={inputClass}
            value={form.image}
            onChange={(event) => handleChange('image', event.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 hover:bg-gray-50"
        >
          Hủy
        </button>

        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700"
        >
          {initialCourse ? 'Lưu thay đổi' : 'Thêm khóa học'}
        </button>
      </div>
    </form>
  );
}
