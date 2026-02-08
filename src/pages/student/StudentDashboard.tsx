<<<<<<< HEAD
import { useState } from 'react';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
  Target,
  Zap,
  TrendingUp,
  Brain,
  Star,
} from 'lucide-react';
import { courses, assignments, studentProgress } from '@/data/dummyData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const weeklyProgress = [
  { day: 'Mon', score: 82, time: 45 },
  { day: 'Tue', score: 78, time: 30 },
  { day: 'Wed', score: 88, time: 55 },
  { day: 'Thu', score: 85, time: 40 },
  { day: 'Fri', score: 92, time: 60 },
  { day: 'Sat', score: 0, time: 0 },
  { day: 'Sun', score: 0, time: 0 },
];

const achievements = [
  { icon: Flame, label: '5-Day Streak', color: 'text-orange-500', bg: 'bg-orange-500/10', earned: true },
  { icon: Star, label: 'Perfect Score', color: 'text-yellow-500', bg: 'bg-yellow-500/10', earned: true },
  { icon: Zap, label: 'Fast Learner', color: 'text-blue-500', bg: 'bg-blue-500/10', earned: true },
  { icon: Brain, label: 'AI Explorer', color: 'text-purple-500', bg: 'bg-purple-500/10', earned: false },
  { icon: Target, label: '10 Lessons Done', color: 'text-green-500', bg: 'bg-green-500/10', earned: false },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'week' | 'past' | 'all'>('week');
=======
} from 'lucide-react';
import { courses, assignments, studentProgress } from '@/data/dummyData';

export default function StudentDashboard() {
  const { user } = useAuth();
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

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
<<<<<<< HEAD
        return <Badge className="bg-success/10 text-success border-success/20">Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-primary/10 text-primary border-primary/20">In Progress</Badge>;
=======
        return <Badge className="badge-success">Completed</Badge>;
      case 'in-progress':
        return <Badge className="badge-primary">In Progress</Badge>;
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
        <div className="flex items-center gap-4 mt-2 flex-wrap">
          <p className="text-muted-foreground">
            Keep up the great work!
          </p>
          <div className="flex items-center gap-2 text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full">
            <Flame className="w-4 h-4" />
            <span className="font-semibold text-sm">5-day streak! 🔥</span>
=======
        <div className="flex items-center gap-4 mt-2">
          <p className="text-muted-foreground">
            Keep up the great work!
          </p>
          <div className="flex items-center gap-2 text-warning">
            <Flame className="w-5 h-5" />
            <span className="font-semibold">5-day streak! 🔥</span>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </div>
        </div>
      </div>

<<<<<<< HEAD
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">87%</p>
                <p className="text-xs text-muted-foreground">Overall Grade</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">Due This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">+5%</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Progress Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">This Week's Progress</CardTitle>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% vs last week
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyProgress}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={2} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-warning" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2.5 rounded-lg transition-all ${
                    a.earned ? 'bg-muted/30' : 'opacity-40'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg ${a.bg} flex items-center justify-center`}>
                    <a.icon className={`w-4.5 h-4.5 ${a.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.label}</p>
                    {!a.earned && <p className="text-[11px] text-muted-foreground">Locked</p>}
                  </div>
                  {a.earned && <CheckCircle2 className="w-4 h-4 text-success" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* What's Due Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">What's Due</h2>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            {(['week', 'past', 'all'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-card shadow-sm text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'week' ? 'Due This Week' : tab === 'past' ? 'Past Due' : 'All'}
              </button>
            ))}
=======
      {/* What's Due Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">What's Due</h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Due This Week</Button>
            <Button variant="ghost" size="sm">Past Due</Button>
            <Button variant="ghost" size="sm">All</Button>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </div>
        </div>

        <div className="grid gap-4">
          {studentProgress.map((item) => {
<<<<<<< HEAD
            const course = courses[0];
=======
            const course = courses[0]; // Mock association
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            
            return (
              <Card
                key={item.lessonId}
<<<<<<< HEAD
                className="overflow-hidden hover:shadow-medium transition-all duration-200"
                style={{ borderLeftWidth: 4, borderLeftColor: course.color }}
              >
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">{course.name}</p>
                        {getStatusBadge(item.status)}
                      </div>
                      <h3 className="text-lg font-semibold mt-1">{item.lessonTitle}</h3>
                      
                      <div className="flex items-center gap-4 mt-2">
=======
                className="overflow-hidden hover:shadow-medium transition-shadow"
                style={{ borderLeftWidth: 4, borderLeftColor: course.color }}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{course.name}</p>
                      <h3 className="text-lg font-semibold mt-1">{item.lessonTitle}</h3>
                      
                      <div className="flex items-center gap-4 mt-3">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
                          <span className="font-semibold text-lg">{item.score}%</span>
=======
                          <span className="font-semibold">{item.score}%</span>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
      <section className="mb-8">
=======
      <section className="mb-10">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
            { name: 'Fractions Quiz', score: 92, date: 'Jan 18', course: 'Algebra', trend: 'up' },
            { name: 'Linear Equations Worksheet', score: 85, date: 'Jan 16', course: 'Algebra', trend: 'down' },
            { name: 'Variables Practice', score: 78, date: 'Jan 14', course: 'Pre-Algebra', trend: 'up' },
          ].map((grade, index) => (
            <Card key={index} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      grade.score >= 90 ? 'bg-success/10' :
                      grade.score >= 80 ? 'bg-primary/10' :
                      'bg-warning/10'
                    }`}>
                      <span className={`text-sm font-bold ${
                        grade.score >= 90 ? 'text-success' :
                        grade.score >= 80 ? 'text-primary' :
                        'text-warning'
                      }`}>
                        {grade.score >= 93 ? 'A' : grade.score >= 90 ? 'A-' : grade.score >= 87 ? 'B+' : grade.score >= 83 ? 'B' : grade.score >= 80 ? 'B-' : grade.score >= 77 ? 'C+' : 'C'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{grade.name}</p>
                      <p className="text-sm text-muted-foreground">{grade.course} • {grade.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`text-2xl font-bold ${
                      grade.score >= 90 ? 'text-success' :
                      grade.score >= 70 ? 'text-primary' :
                      'text-warning'
                    }`}>
                      {grade.score}%
                    </div>
                    {grade.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-destructive rotate-180" />
                    )}
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
              className="overflow-hidden hover:shadow-medium transition-all duration-200 cursor-pointer group"
              style={{ borderTopWidth: 4, borderTopColor: course.color }}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold group-hover:text-primary transition-colors">{course.name}</h3>
=======
              className="overflow-hidden hover:shadow-medium transition-shadow cursor-pointer"
              style={{ borderTopWidth: 4, borderTopColor: course.color }}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold">{course.name}</h3>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
                
<<<<<<< HEAD
                <Progress value={78} className="h-1.5 mt-3" />
                
                <Button className="w-full mt-4" variant="outline" size="sm" asChild>
                  <Link to={`/student/class/${course.id}`}>
                    Go to Class
                    <ArrowRight className="w-4 h-4 ml-1" />
=======
                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link to={`/student/class/${course.id}`}>
                    Go to Class
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
