import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
<<<<<<< HEAD
import { Progress } from '@/components/ui/progress';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  BookOpen,
  ShieldAlert,
  Eye,
  Zap,
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
} from 'lucide-react';
import { analyticsData, students, lessons } from '@/data/dummyData';
import { courseLessonLinks } from '@/data/lessonInsights';
import LessonInsightsDialog from '@/components/analytics/LessonInsightsDialog';
<<<<<<< HEAD
import MasteryDashboard from '@/components/MasteryDashboard';
import {
  studentAIUsageData,
  getRelianceLabel,
  getEffectivenessLabel,
  type StudentAIUsage,
} from '@/utils/contentModeration';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
<<<<<<< HEAD
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const weeklyTrend = [
  { week: 'W1', mastery: 65, completion: 78, engagement: 72 },
  { week: 'W2', mastery: 68, completion: 82, engagement: 76 },
  { week: 'W3', mastery: 72, completion: 85, engagement: 80 },
  { week: 'W4', mastery: 75, completion: 88, engagement: 84 },
  { week: 'W5', mastery: 78, completion: 85, engagement: 82 },
  { week: 'W6', mastery: 80, completion: 90, engagement: 87 },
];

export default function Analytics() {
  const [selectedLesson, setSelectedLesson] = useState<typeof lessons[0] | null>(null);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<string>('');
  const [selectedAIStudent, setSelectedAIStudent] = useState<StudentAIUsage | null>(null);
=======
} from 'recharts';

export default function Analytics() {
  const [selectedLesson, setSelectedLesson] = useState<typeof lessons[0] | null>(null);
  const [insightsOpen, setInsightsOpen] = useState(false);
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

  const handleShowInsights = (lesson: typeof lessons[0]) => {
    setSelectedLesson(lesson);
    setInsightsOpen(true);
  };

<<<<<<< HEAD
  const currentStudent = students.find(s => s.id.toString() === selectedStudent);

  // Generate student-specific data
  const studentAssignments = [
    { name: 'Quiz 1', score: 82, avg: 78, date: 'Jan 5' },
    { name: 'HW 1', score: 88, avg: 82, date: 'Jan 8' },
    { name: 'Quiz 2', score: 75, avg: 76, date: 'Jan 12' },
    { name: 'HW 2', score: 92, avg: 85, date: 'Jan 15' },
    { name: 'Midterm', score: 85, avg: 78, date: 'Jan 18' },
    { name: 'HW 3', score: 90, avg: 84, date: 'Jan 22' },
  ];

=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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

      <Tabs defaultValue="mastery" className="space-y-6">
        <TabsList>
          <TabsTrigger value="mastery">Mastery Dashboard</TabsTrigger>
          <TabsTrigger value="class">Class Performance</TabsTrigger>
          <TabsTrigger value="lessons">Lesson Effectiveness</TabsTrigger>
          <TabsTrigger value="ai">AI Usage Insights</TabsTrigger>
          <TabsTrigger value="student">Student Deep Dive</TabsTrigger>
        </TabsList>

        {/* Mastery Dashboard Tab */}
        <TabsContent value="mastery">
          <MasteryDashboard />
        </TabsContent>

        {/* Class Performance Tab */}
        <TabsContent value="class" className="space-y-6">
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

<<<<<<< HEAD
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={analyticsData.studentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {analyticsData.studentPerformance.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Weekly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={weeklyTrend}>
                    <defs>
                      <linearGradient id="masteryA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="completionA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                    <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="mastery" stroke="#6366F1" strokeWidth={2} fill="url(#masteryA)" />
                    <Area type="monotone" dataKey="completion" stroke="#10B981" strokeWidth={2} fill="url(#completionA)" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex items-center justify-center gap-6 mt-2">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-0.5 bg-primary rounded" />
                    <span className="text-muted-foreground">Mastery</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-0.5 bg-success rounded" />
                    <span className="text-muted-foreground">Completion</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

          {/* Students Needing Help */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
<<<<<<< HEAD
              <CardTitle className="text-base">Students Needing Help</CardTitle>
              <Button variant="outline" size="sm">Message All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {students.filter(s => (s.completionRate || 0) < 70).slice(0, 5).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-4">
                      <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-sm">{student.name}</p>
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                        <p className="text-sm text-muted-foreground">
                          Current: {student.grade} • {student.completionRate}% completed
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
<<<<<<< HEAD
                      <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
=======
                      <Badge variant="secondary" className="bg-warning/10 text-warning">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
              <Card key={lesson.id} className="hover:shadow-sm transition-shadow">
=======
              <Card key={lesson.id}>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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

<<<<<<< HEAD
        {/* AI Usage & Dependency Tab */}
        <TabsContent value="ai" className="space-y-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{studentAIUsageData.length}/{studentAIUsageData.length}</p>
                    <p className="text-xs text-muted-foreground">Students Used AI</p>
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
<<<<<<< HEAD
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {Math.round(studentAIUsageData.reduce((a, b) => a + b.totalInteractions, 0) / studentAIUsageData.length)}
                    </p>
                    <p className="text-xs text-muted-foreground">Avg Interactions / Student</p>
=======
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Interactions</p>
                    <p className="text-2xl font-bold">{analyticsData.aiUsage.avgInteractions}</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
<<<<<<< HEAD
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-warning/10 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {studentAIUsageData.filter(s => s.relianceScore >= 60).length}
                    </p>
                    <p className="text-xs text-muted-foreground">Over-reliant Students</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {studentAIUsageData.reduce((a, b) => a + b.flaggedMessages, 0)}
                    </p>
                    <p className="text-xs text-muted-foreground">Flagged Messages</p>
=======
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Effective Use Rate</p>
                    <p className="text-2xl font-bold">{analyticsData.aiUsage.effectiveUseRate}%</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

<<<<<<< HEAD
          {/* Reliance vs Effectiveness Scatter (visual table) */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Student AI Reliance & Effectiveness</CardTitle>
              <Badge variant="secondary" className="text-xs gap-1">
                <Zap className="w-3 h-3" />
                Click a student for details
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {studentAIUsageData
                  .sort((a, b) => b.relianceScore - a.relianceScore)
                  .map((student) => {
                    const reliance = getRelianceLabel(student.relianceScore);
                    const effectiveness = getEffectivenessLabel(student.effectivenessScore);
                    const weekChange = student.thisWeek - student.lastWeek;

                    return (
                      <button
                        key={student.studentId}
                        onClick={() => setSelectedAIStudent(selectedAIStudent?.studentId === student.studentId ? null : student)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${
                          selectedAIStudent?.studentId === student.studentId
                            ? 'bg-primary/5 ring-1 ring-primary/20'
                            : 'bg-muted/30 hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <img src={student.avatar} alt={student.studentName} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-sm">{student.studentName}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-muted-foreground">
                                {student.totalInteractions} total • {student.thisWeek} this week
                              </span>
                              {weekChange > 0 && (
                                <span className="text-[10px] text-amber-600 flex items-center">
                                  <ArrowUpRight className="w-3 h-3" /> +{weekChange}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          {student.flaggedMessages > 0 && (
                            <Badge variant="secondary" className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800 text-[10px] gap-1">
                              <ShieldAlert className="w-3 h-3" />
                              {student.flaggedMessages}
                            </Badge>
                          )}

                          {/* Reliance Score Bar */}
                          <div className="hidden sm:flex flex-col items-end gap-0.5 w-28">
                            <div className="flex items-center justify-between w-full">
                              <span className="text-[10px] text-muted-foreground">Reliance</span>
                              <span className="text-[10px] font-semibold">{student.relianceScore}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  student.relianceScore >= 70 ? 'bg-red-500' :
                                  student.relianceScore >= 50 ? 'bg-amber-500' :
                                  student.relianceScore >= 25 ? 'bg-emerald-500' :
                                  'bg-blue-500'
                                }`}
                                style={{ width: `${student.relianceScore}%` }}
                              />
                            </div>
                          </div>

                          <Badge
                            variant="secondary"
                            className={`text-[10px] ${
                              reliance.color === 'destructive'
                                ? 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 border-red-200 dark:border-red-800'
                                : reliance.color === 'warning'
                                ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                                : reliance.color === 'success'
                                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                                : 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-800'
                            }`}
                          >
                            {reliance.label}
                          </Badge>

                          <Badge
                            variant="secondary"
                            className={`text-[10px] ${
                              effectiveness.color === 'success'
                                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400'
                                : effectiveness.color === 'primary'
                                ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                                : effectiveness.color === 'warning'
                                ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400'
                                : 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400'
                            }`}
                          >
                            {effectiveness.label}
                          </Badge>
                        </div>
                      </button>
                    );
                  })}
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              </div>
            </CardContent>
          </Card>

<<<<<<< HEAD
          {/* Selected Student Deep Dive */}
          {selectedAIStudent && (
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img src={selectedAIStudent.avatar} alt={selectedAIStudent.studentName} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                    <div>
                      <CardTitle className="text-base">{selectedAIStudent.studentName} — AI Usage Detail</CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {selectedAIStudent.totalInteractions} total interactions • Avg {selectedAIStudent.avgPerDay}/day
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs" onClick={() => setSelectedAIStudent(null)}>
                    Close
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Score Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-muted/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold">{selectedAIStudent.relianceScore}%</p>
                    <p className="text-xs text-muted-foreground mt-1">Reliance Score</p>
                    <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${selectedAIStudent.relianceScore >= 70 ? 'bg-red-500' : selectedAIStudent.relianceScore >= 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${selectedAIStudent.relianceScore}%` }} />
                    </div>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold">{selectedAIStudent.effectivenessScore}%</p>
                    <p className="text-xs text-muted-foreground mt-1">Effectiveness</p>
                    <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${selectedAIStudent.effectivenessScore >= 80 ? 'bg-emerald-500' : selectedAIStudent.effectivenessScore >= 60 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${selectedAIStudent.effectivenessScore}%` }} />
                    </div>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-amber-600">{selectedAIStudent.answerRequests}</p>
                    <p className="text-xs text-muted-foreground mt-1">Direct Answer Requests</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {Math.round((selectedAIStudent.answerRequests / selectedAIStudent.totalInteractions) * 100)}% of total
                    </p>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-600">{selectedAIStudent.hintRequests}</p>
                    <p className="text-xs text-muted-foreground mt-1">Hint Requests (Good)</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {Math.round((selectedAIStudent.hintRequests / selectedAIStudent.totalInteractions) * 100)}% of total
                    </p>
                  </div>
                </div>

                {/* Weekly Trend Chart */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Weekly Usage Trend</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={selectedAIStudent.weeklyTrend.map((val, i) => ({ week: `W${i + 1}`, interactions: val }))}>
                      <defs>
                        <linearGradient id="aiUsageFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={selectedAIStudent.relianceScore >= 60 ? '#F59E0B' : '#6366F1'} stopOpacity={0.15} />
                          <stop offset="95%" stopColor={selectedAIStudent.relianceScore >= 60 ? '#F59E0B' : '#6366F1'} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                      <Area
                        type="monotone"
                        dataKey="interactions"
                        stroke={selectedAIStudent.relianceScore >= 60 ? '#F59E0B' : '#6366F1'}
                        strokeWidth={2}
                        fill="url(#aiUsageFill)"
                        dot={{ r: 3, fill: '#fff', stroke: selectedAIStudent.relianceScore >= 60 ? '#F59E0B' : '#6366F1', strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                  {selectedAIStudent.relianceScore >= 60 && (
                    <div className="mt-2 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                      <p className="text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span><strong>Trend Alert:</strong> This student's AI usage has been steadily increasing. Consider a check-in to discuss healthy AI habits.</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Topic Breakdown + Recent Sessions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-3">Topics Asked About</h4>
                    <div className="space-y-2">
                      {selectedAIStudent.topicBreakdown.map((topic) => (
                        <div key={topic.topic}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium">{topic.topic}</span>
                            <span className="text-xs text-muted-foreground">{topic.count} queries</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary/60 rounded-full"
                              style={{ width: `${(topic.count / selectedAIStudent.totalInteractions) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-3">Recent Sessions</h4>
                    <div className="space-y-2">
                      {selectedAIStudent.recentSessions.map((session, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div>
                            <p className="text-xs font-medium">{session.date}</p>
                            <p className="text-[11px] text-muted-foreground">{session.messages} messages • {session.duration}</p>
                          </div>
                          <Button variant="outline" size="sm" className="h-7 text-[10px] px-2">
                            <Eye className="w-3 h-3 mr-1" />
                            View Log
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-3 pt-2 border-t">
                  <Button size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message {selectedAIStudent.studentName.split(' ')[0]}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Users className="w-4 h-4 mr-2" />
                    Contact Parent
                  </Button>
                  {selectedAIStudent.relianceScore >= 60 && (
                    <Button variant="outline" size="sm" className="text-amber-600 border-amber-200 hover:bg-amber-50">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Set AI Usage Limit
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Insights Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Usage vs. Grade Correlation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={studentAIUsageData.map(s => ({
                    name: s.studentName.split(' ')[0],
                    interactions: s.totalInteractions,
                    effectiveness: s.effectivenessScore,
                  }))} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                    <Bar dataKey="interactions" name="Interactions" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="effectiveness" name="Effectiveness %" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex items-center justify-center gap-6 mt-2">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded bg-primary" />
                    <span className="text-muted-foreground">AI Interactions</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded bg-success" />
                    <span className="text-muted-foreground">Effectiveness %</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI Usage Patterns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                  <div className="flex items-center gap-2 text-success font-medium text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    Positive Finding
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">
                    Students using AI for hints (not answers) scored <strong>18% higher</strong> on average. Emma & Maya show exemplary usage patterns.
                  </p>
                </div>
                <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                  <div className="flex items-center gap-2 text-warning font-medium text-sm">
                    <AlertTriangle className="w-5 h-5" />
                    Over-Reliance Detected
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">
                    Jake Thompson ({studentAIUsageData[2].totalInteractions} interactions, {studentAIUsageData[2].answerRequests} direct answer requests) shows patterns suggesting dependency. Consider scheduling a check-in.
                  </p>
                </div>
                <div className="p-4 bg-destructive/5 rounded-lg border border-destructive/20">
                  <div className="flex items-center gap-2 text-destructive font-medium text-sm">
                    <ShieldAlert className="w-5 h-5" />
                    Content Flags
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">
                    {studentAIUsageData.reduce((a, b) => a + b.flaggedMessages, 0)} messages were flagged across the class this week. {studentAIUsageData.filter(s => s.flaggedMessages > 0).map(s => s.studentName.split(' ')[0]).join(', ')} had flagged content.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Class-wide AI Usage Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Class-wide AI Interaction Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={Array.from({ length: 10 }, (_, i) => ({
                  week: `Week ${i + 1}`,
                  total: studentAIUsageData.reduce((sum, s) => sum + (s.weeklyTrend[i] || 0), 0),
                }))}>
                  <defs>
                    <linearGradient id="classTrend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="total" name="Total AI Interactions" stroke="#6366F1" strokeWidth={2} fill="url(#classTrend)" dot={{ r: 3, fill: '#fff', stroke: '#6366F1', strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-center text-xs text-muted-foreground mt-2">
                Total class AI usage increased <span className="font-semibold text-amber-600">47%</span> over 10 weeks — monitor for over-dependency
              </p>
=======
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
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            </CardContent>
          </Card>
        </TabsContent>

        {/* Student Deep Dive Tab */}
        <TabsContent value="student" className="space-y-6">
          <Card>
            <CardHeader>
<<<<<<< HEAD
              <CardTitle className="text-base">Select a Student</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
=======
              <CardTitle>Select a Student</CardTitle>
            </CardHeader>
            <CardContent>
              <Select>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
<<<<<<< HEAD
            </CardContent>
          </Card>

          {currentStudent ? (
            <>
              {/* Student Overview */}
              <Card className="overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-purple-500/5 to-transparent p-6">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <img
                      src={currentStudent.avatar}
                      alt={currentStudent.name}
                      className="w-20 h-20 rounded-full object-cover ring-4 ring-background shadow-lg"
                    />
                    <div className="text-center sm:text-left flex-1">
                      <h2 className="text-xl font-semibold">{currentStudent.name}</h2>
                      <p className="text-muted-foreground text-sm">{currentStudent.email}</p>
                      <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start flex-wrap">
                        <Badge variant="secondary">{currentStudent.gradeLevel}</Badge>
                        <Badge className={
                          (currentStudent.completionRate || 0) >= 90
                            ? 'bg-success/10 text-success border-success/20'
                            : (currentStudent.completionRate || 0) >= 70
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-warning/10 text-warning border-warning/20'
                        }>
                          Grade: {currentStudent.grade}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold">{currentStudent.completionRate}%</p>
                        <p className="text-xs text-muted-foreground">Completion</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold">{currentStudent.grade}</p>
                        <p className="text-xs text-muted-foreground">Overall Grade</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Performance Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{currentStudent.completionRate}%</p>
                        <p className="text-xs text-muted-foreground">Completion Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold flex items-center">
                          +5%
                          <ArrowUpRight className="w-4 h-4 ml-1 text-success" />
                        </p>
                        <p className="text-xs text-muted-foreground">Monthly Trend</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-warning" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">32 min</p>
                        <p className="text-xs text-muted-foreground">Avg Session</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">4</p>
                        <p className="text-xs text-muted-foreground">AI Interactions</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Performance vs Class Average</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={studentAssignments} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="score" name="Student" fill="#6366F1" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="avg" name="Class Avg" fill="#D1D5DB" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="flex items-center justify-center gap-6 mt-2">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 rounded bg-primary" />
                      <span className="text-muted-foreground">{currentStudent.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 rounded bg-gray-300" />
                      <span className="text-muted-foreground">Class Average</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Work */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recent Assignments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {studentAssignments.map((a, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            a.score >= 90 ? 'bg-success/10' :
                            a.score >= 80 ? 'bg-primary/10' :
                            'bg-warning/10'
                          }`}>
                            <BookOpen className={`w-5 h-5 ${
                              a.score >= 90 ? 'text-success' :
                              a.score >= 80 ? 'text-primary' :
                              'text-warning'
                            }`} />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{a.name}</p>
                            <p className="text-xs text-muted-foreground">{a.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className={`font-bold ${
                              a.score >= 90 ? 'text-success' :
                              a.score >= 80 ? 'text-primary' :
                              'text-warning'
                            }`}>{a.score}%</p>
                            <p className="text-xs text-muted-foreground">Avg: {a.avg}%</p>
                          </div>
                          {a.score >= a.avg ? (
                            <ArrowUpRight className="w-4 h-4 text-success" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 text-destructive" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="flex items-center gap-3">
                <Button>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message {currentStudent.name.split(' ')[0]}
                </Button>
                <Button variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Contact Parent
                </Button>
                <Button variant="outline">
                  Schedule Meeting
                </Button>
              </div>
            </>
          ) : (
            <Card>
              <CardContent className="py-16">
                <div className="text-center text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Select a student to view their detailed performance data</p>
                  <p className="text-sm mt-2">Choose from the dropdown above to see grades, trends, and AI usage</p>
                </div>
              </CardContent>
            </Card>
          )}
=======
              
              <div className="mt-8 text-center text-muted-foreground py-12">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a student to view their detailed performance data</p>
              </div>
            </CardContent>
          </Card>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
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
