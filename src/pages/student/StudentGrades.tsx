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
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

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
          </ResponsiveContainer>
        </CardContent>
      </Card>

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
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {courses.map((course) => (
          <TabsContent key={course.id} value={course.code}>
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
