import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/cards/StatCard';
import LessonCard from '@/components/cards/LessonCard';
import AIInsightCard from '@/components/cards/AIInsightCard';
import {
  Calendar,
  AlertTriangle,
  GitBranch,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { lessons, aiInsights } from '@/data/dummyData';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [dismissedInsights, setDismissedInsights] = useState<number[]>([]);

  const handleDismissInsight = (id: number) => {
    setDismissedInsights([...dismissedInsights, id]);
  };

  const visibleInsights = aiInsights.filter(i => !dismissedInsights.includes(i.id));
  const recentLessons = lessons.slice(0, 6);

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

      {/* AI Insights */}
      {visibleInsights.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">AI Insights</h2>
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
