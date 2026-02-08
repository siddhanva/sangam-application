<<<<<<< HEAD
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  Award,
  BookOpen,
  CheckCircle2,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from 'lucide-react';
import { courses } from '@/data/dummyData';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
} from 'recharts';

const gradeData = [
  { assignment: 'Quiz 1', score: 82, date: 'Jan 5' },
  { assignment: 'HW 1', score: 88, date: 'Jan 8' },
  { assignment: 'Quiz 2', score: 75, date: 'Jan 12' },
  { assignment: 'HW 2', score: 92, date: 'Jan 15' },
  { assignment: 'Midterm', score: 85, date: 'Jan 18' },
  { assignment: 'HW 3', score: 90, date: 'Jan 22' },
  { assignment: 'Quiz 3', score: 88, date: 'Jan 25' },
];

const subjectBreakdown = [
  { subject: 'Algebra', grade: 89, color: '#4F46E5' },
  { subject: 'Pre-Algebra', grade: 82, color: '#10B981' },
  { subject: 'Geometry', grade: 91, color: '#F59E0B' },
];

const allGrades = [
  { name: 'Fractions Quiz', type: 'Quiz', date: 'Jan 18, 2024', score: 92, course: 'Algebra', feedback: 'Excellent work on complex fractions!', weight: 15 },
  { name: 'Linear Equations Worksheet', type: 'Homework', date: 'Jan 16, 2024', score: 85, course: 'Algebra', feedback: 'Good effort. Review problem #7.', weight: 10 },
  { name: 'Variables Practice', type: 'Practice', date: 'Jan 14, 2024', score: 78, course: 'Pre-Algebra', feedback: 'Keep practicing with variable expressions.', weight: 5 },
  { name: 'Geometry Basics Test', type: 'Test', date: 'Jan 12, 2024', score: 88, course: 'Geometry', feedback: 'Great understanding of angles!', weight: 25 },
  { name: 'Order of Operations', type: 'Quiz', date: 'Jan 10, 2024', score: 95, course: 'Pre-Algebra', feedback: 'Perfect score!', weight: 15 },
  { name: 'Coordinate Plane HW', type: 'Homework', date: 'Jan 8, 2024', score: 82, course: 'Geometry', feedback: 'Good work plotting points.', weight: 10 },
  { name: 'Equation Balance Game', type: 'Practice', date: 'Jan 5, 2024', score: 91, course: 'Algebra', feedback: 'Great mastery of balance method!', weight: 5 },
];

export default function StudentGrades() {
  const [selectedView, setSelectedView] = useState<'list' | 'chart'>('list');

=======
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import { courses } from '@/data/dummyData';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const gradeData = [
  { assignment: 'Quiz 1', score: 82, date: 'Jan 5' },
  { assignment: 'Homework 1', score: 88, date: 'Jan 8' },
  { assignment: 'Quiz 2', score: 75, date: 'Jan 12' },
  { assignment: 'Homework 2', score: 92, date: 'Jan 15' },
  { assignment: 'Midterm', score: 85, date: 'Jan 18' },
];

const allGrades = [
  { name: 'Fractions Quiz', type: 'Quiz', date: 'Jan 18, 2024', score: 92, course: 'Algebra', feedback: 'Excellent work on complex fractions!' },
  { name: 'Linear Equations Worksheet', type: 'Homework', date: 'Jan 16, 2024', score: 85, course: 'Algebra', feedback: 'Good effort. Review problem #7.' },
  { name: 'Variables Practice', type: 'Practice', date: 'Jan 14, 2024', score: 78, course: 'Pre-Algebra', feedback: 'Keep practicing with variable expressions.' },
  { name: 'Geometry Basics Test', type: 'Test', date: 'Jan 12, 2024', score: 88, course: 'Geometry', feedback: 'Great understanding of angles!' },
  { name: 'Order of Operations', type: 'Quiz', date: 'Jan 10, 2024', score: 95, course: 'Pre-Algebra', feedback: 'Perfect score!' },
];

export default function StudentGrades() {
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

<<<<<<< HEAD
  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-success/10';
    if (score >= 80) return 'bg-primary/10';
    if (score >= 70) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
  const getGradeLetter = (score: number) => {
    if (score >= 93) return 'A';
    if (score >= 90) return 'A-';
    if (score >= 87) return 'B+';
    if (score >= 83) return 'B';
    if (score >= 80) return 'B-';
    if (score >= 77) return 'C+';
    if (score >= 73) return 'C';
    if (score >= 70) return 'C-';
    if (score >= 67) return 'D+';
    if (score >= 60) return 'D';
    return 'F';
  };

  const overallScore = 87;

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Overall Performance Card */}
      <Card className="mb-8 overflow-hidden">
<<<<<<< HEAD
        <div className="bg-gradient-to-r from-primary via-primary/90 to-purple-600 p-6 lg:p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-white/80 text-sm">Overall Grade</p>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-6xl font-bold">{getGradeLetter(overallScore)}</span>
                <span className="text-3xl text-white/80">({overallScore}%)</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="text-sm">Up 3% from last month</span>
              </div>
            </div>

            {/* Subject Breakdown Mini Cards */}
            <div className="flex gap-3">
              {subjectBreakdown.map((s) => (
                <div key={s.subject} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[120px]">
                  <p className="text-white/70 text-xs">{s.subject}</p>
                  <p className="text-2xl font-bold mt-1">{s.grade}%</p>
                  <p className="text-white/60 text-xs mt-0.5">{getGradeLetter(s.grade)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Grade Trend</h3>
            <Badge variant="secondary" className="text-xs">Last 7 assignments</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={gradeData}>
              <defs>
                <linearGradient id="gradeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="assignment" tick={{ fontSize: 12 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#4F46E5"
                strokeWidth={2.5}
                fill="url(#gradeGrad)"
                dot={{ fill: '#4F46E5', r: 4 }}
                activeDot={{ r: 6, fill: '#4F46E5' }}
              />
            </AreaChart>
=======
        <div className="bg-gradient-to-r from-primary to-purple-600 p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-white/80">Overall Grade</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-bold">{getGradeLetter(overallScore)}</span>
                <span className="text-2xl text-white/80">({overallScore}%)</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span>Up 3% from last month</span>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Grade Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={gradeData}>
              <XAxis dataKey="assignment" tick={{ fontSize: 12 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#4F46E5"
                strokeWidth={2}
                dot={{ fill: '#4F46E5' }}
              />
            </LineChart>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </ResponsiveContainer>
        </CardContent>
      </Card>

<<<<<<< HEAD
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-xl font-bold">92%</p>
                <p className="text-xs text-muted-foreground">Highest Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold">7</p>
                <p className="text-xs text-muted-foreground">Graded Items</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-xl font-bold">100%</p>
                <p className="text-xs text-muted-foreground">Submitted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-xl font-bold">Top 15%</p>
                <p className="text-xs text-muted-foreground">Class Rank</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grades by Course */}
      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Courses</TabsTrigger>
            {courses.map((course) => (
              <TabsTrigger key={course.id} value={course.code}>
                {course.name.split(' - ')[1]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="all">
          <div className="space-y-3">
            {allGrades.map((grade, index) => (
              <Card key={index} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getScoreBg(grade.score)}`}>
                        <span className={`text-base font-bold ${getScoreColor(grade.score)}`}>
                          {getGradeLetter(grade.score)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold">{grade.name}</h3>
                          <Badge variant="secondary" className="text-[10px]">{grade.type}</Badge>
                          <Badge variant="outline" className="text-[10px]">{grade.weight}% weight</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {grade.course} • {grade.date}
                        </p>
                        {grade.feedback && (
                          <p className="text-sm text-muted-foreground mt-1.5 italic bg-muted/30 px-3 py-1.5 rounded-lg">
                            💬 "{grade.feedback}"
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`text-3xl font-bold ${getScoreColor(grade.score)}`}>
                        {grade.score}%
                      </span>
=======
      {/* Grades by Course */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Courses</TabsTrigger>
          {courses.map((course) => (
            <TabsTrigger key={course.id} value={course.code}>
              {course.name.split(' - ')[1]}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <div className="space-y-4">
            {allGrades.map((grade, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{grade.name}</h3>
                        <Badge variant="secondary">{grade.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {grade.course} • {grade.date}
                      </p>
                      {grade.feedback && (
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          "{grade.feedback}"
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className={`text-3xl font-bold ${getScoreColor(grade.score)}`}>
                        {grade.score}%
                      </span>
                      <p className="text-sm text-muted-foreground">
                        {getGradeLetter(grade.score)}
                      </p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {courses.map((course) => (
          <TabsContent key={course.id} value={course.code}>
<<<<<<< HEAD
            <div className="space-y-3">
              {allGrades
                .filter((g) => g.course === course.name.split(' - ')[1] || 
                              (g.course === 'Algebra' && course.code === 'ALG-803'))
                .map((grade, index) => (
                  <Card key={index} className="hover:shadow-sm transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getScoreBg(grade.score)}`}>
                            <span className={`text-base font-bold ${getScoreColor(grade.score)}`}>
                              {getGradeLetter(grade.score)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold">{grade.name}</h3>
                              <Badge variant="secondary" className="text-[10px]">{grade.type}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-0.5">{grade.date}</p>
                            {grade.feedback && (
                              <p className="text-sm text-muted-foreground mt-1.5 italic bg-muted/30 px-3 py-1.5 rounded-lg">
                                💬 "{grade.feedback}"
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={`text-3xl font-bold ${getScoreColor(grade.score)}`}>
                            {grade.score}%
                          </span>
=======
            <div className="space-y-4">
              {allGrades
                .filter((g) => g.course === course.name.split(' - ')[1] || 
                              g.course === 'Algebra' && course.code === 'ALG-803')
                .map((grade, index) => (
                  <Card key={index} className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold">{grade.name}</h3>
                            <Badge variant="secondary">{grade.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{grade.date}</p>
                          {grade.feedback && (
                            <p className="text-sm text-muted-foreground mt-2 italic">
                              "{grade.feedback}"
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <span className={`text-3xl font-bold ${getScoreColor(grade.score)}`}>
                            {grade.score}%
                          </span>
                          <p className="text-sm text-muted-foreground">
                            {getGradeLetter(grade.score)}
                          </p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
