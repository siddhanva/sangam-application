import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  TrendingUp,
  TrendingDown,
  Download,
  Filter,
  Search,
  MoreVertical,
  Mail,
  AlertTriangle,
  CheckCircle2,
  ArrowUpDown,
  Eye,
} from 'lucide-react';
import { students, courses } from '@/data/dummyData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Dummy assignment data
const assignmentsList = [
  { id: 1, name: 'Fractions Quiz', type: 'Quiz', maxScore: 100, weight: 15, date: 'Jan 18' },
  { id: 2, name: 'Linear Equations HW', type: 'Homework', maxScore: 50, weight: 10, date: 'Jan 16' },
  { id: 3, name: 'Variables Practice', type: 'Practice', maxScore: 30, weight: 5, date: 'Jan 14' },
  { id: 4, name: 'Midterm Exam', type: 'Exam', maxScore: 200, weight: 30, date: 'Jan 12' },
  { id: 5, name: 'Geometry Basics', type: 'Quiz', maxScore: 100, weight: 15, date: 'Jan 10' },
  { id: 6, name: 'Word Problems Set', type: 'Homework', maxScore: 40, weight: 10, date: 'Jan 8' },
  { id: 7, name: 'Unit 3 Project', type: 'Project', maxScore: 150, weight: 15, date: 'Jan 5' },
];

// Generate grades for each student
const generateGrades = () => {
  return students.map((student) => {
    const basePerformance = student.completionRate || 75;
    const grades = assignmentsList.map((assignment) => {
      const variance = Math.floor(Math.random() * 20) - 10;
      const pct = Math.min(100, Math.max(30, basePerformance + variance));
      return {
        assignmentId: assignment.id,
        score: Math.round((pct / 100) * assignment.maxScore),
        maxScore: assignment.maxScore,
        percentage: pct,
        submitted: Math.random() > 0.05,
        late: Math.random() > 0.85,
      };
    });
    const avgScore = Math.round(grades.reduce((sum, g) => sum + g.percentage, 0) / grades.length);
    return {
      ...student,
      grades,
      average: avgScore,
      trend: Math.random() > 0.4 ? 'up' : 'down',
      trendValue: Math.floor(Math.random() * 8) + 1,
    };
  });
};

const studentGrades = generateGrades();

const gradeDistribution = [
  { range: 'A (90-100)', count: studentGrades.filter(s => s.average >= 90).length, color: '#10B981' },
  { range: 'B (80-89)', count: studentGrades.filter(s => s.average >= 80 && s.average < 90).length, color: '#6366F1' },
  { range: 'C (70-79)', count: studentGrades.filter(s => s.average >= 70 && s.average < 80).length, color: '#F59E0B' },
  { range: 'D (60-69)', count: studentGrades.filter(s => s.average >= 60 && s.average < 70).length, color: '#EF4444' },
  { range: 'F (<60)', count: studentGrades.filter(s => s.average < 60).length, color: '#991B1B' },
];

const pieData = gradeDistribution.filter(d => d.count > 0);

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

const getScoreColor = (pct: number) => {
  if (pct >= 90) return 'text-success';
  if (pct >= 80) return 'text-primary';
  if (pct >= 70) return 'text-warning';
  return 'text-destructive';
};

const getScoreBg = (pct: number) => {
  if (pct >= 90) return 'bg-success/10';
  if (pct >= 80) return 'bg-primary/10';
  if (pct >= 70) return 'bg-warning/10';
  return 'bg-destructive/10';
};

export default function Gradebook() {
  const [selectedCourse, setSelectedCourse] = useState('period3');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'average'>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filteredStudents = studentGrades
    .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') {
        return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      return sortDir === 'asc' ? a.average - b.average : b.average - a.average;
    });

  const classAverage = Math.round(studentGrades.reduce((sum, s) => sum + s.average, 0) / studentGrades.length);
  const atRiskCount = studentGrades.filter(s => s.average < 70).length;
  const highPerformers = studentGrades.filter(s => s.average >= 90).length;

  const toggleSort = (col: 'name' | 'average') => {
    if (sortBy === col) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gradebook</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage student grades across all assignments
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-[220px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="period3">Period 3 - Algebra</SelectItem>
              <SelectItem value="period5">Period 5 - Pre-Algebra</SelectItem>
              <SelectItem value="period7">Period 7 - Geometry</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Class Average</p>
                <p className="text-3xl font-bold mt-1">{classAverage}%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Grade: <span className="font-semibold text-foreground">{getGradeLetter(classAverage)}</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Students</p>
                <p className="text-3xl font-bold mt-1">{studentGrades.length}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {assignmentsList.length} assignments graded
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Performers</p>
                <p className="text-3xl font-bold mt-1 text-success">{highPerformers}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Scoring 90%+ overall
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">At Risk</p>
                <p className="text-3xl font-bold mt-1 text-destructive">{atRiskCount}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Below 70% average
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  dataKey="count"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {gradeDistribution.map((d) => (
                <div key={d.range} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-muted-foreground">{d.range.split(' ')[0]}: {d.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gradebook Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
          <CardTitle className="text-base">Student Grades</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 w-[200px]"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left py-3 px-4 font-medium sticky left-0 bg-muted/30 z-10 min-w-[200px]">
                    <button onClick={() => toggleSort('name')} className="flex items-center gap-1 hover:text-primary transition-colors">
                      Student
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  {assignmentsList.map((a) => (
                    <th key={a.id} className="text-center py-3 px-3 font-medium min-w-[100px]">
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="text-xs text-muted-foreground">{a.type}</span>
                        <span className="text-xs font-medium truncate max-w-[90px]">{a.name}</span>
                        <span className="text-[10px] text-muted-foreground">/{a.maxScore}</span>
                      </div>
                    </th>
                  ))}
                  <th className="text-center py-3 px-4 font-medium min-w-[90px] sticky right-0 bg-muted/30 z-10">
                    <button onClick={() => toggleSort('average')} className="flex items-center gap-1 hover:text-primary transition-colors mx-auto">
                      Average
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-2 font-medium w-[40px]" />
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, idx) => (
                  <tr
                    key={student.id}
                    className={`border-b hover:bg-muted/20 transition-colors ${
                      student.average < 70 ? 'bg-destructive/[0.02]' : ''
                    }`}
                  >
                    <td className="py-3 px-4 sticky left-0 bg-card z-10">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{student.name}</p>
                          <div className="flex items-center gap-1.5">
                            {student.average < 70 && (
                              <AlertTriangle className="w-3 h-3 text-destructive" />
                            )}
                            {student.trend === 'up' ? (
                              <span className="flex items-center text-[11px] text-success">
                                <TrendingUp className="w-3 h-3 mr-0.5" />+{student.trendValue}%
                              </span>
                            ) : (
                              <span className="flex items-center text-[11px] text-destructive">
                                <TrendingDown className="w-3 h-3 mr-0.5" />-{student.trendValue}%
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    {student.grades.map((grade) => (
                      <td key={grade.assignmentId} className="text-center py-3 px-3">
                        {grade.submitted ? (
                          <div className="flex flex-col items-center">
                            <span className={`font-semibold text-sm ${getScoreColor(grade.percentage)}`}>
                              {grade.score}
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full mt-0.5 ${getScoreBg(grade.percentage)} ${getScoreColor(grade.percentage)}`}>
                              {grade.percentage}%
                            </span>
                            {grade.late && (
                              <span className="text-[9px] text-warning font-medium mt-0.5">LATE</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs">—</span>
                        )}
                      </td>
                    ))}
                    <td className="text-center py-3 px-4 sticky right-0 bg-card z-10">
                      <div className="flex flex-col items-center">
                        <span className={`text-lg font-bold ${getScoreColor(student.average)}`}>
                          {student.average}%
                        </span>
                        <Badge
                          variant="secondary"
                          className={`text-[10px] px-1.5 py-0 ${getScoreBg(student.average)} ${getScoreColor(student.average)} border-0`}
                        >
                          {getGradeLetter(student.average)}
                        </Badge>
                      </div>
                    </td>
                    <td className="text-center py-3 px-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <MoreVertical className="w-3.5 h-3.5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="w-4 h-4 mr-2" />
                            Email Student
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="w-4 h-4 mr-2" />
                            Email Parent
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



