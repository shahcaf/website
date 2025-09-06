import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const courses = [
    {
      id: 'python',
      title: 'Python',
      description: 'Learn Python from basics to advanced concepts',
      level: 'Beginner to Advanced',
    },
    {
      id: 'javascript',
      title: 'JavaScript',
      description: 'Master JavaScript and modern web development',
      level: 'Beginner to Advanced',
    },
    {
      id: 'html-css',
      title: 'HTML & CSS',
      description: 'Build beautiful and responsive websites',
      level: 'Beginner to Intermediate',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl lg:text-6xl/none">
                Learn to Code with Confidence
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                Interactive coding lessons, projects, and quizzes to help you master programming from the ground up.
              </p>
            </div>
            <div className="space-x-4">
              <Link href="/courses">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
                  Start Learning
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Featured Courses</h2>
              <p className="max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Start your coding journey with our hand-picked selection of courses
              </p>
            </div>
            <div className="grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card key={course.id} className="h-full transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription>{course.level}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{course.description}</p>
                    <Button variant="link" className="mt-4 p-0">
                      Start Learning →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid items-center gap-6">
            <div className="flex flex-col justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Learn With Us?</h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Our platform is designed to help you learn effectively and efficiently.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              {[
                {
                  title: 'Interactive Learning',
                  description: 'Practice coding directly in your browser with our built-in code editor and get instant feedback.',
                  icon: '💻',
                },
                {
                  title: 'Hands-on Projects',
                  description: 'Build real-world projects to apply what you\'ve learned and build your portfolio.',
                  icon: '🚀',
                },
                {
                  title: 'Track Your Progress',
                  description: 'Monitor your learning journey with detailed progress tracking and personalized recommendations.',
                  icon: '📊',
                },
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 text-center">
                  <div className="rounded-full bg-blue-100 p-4 text-3xl dark:bg-blue-900/50">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
