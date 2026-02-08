import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Play,
  ArrowRight,
  Calendar,
  Target,
  BookOpen,
  Filter,
  SortAsc,
  Upload,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { courses } from '@/data/dummyData';

interface AssignmentItem {
  id: number;
  title: string;
  course: string;
  courseColor: string;
  type: 'lesson' | 'quiz' | 'homework' | 'project';
  dueDate: string;
  dueIn: string;
  points: number;
  status: 'not-started' | 'in-progress' | 'submitted' | 'graded' | 'late' | 'resubmit';
  progress?: number;
  score?: number;
  feedback?: string;
  description: string;
  attachments?: number;
}

const allAssignments: AssignmentItem[] = [
  {
    id: 1, title: 'Fractions Quiz', course: 'Algebra', courseColor: '#4F46E5', type: 'quiz',
    dueDate: 'Jan 22, 2024', dueIn: 'Due tomorrow', points: 100, status: 'in-progress', progress: 60,
    description: 'Complete the fractions lesson and take the quiz covering chapters 4-5.', attachments: 0,
  },
  {
    id: 2, title: 'Linear Equations Worksheet', course: 'Algebra', courseColor: '#4F46E5', type: 'homework',
    dueDate: 'Jan 23, 2024', dueIn: 'Due in 2 days', points: 50, status: 'not-started',
    description: 'Solve 20 linear equation problems. Show your work for full credit.', attachments: 1,
  },
  {
    id: 3, title: 'Water Cycle Lab Report', course: 'Science', courseColor: '#10B981', type: 'project',
    dueDate: 'Jan 25, 2024', dueIn: 'Due in 4 days', points: 150, status: 'in-progress', progress: 30,
    description: 'Write a detailed lab report on the water cycle experiment. Include hypothesis, data, and conclusion.', attachments: 2,
  },
  {
    id: 4, title: 'Pre-Algebra Unit Test', course: 'Pre-Algebra', courseColor: '#F59E0B', type: 'quiz',
    dueDate: 'Jan 26, 2024', dueIn: 'Due in 5 days', points: 200, status: 'not-started',
    description: 'Comprehensive test covering units 1-3. Calculator not allowed.', attachments: 0,
  },
  {
    id: 5, title: 'Geometry Shapes Worksheet', course: 'Geometry', courseColor: '#EF4444', type: 'homework',
    dueDate: 'Jan 20, 2024', dueIn: 'Submitted', points: 40, status: 'graded', score: 88,
    feedback: 'Good work! Review the area formula for trapezoids.',
    description: 'Identify and calculate properties of 2D shapes.', attachments: 1,
  },
  {
    id: 6, title: 'Shakespeare Sonnet Analysis', course: 'English', courseColor: '#8B5CF6', type: 'project',
    dueDate: 'Jan 19, 2024', dueIn: 'Submitted', points: 100, status: 'graded', score: 95,
    feedback: 'Excellent analysis! Your interpretation of Sonnet 18 was insightful.',
    description: 'Analyze one of Shakespeare\'s sonnets and write a 500-word essay.', attachments: 0,
  },
  {
    id: 7, title: 'Photosynthesis Diagram', course: 'Science', courseColor: '#10B981', type: 'homework',
    dueDate: 'Jan 18, 2024', dueIn: 'Submitted', points: 30, status: 'graded', score: 72,
    feedback: 'Good effort, but missing the light-dependent reactions. Please resubmit.',
    description: 'Draw and label a complete diagram of the photosynthesis process.', attachments: 1,
  },
  {
    id: 8, title: 'Coordinate Plane Pixel Art', course: 'Geometry', courseColor: '#EF4444', type: 'project',
    dueDate: 'Jan 28, 2024', dueIn: 'Due in 7 days', points: 75, status: 'not-started',
    description: 'Create a pixel art image by plotting points on the coordinate plane.', attachments: 0,
  },
];

export default function StudentAssignments() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const upcoming = allAssignments.filter(a => ['not-started', 'in-progress'].includes(a.status));
  const completed = allAssignments.filter(a => ['submitted', 'graded', 'resubmit'].includes(a.status));

  const getStatusBadge = (a: AssignmentItem) => {
    switch (a.status) {
      case 'graded':
        return <Badge className="bg-success/10 text-success border-success/20">{a.score}% • Graded</Badge>;
      case 'submitted':
        return <Badge className="bg-primary/10 text-primary border-primary/20">Submitted</Badge>;
      case 'in-progress':
        return <Badge className="bg-warning/10 text-warning border-warning/20">In Progress</Badge>;
      case 'late':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Late</Badge>;
      case 'resubmit':
        return <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">Resubmit</Badge>;
      default:
        return <Badge variant="secondary">Not Started</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return Target;
      case 'homework': return FileText;
      case 'project': return BookOpen;
      default: return Play;
    }
  };

  const getActionButton = (a: AssignmentItem) => {
    switch (a.status) {
      case 'not-started':
        return (
          <Button size="sm" asChild>
            <Link to={`/student/lesson/${a.id}`}>
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Start
            </Link>
          </Button>
        );
      case 'in-progress':
        return (
          <Button size="sm" asChild>
            <Link to={`/student/lesson/${a.id}`}>
              Continue
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </Button>
        );
      case 'graded':
        return (
          <Button size="sm" variant="outline">
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            Review
          </Button>
        );
      case 'resubmit':
        return (
          <Button size="sm" variant="outline" className="text-orange-500 border-orange-500/30 hover:bg-orange-500/10">
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Resubmit
          </Button>
        );
      default:
        return (
          <Button size="sm" variant="outline">
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            View
          </Button>
        );
    }
  };

  const totalPoints = allAssignments.reduce((sum, a) => sum + a.points, 0);
  const earnedPoints = completed.reduce((sum, a) => sum + (a.score ? (a.score / 100) * a.points : 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header Stats */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Assignments</h1>
        <p className="text-muted-foreground">Track your work across all classes</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcoming.length}</p>
                <p className="text-xs text-muted-foreground">Upcoming</p>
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
                <p className="text-2xl font-bold">{completed.length}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{Math.round(earnedPoints)}</p>
                <p className="text-xs text-muted-foreground">Points Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">1</p>
                <p className="text-xs text-muted-foreground">Due Tomorrow</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="upcoming" className="gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Upcoming ({upcoming.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed ({completed.length})
            </TabsTrigger>
            <TabsTrigger value="all" className="gap-1.5">
              All ({allAssignments.length})
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Upcoming */}
        <TabsContent value="upcoming" className="space-y-4">
          {upcoming.length === 0 ? (
            <Card className="p-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
              <h3 className="text-lg font-semibold">All caught up! 🎉</h3>
              <p className="text-muted-foreground mt-1">You don't have any upcoming assignments.</p>
            </Card>
          ) : (
            upcoming.map((a) => {
              const TypeIcon = getTypeIcon(a.type);
              return (
                <Card
                  key={a.id}
                  className="overflow-hidden hover:shadow-md transition-all duration-200"
                  style={{ borderLeftWidth: 4, borderLeftColor: a.courseColor }}
                >
                  <CardContent className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center shrink-0">
                          <TypeIcon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold">{a.title}</h3>
                            {getStatusBadge(a)}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">
                            {a.course} • {a.type.charAt(0).toUpperCase() + a.type.slice(1)} • {a.points} points
                          </p>
                          <p className="text-sm text-muted-foreground mt-1.5 line-clamp-1">{a.description}</p>

                          {a.status === 'in-progress' && a.progress !== undefined && (
                            <div className="flex items-center gap-3 mt-3">
                              <Progress value={a.progress} className="h-2 flex-1 max-w-xs" />
                              <span className="text-sm font-medium">{a.progress}%</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right hidden sm:block">
                          <p className={`text-sm font-medium ${a.dueIn.includes('tomorrow') ? 'text-warning' : 'text-muted-foreground'}`}>
                            {a.dueIn}
                          </p>
                          <p className="text-xs text-muted-foreground">{a.dueDate}</p>
                        </div>
                        {getActionButton(a)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        {/* Completed */}
        <TabsContent value="completed" className="space-y-4">
          {completed.map((a) => {
            const TypeIcon = getTypeIcon(a.type);
            return (
              <Card
                key={a.id}
                className="overflow-hidden hover:shadow-sm transition-all duration-200"
                style={{ borderLeftWidth: 4, borderLeftColor: a.courseColor }}
              >
                <CardContent className="p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center shrink-0">
                        <TypeIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold">{a.title}</h3>
                          {getStatusBadge(a)}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {a.course} • {a.type.charAt(0).toUpperCase() + a.type.slice(1)} • {a.points} points
                        </p>
                        {a.feedback && (
                          <p className="text-sm text-muted-foreground mt-2 italic bg-muted/30 px-3 py-1.5 rounded-lg">
                            💬 "{a.feedback}"
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      {a.score !== undefined && (
                        <div className={`text-3xl font-bold ${
                          a.score >= 90 ? 'text-success' :
                          a.score >= 80 ? 'text-primary' :
                          a.score >= 70 ? 'text-warning' :
                          'text-destructive'
                        }`}>
                          {a.score}%
                        </div>
                      )}
                      {getActionButton(a)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        {/* All */}
        <TabsContent value="all" className="space-y-4">
          {allAssignments.map((a) => {
            const TypeIcon = getTypeIcon(a.type);
            return (
              <Card
                key={a.id}
                className="overflow-hidden hover:shadow-sm transition-all duration-200"
                style={{ borderLeftWidth: 4, borderLeftColor: a.courseColor }}
              >
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center shrink-0">
                        <TypeIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold">{a.title}</h3>
                          {getStatusBadge(a)}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {a.course} • {a.dueDate} • {a.points} pts
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {a.score !== undefined && (
                        <span className={`text-xl font-bold ${
                          a.score >= 90 ? 'text-success' : a.score >= 80 ? 'text-primary' : a.score >= 70 ? 'text-warning' : 'text-destructive'
                        }`}>{a.score}%</span>
                      )}
                      {a.status === 'in-progress' && a.progress !== undefined && (
                        <div className="flex items-center gap-2">
                          <Progress value={a.progress} className="h-1.5 w-20" />
                          <span className="text-xs font-medium">{a.progress}%</span>
                        </div>
                      )}
                      {getActionButton(a)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}



