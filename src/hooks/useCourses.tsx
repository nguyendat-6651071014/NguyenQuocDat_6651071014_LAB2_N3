import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { initialCourses, type Course } from '../data/courses';

interface CoursesContextValue {
  courses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: number) => void;
  reorderCourses: (activeId: number, overId: number) => void;
  getCourse: (id: number) => Course | undefined;
}

const CoursesContext = createContext<CoursesContextValue | undefined>(
  undefined,
);

const STORAGE_KEY = 'edulearn_courses_6651071014';

function loadCourses(): Course[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed as Course[];
      }
    }
  } catch {
    // Sử dụng dữ liệu mặc định nếu dữ liệu lưu bị lỗi.
  }

  return initialCourses;
}

interface CoursesProviderProps {
  children: ReactNode;
}

export function CoursesProvider({ children }: CoursesProviderProps) {
  const [courses, setCourses] = useState<Course[]>(loadCourses);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const addCourse = (course: Omit<Course, 'id'>) => {
    setCourses((current) => {
      const nextId = Math.max(0, ...current.map((item) => item.id)) + 1;
      return [...current, { ...course, id: nextId }];
    });
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses((current) =>
      current.map((course) =>
        course.id === updatedCourse.id ? updatedCourse : course,
      ),
    );
  };

  const deleteCourse = (id: number) => {
    setCourses((current) => current.filter((course) => course.id !== id));
  };

  const reorderCourses = (activeId: number, overId: number) => {
    setCourses((current) => {
      const oldIndex = current.findIndex((course) => course.id === activeId);
      const newIndex = current.findIndex((course) => course.id === overId);

      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
        return current;
      }

      const reordered = [...current];
      const [movedCourse] = reordered.splice(oldIndex, 1);

      if (!movedCourse) return current;

      reordered.splice(newIndex, 0, movedCourse);
      return reordered;
    });
  };

  const getCourse = (id: number) =>
    courses.find((course) => course.id === id);

  const value: CoursesContextValue = {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    reorderCourses,
    getCourse,
  };

  return (
    <CoursesContext.Provider value={value}>
      {children}
    </CoursesContext.Provider>
  );
}

export function useCourses(): CoursesContextValue {
  const context = useContext(CoursesContext);

  if (!context) {
    throw new Error('useCourses phải được sử dụng bên trong CoursesProvider');
  }

  return context;
}
