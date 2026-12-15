import { useMemo, useState, useCallback } from 'react';
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CourseCard from '../components/CourseCard';
import CourseForm from '../components/CourseForm';
import Toast, { type ToastType } from '../components/Toast';
import type { Course } from '../data/courses';
import { useCourses } from '../hooks/useCourses';

interface SortableCourseProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: number) => void;
}

function SortableCourse({
  course,
  onEdit,
  onDelete,
}: SortableCourseProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: course.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Kéo để sắp xếp khóa học ${course.title}`}
        className="absolute right-3 top-3 z-10 cursor-grab rounded-lg bg-white/95 px-3 py-2 text-gray-600 shadow active:cursor-grabbing"
      >
        ⠿
      </button>

      <CourseCard
        course={course}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}

export default function HomePage() {
  const {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    reorderCourses,
  } = useCourses();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  const categories = useMemo(
    () => ['Tất cả', ...new Set(courses.map((course) => course.category))],
    [courses],
  );

  const filteredCourses = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(keyword) ||
        course.instructor.toLowerCase().includes(keyword) ||
        course.category.toLowerCase().includes(keyword);

      const matchesCategory =
        category === 'Tất cả' || course.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [courses, search, category]);

  const closeToast = useCallback(() => setToast(null), []);

  const openAddForm = () => {
    setEditingCourse(null);
    setShowForm(true);
  };

  const openEditForm = (course: Course) => {
    setEditingCourse(course);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingCourse(null);
  };

  const handleSave = (courseData: Omit<Course, 'id'>) => {
    if (editingCourse) {
      updateCourse({ ...courseData, id: editingCourse.id });
      setToast({ message: 'Đã cập nhật khóa học!', type: 'success' });
    } else {
      addCourse(courseData);
      setToast({ message: 'Đã thêm khóa học mới!', type: 'success' });
    }

    closeForm();
  };

  const handleDelete = (id: number) => {
    const course = courses.find((item) => item.id === id);

    if (!course) return;

    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa khóa học "${course.title}" không?`,
    );

    if (!confirmed) return;

    deleteCourse(id);
    setToast({ message: 'Đã xóa khóa học!', type: 'success' });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      reorderCourses(Number(active.id), Number(over.id));
      setToast({ message: 'Đã thay đổi thứ tự khóa học!', type: 'info' });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-emerald-700 to-emerald-500 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-100">
            EduLearn · MSSV 6651071014
          </p>

          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Khám phá tri thức, kiến tạo tương lai
          </h1>

          <p className="mt-5 max-w-2xl text-base text-emerald-50 sm:text-lg">
            Học mọi lúc, mọi nơi với thư viện khóa học trực tuyến đa dạng.
            Bắt đầu hành trình phát triển kỹ năng của bạn ngay hôm nay.
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <div>
              <p className="text-2xl font-bold">{courses.length}+</p>
              <p className="text-emerald-100">Khóa học</p>
            </div>
            <div>
              <p className="text-2xl font-bold">4.8/5</p>
              <p className="text-emerald-100">Đánh giá trung bình</p>
            </div>
            <div>
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-emerald-100">Học tập linh hoạt</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-emerald-700">
              THƯ VIỆN HỌC TẬP
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Khóa học nổi bật
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Tìm kiếm và quản lý các khóa học của bạn.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            + Thêm khóa học
          </button>
        </div>

        <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-[1fr_240px]">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Tìm theo tên khóa học, giảng viên..."
            aria-label="Tìm kiếm khóa học"
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Lọc theo danh mục"
            className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-gray-600">
            Tìm thấy <strong>{filteredCourses.length}</strong> khóa học
          </p>
          <p className="text-xs text-gray-400">
            Giữ biểu tượng ⠿ để kéo thả sắp xếp
          </p>
        </div>

        {filteredCourses.length > 0 ? (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={filteredCourses.map((course) => course.id)}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredCourses.map((course) => (
                  <SortableCourse
                    key={course.id}
                    course={course}
                    onEdit={openEditForm}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <p className="text-lg font-semibold text-gray-700">
              Không tìm thấy khóa học
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Hãy thử từ khóa khác hoặc chọn danh mục khác.
            </p>
          </div>
        )}
      </section>

      {showForm && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-form-title"
            className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <h2
              id="course-form-title"
              className="mb-6 text-xl font-bold text-gray-900"
            >
              {editingCourse ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
            </h2>

            <CourseForm
              initialCourse={editingCourse ?? undefined}
              onSubmit={handleSave}
              onCancel={closeForm}
            />
          </section>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </main>
  );
}
