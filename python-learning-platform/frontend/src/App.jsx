import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CourseList from './components/CourseList';
import CourseDetail from './components/CourseDetail';
import LessonViewer from './components/LessonViewer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <a href="/" className="text-xl font-bold text-blue-600">
                Python Learning Platform
              </a>
              <div className="flex space-x-4">
                <a
                  href="/courses"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Courses
                </a>
                <a
                  href="/profile"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Profile
                </a>
              </div>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<CourseList />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/course/:courseId" element={<CourseDetail />} />
            <Route
              path="/course/:courseId/lesson/:lessonId"
              element={<LessonViewer />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
