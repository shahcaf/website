import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeModule, setActiveModule] = useState(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`/api/courses/${courseId}`);
        setCourse(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load course');
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (error) return (
    <div className="text-center text-red-600 p-4">
      {error}
    </div>
  );

  if (!course) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link
          to="/courses"
          className="text-blue-600 hover:text-blue-800 flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Courses
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
          <p className="text-gray-600 mb-6">{course.description}</p>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Module navigation */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-semibold mb-4">Modules</h2>
              <nav className="space-y-2">
                {course.modules?.map((module, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveModule(index)}
                    className={`w-full text-left px-4 py-2 rounded ${
                      activeModule === index
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {module.title}
                  </button>
                ))}
              </nav>
            </div>

            {/* Lesson list */}
            <div className="lg:col-span-3">
              <h2 className="text-xl font-semibold mb-4">
                {course.modules?.[activeModule]?.title} - Lessons
              </h2>
              <div className="space-y-4">
                {course.modules?.[activeModule]?.lessons.map((lesson, index) => (
                  <Link
                    key={index}
                    to={`/course/${courseId}/lesson/${lesson.id}`}
                    className="block p-4 border rounded hover:border-blue-500 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">{lesson.title}</h3>
                      <span className="text-sm text-gray-500">
                        {index + 1} of {course.modules[activeModule].lessons.length}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
