import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Flame,
  Clock,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Award,
} from 'lucide-react';
import { courses, assignments, studentProgress } from '@/data/dummyData';

export default function StudentDashboard() {
  const { user } = useAuth();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'in-progress':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="badge-success">Completed</Badge>;
      case 'in-progress':
        return <Badge className="badge-primary">In Progress</Badge>;
      default:
        return <Badge variant="secondary">Not Started</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-muted-foreground">
            Keep up the great work!
          </p>
          <div className="flex items-center gap-2 text-warning">
            <Flame className="w-5 h-5" />
            <span className="font-semibold">5-day streak! 🔥</span>
          </div>
        </div>
      </div>

      {/* What's Due Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">What's Due</h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Due This Week</Button>
            <Button variant="ghost" size="sm">Past Due</Button>
            <Button variant="ghost" size="sm">All</Button>
          </div>
        </div>

        <div className="grid gap-4">
          {studentProgress.map((item) => {
            const course = courses[0]; // Mock association
            
            return (
              <Card
                key={item.lessonId}
                className="overflow-hidden hover:shadow-medium transition-shadow"
                style={{ borderLeftWidth: 4, borderLeftColor: course.color }}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{course.name}</p>
                      <h3 className="text-lg font-semibold mt-1">{item.lessonTitle}</h3>
                      
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <BookOpen className="w-4 h-4" />
                          Lesson
                        </div>
                        {item.status !== 'completed' && (
                          <div className="flex items-center gap-2 text-sm text-warning">
                            <Clock className="w-4 h-4" />
                            Due Tomorrow
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {item.status === 'in-progress' ? (
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-1">Progress</p>
                          <div className="flex items-center gap-3">
                            <Progress value={item.progress} className="w-32 h-2" />
                            <span className="font-semibold">{item.progress}%</span>
                          </div>
                        </div>
                      ) : item.status === 'completed' ? (
                        <div className="flex items-center gap-2 text-success">
                          <CheckCircle2 className="w-5 h-5" />
                          <span className="font-semibold">{item.score}%</span>
                        </div>
                      ) : null}

                      <Button
                        variant={item.status === 'completed' ? 'outline' : 'default'}
                        asChild
                      >
                        <Link to={`/student/lesson/${item.lessonId}`}>
                          {item.status === 'not-started'
                            ? 'Start Lesson'
                            : item.status === 'in-progress'
                            ? 'Continue'
                            : 'Review'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Recent Grades */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Grades</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/student/grades">
              See All Grades
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-3">
          {[
            { name: 'Fractions Quiz', score: 92, date: 'Jan 18', course: 'Algebra' },
            { name: 'Linear Equations Worksheet', score: 85, date: 'Jan 16', course: 'Algebra' },
            { name: 'Variables Practice', score: 78, date: 'Jan 14', course: 'Pre-Algebra' },
          ].map((grade, index) => (
            <Card key={index} className="card-hover">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{grade.name}</p>
                    <p className="text-sm text-muted-foreground">{grade.course} • {grade.date}</p>
                  </div>
                  <div className={`text-2xl font-bold ${
                    grade.score >= 90 ? 'text-success' :
                    grade.score >= 70 ? 'text-primary' :
                    'text-warning'
                  }`}>
                    {grade.score}%
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Your Classes */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Your Classes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden hover:shadow-medium transition-shadow cursor-pointer"
              style={{ borderTopWidth: 4, borderTopColor: course.color }}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold">{course.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{course.teacher}</p>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    {course.activeAssignments} active lessons
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-warning" />
                    <span className="font-semibold">B+</span>
                  </div>
                </div>
                
                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link to={`/student/class/${course.id}`}>
                    Go to Class
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
