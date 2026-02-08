import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
<<<<<<< HEAD
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import StatCard from '@/components/cards/StatCard';
import LessonCard from '@/components/cards/LessonCard';
import AIInsightCard from '@/components/cards/AIInsightCard';
import {
  Calendar,
  AlertTriangle,
  GitBranch,
  TrendingUp,
  ArrowRight,
<<<<<<< HEAD
  Users,
  Clock,
  CheckCircle2,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { lessons, aiInsights, assignments, courses, students } from '@/data/dummyData';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

const weeklyData = [
  { day: 'Mon', engagement: 78, mastery: 72 },
  { day: 'Tue', engagement: 82, mastery: 74 },
  { day: 'Wed', engagement: 75, mastery: 71 },
  { day: 'Thu', engagement: 88, mastery: 79 },
  { day: 'Fri', engagement: 92, mastery: 82 },
  { day: 'Sat', engagement: 45, mastery: 80 },
  { day: 'Sun', engagement: 38, mastery: 80 },
];

const upcomingEvents = [
  { time: '9:00 AM', title: 'Period 3 - Algebra', type: 'class', color: '#4F46E5' },
  { time: '10:30 AM', title: 'Fractions Quiz Due', type: 'deadline', color: '#EF4444' },
  { time: '11:00 AM', title: 'Period 5 - Pre-Algebra', type: 'class', color: '#10B981' },
  { time: '1:00 PM', title: 'Department Meeting', type: 'meeting', color: '#F59E0B' },
  { time: '2:30 PM', title: 'Period 7 - Geometry', type: 'class', color: '#F59E0B' },
];
=======
} from 'lucide-react';
import { lessons, aiInsights } from '@/data/dummyData';
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [dismissedInsights, setDismissedInsights] = useState<number[]>([]);

  const handleDismissInsight = (id: number) => {
    setDismissedInsights([...dismissedInsights, id]);
  };

  const visibleInsights = aiInsights.filter(i => !dismissedInsights.includes(i.id));
  const recentLessons = lessons.slice(0, 6);

<<<<<<< HEAD
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening in your classroom today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="flex items-center gap-1.5 py-1.5 px-3">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium">3 AI insights ready</span>
          </Badge>
          <Button asChild>
            <Link to="/teacher/library">
              <BookOpen className="w-4 h-4 mr-2" />
              Browse Library
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <section className="mb-8">
=======
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Good morning, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening in your classroom today.
        </p>
      </div>

      {/* Stats Grid */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4">Today's Overview</h2>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Assignments Due Today"
            value="3"
            icon={Calendar}
            items={[
              "Fractions Quiz - Period 3",
              "Linear Equations - Period 5",
              "Geometry Worksheet - Period 7"
            ]}
          />
          <StatCard
            title="Students Need Attention"
            value="5"
            icon={AlertTriangle}
            subtitle="Haven't started current lesson"
            variant="warning"
          />
          <StatCard
            title="Your Lessons Forked This Week"
            value="2"
            icon={GitBranch}
            subtitle="Teachers building on your work"
            variant="success"
          />
          <StatCard
            title="Avg Mastery Rate Increase"
            value="12%"
            icon={TrendingUp}
            trend={{ value: 12, label: 'vs last week' }}
            variant="success"
          />
        </div>
      </section>

<<<<<<< HEAD
      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Weekly Engagement Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Weekly Engagement & Mastery</CardTitle>
            <Badge variant="secondary" className="text-xs">This Week</Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="engagementGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="masteryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="engagement" stroke="#6366F1" strokeWidth={2} fill="url(#engagementGrad)" />
                <Area type="monotone" dataKey="mastery" stroke="#10B981" strokeWidth={2} fill="url(#masteryGrad)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-2">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-0.5 bg-primary rounded" />
                <span className="text-muted-foreground">Engagement</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-0.5 bg-success rounded" />
                <span className="text-muted-foreground">Mastery</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="text-xs text-muted-foreground w-16 pt-0.5 shrink-0 font-medium">
                    {event.time}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: event.color }} />
                      <span className="text-sm font-medium">{event.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Assignments + Class Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Active Assignments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Active Assignments</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{assignment.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">Due {assignment.dueDate}</span>
                      <Badge variant="secondary" className="text-[10px]">{assignment.points} pts</Badge>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-semibold">{assignment.submittedCount}/{assignment.totalCount}</p>
                    <Progress
                      value={(assignment.submittedCount / assignment.totalCount) * 100}
                      className="w-20 h-1.5 mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Class Quick View */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">Your Classes</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs" asChild>
              <Link to="/teacher/courses">Manage</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courses.map((course) => (
                <Link
                  key={course.id}
                  to={`/teacher/courses/${course.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors -mx-1"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-10 rounded-full" style={{ backgroundColor: course.color }} />
                    <div>
                      <p className="font-medium text-sm">{course.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        {course.studentCount} students
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{course.avgPerformance}%</p>
                    <p className="text-xs text-muted-foreground">avg</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      {visibleInsights.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">AI Insights</h2>
          </div>
=======
      {/* AI Insights */}
      {visibleInsights.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">AI Insights</h2>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          <div className="space-y-4">
            {visibleInsights.map((insight) => (
              <AIInsightCard
                key={insight.id}
                {...insight}
                onDismiss={handleDismissInsight}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recent Lessons */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Your Recent Lessons</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/teacher/library" className="flex items-center gap-1">
              View All Lessons
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>
    </div>
  );
}
