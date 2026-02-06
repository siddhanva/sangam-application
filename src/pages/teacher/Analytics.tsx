import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import StatCard from '@/components/cards/StatCard';
import {
  TrendingUp,
  Users,
  AlertTriangle,
  Activity,
  Brain,
  MessageSquare,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { analyticsData, students, lessons } from '@/data/dummyData';
import { courseLessonLinks } from '@/data/lessonInsights';
import LessonInsightsDialog from '@/components/analytics/LessonInsightsDialog';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Analytics() {
  const [selectedLesson, setSelectedLesson] = useState<typeof lessons[0] | null>(null);
  const [insightsOpen, setInsightsOpen] = useState(false);

  const handleShowInsights = (lesson: typeof lessons[0]) => {
    setSelectedLesson(lesson);
    setInsightsOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-1">
            Understand how your students are performing
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="period3">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select course" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="period3">Period 3 - Algebra</SelectItem>
              <SelectItem value="period5">Period 5 - Pre-Algebra</SelectItem>
              <SelectItem value="period7">Period 7 - Geometry</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="30days">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="semester">This semester</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="class" className="space-y-6">
        <TabsList>
          <TabsTrigger value="class">Class Performance</TabsTrigger>
          <TabsTrigger value="lessons">Lesson Effectiveness</TabsTrigger>
          <TabsTrigger value="ai">AI Usage Insights</TabsTrigger>
          <TabsTrigger value="student">Student Deep Dive</TabsTrigger>
        </TabsList>

        {/* Class Performance Tab */}
        <TabsContent value="class" className="space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Class Average"
              value={`${analyticsData.classAverage}%`}
              icon={TrendingUp}
              trend={{ value: 5, label: 'vs last month' }}
              variant="success"
            />
            <StatCard
              title="Lesson Completion"
              value={`${analyticsData.completionRate}%`}
              icon={CheckCircle2}
              subtitle="23/27 completed latest"
            />
            <StatCard
              title="At-Risk Students"
              value={analyticsData.atRiskStudents}
              icon={AlertTriangle}
              subtitle="Need attention"
              variant="warning"
            />
            <StatCard
              title="Active Engagement"
              value={`${analyticsData.engagement}%`}
              icon={Activity}
              subtitle="Avg time on task"
            />
          </div>

          {/* Performance Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>How Your Class Is Doing</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData.studentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Students Needing Help */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Students Needing Help</CardTitle>
              <Button variant="outline" size="sm">Message All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.filter(s => (s.completionRate || 0) < 70).slice(0, 5).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Current: {student.grade} • {student.completionRate}% completed
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-warning/10 text-warning">
                        Needs Attention
                      </Badge>
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Lesson Effectiveness Tab */}
        <TabsContent value="lessons" className="space-y-6">
          <div className="grid gap-6">
            {lessons.slice(0, 4).map((lesson) => (
              <Card key={lesson.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    <img
                      src={lesson.thumbnail}
                      alt={lesson.title}
                      className="w-full lg:w-40 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{lesson.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {lesson.subject} • {lesson.grade}
                      </p>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Mastery Rate</p>
                          <p className="text-2xl font-bold text-success">{lesson.masteryRate}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Completion</p>
                          <p className="text-2xl font-bold">96%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Avg Time</p>
                          <p className="text-2xl font-bold">24 min</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">vs Network</p>
                          <p className="text-2xl font-bold text-success">+13%</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShowInsights(lesson)}
                      >
                        See Detailed Analytics
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* AI Usage Tab */}
        <TabsContent value="ai" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Students Used AI</p>
                    <p className="text-2xl font-bold">
                      {analyticsData.aiUsage.studentsUsedAI}/{analyticsData.aiUsage.totalStudents}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Interactions</p>
                    <p className="text-2xl font-bold">{analyticsData.aiUsage.avgInteractions}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Effective Use Rate</p>
                    <p className="text-2xl font-bold">{analyticsData.aiUsage.effectiveUseRate}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Student AI Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.slice(0, 6).map((student) => {
                  const interactions = [3, 5, 1, 7, 2, 4][students.indexOf(student) % 6];
                  const effectiveness = (['Effective', 'Moderate', 'Concerning'] as const)[students.indexOf(student) % 3];
                  
                  return (
                    <div key={student.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {interactions} AI interactions
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          className={
                            effectiveness === 'Effective'
                              ? 'bg-success/10 text-success border-success/20'
                              : effectiveness === 'Moderate'
                              ? 'bg-warning/10 text-warning border-warning/20'
                              : 'bg-destructive/10 text-destructive border-destructive/20'
                          }
                        >
                          {effectiveness}
                        </Badge>
                        <Button variant="outline" size="sm">Review</Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Usage Patterns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center gap-2 text-success font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  Positive Finding
                </div>
                <p className="text-sm mt-2">
                  Effective AI users scored 18% higher on average. Most common uses: Vocabulary help, step-by-step explanations.
                </p>
              </div>
              <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
                <div className="flex items-center gap-2 text-warning font-medium">
                  <AlertTriangle className="w-5 h-5" />
                  Attention Needed
                </div>
                <p className="text-sm mt-2">
                  Jake's AI usage pattern suggests copying rather than learning. Consider a check-in conversation.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Student Deep Dive Tab */}
        <TabsContent value="student" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select a Student</CardTitle>
            </CardHeader>
            <CardContent>
              <Select>
                <SelectTrigger className="w-full sm:w-[300px]">
                  <SelectValue placeholder="Choose a student..." />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id.toString()}>
                      <div className="flex items-center gap-2">
                        <img src={student.avatar} alt={student.name} className="w-6 h-6 rounded-full" />
                        {student.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <div className="mt-8 text-center text-muted-foreground py-12">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a student to view their detailed performance data</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Lesson Insights Dialog */}
      {selectedLesson && (
        <LessonInsightsDialog
          lesson={selectedLesson}
          open={insightsOpen}
          onOpenChange={setInsightsOpen}
        />
      )}
    </div>
  );
}
