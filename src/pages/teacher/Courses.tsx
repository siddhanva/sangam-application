<<<<<<< HEAD
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
=======
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
<<<<<<< HEAD
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Users, BookOpen, ClipboardList, MoreVertical, ArrowRight, TrendingUp, TrendingDown, Clock, Calendar } from 'lucide-react';
import { courses, assignments, students } from '@/data/dummyData';
import { useToast } from '@/hooks/use-toast';

export default function Courses() {
  const [createOpen, setCreateOpen] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');
  const { toast } = useToast();

  const handleCreateCourse = () => {
    if (newCourseName.trim()) {
      toast({
        title: "Course Created",
        description: `"${newCourseName}" has been created successfully.`,
      });
      setCreateOpen(false);
      setNewCourseName('');
    }
  };

  const handleAction = (action: string, courseName: string) => {
    toast({
      title: action,
      description: `${action} for "${courseName}".`,
    });
  };

=======
import { Plus, Users, BookOpen, ClipboardList, MoreVertical, ArrowRight } from 'lucide-react';
import { courses } from '@/data/dummyData';

export default function Courses() {
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>
          <p className="text-muted-foreground mt-1">
            Organize your classes and track student progress
          </p>
        </div>
<<<<<<< HEAD
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Course
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
              <DialogDescription>
                Add a new course to your dashboard. You can configure it further after creation.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="courseName">Course Name</Label>
                <Input
                  id="courseName"
                  placeholder="e.g., Period 2 - 7th Grade Science"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="courseCode">Course Code</Label>
                <Input id="courseCode" placeholder="e.g., SCI-702" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="period">Period</Label>
                <Input id="period" placeholder="e.g., 2nd Period" />
              </div>
              <Button onClick={handleCreateCourse} className="w-full">Create Course</Button>
            </div>
          </DialogContent>
        </Dialog>
=======
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Course
        </Button>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
      </div>

      {/* Course Grid */}
      <div className="grid md:grid-cols-2 gap-6">
<<<<<<< HEAD
        {courses.map((course) => {
          const courseAssignments = assignments.filter(a => a.courseId === course.id);
          const recentStudents = students.slice(0, 5);
          const trendUp = course.avgPerformance >= 78;

          return (
            <Card
              key={course.id}
              className="overflow-hidden hover:shadow-medium transition-all duration-200"
              style={{ borderLeftWidth: 4, borderLeftColor: course.color }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{course.name}</h3>
                      <Badge variant="secondary" className="text-xs">{course.period}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{course.code}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleAction('Edit Course', course.name)}>
                        Edit Course
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAction('View Roster', course.name)}>
                        View Roster
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAction('Post Announcement', course.name)}>
                        Post Announcement
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAction('Archive Course', course.name)} className="text-destructive">
                        Archive Course
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-semibold">{course.studentCount}</p>
                      <p className="text-xs text-muted-foreground">Students</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-semibold">{course.activeAssignments}</p>
                      <p className="text-xs text-muted-foreground">Active</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {trendUp ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-warning" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">{course.avgPerformance}%</p>
                      <p className="text-xs text-muted-foreground">Avg Score</p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-muted-foreground">Class Average</span>
                    <span className="font-semibold">{course.avgPerformance}%</span>
                  </div>
                  <Progress value={course.avgPerformance} className="h-2" />
                </div>

                {/* Recent Students Avatars */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex -space-x-2">
                    {recentStudents.map((s) => (
                      <img
                        key={s.id}
                        src={s.avatar}
                        alt={s.name}
                        className="w-7 h-7 rounded-full border-2 border-background object-cover"
                        title={s.name}
                      />
                    ))}
                    {course.studentCount > 5 && (
                      <div className="w-7 h-7 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                        <span className="text-[10px] font-medium text-muted-foreground">+{course.studentCount - 5}</span>
                      </div>
                    )}
                  </div>
                  {courseAssignments.length > 0 && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      Next due: {courseAssignments[0].dueDate}
                    </div>
                  )}
                </div>

                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link to={`/teacher/courses/${course.id}`}>
                    View Course
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
=======
        {courses.map((course) => (
          <Card
            key={course.id}
            className="overflow-hidden hover:shadow-medium transition-shadow"
            style={{ borderLeftWidth: 4, borderLeftColor: course.color }}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{course.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{course.code}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Course</DropdownMenuItem>
                    <DropdownMenuItem>View Roster</DropdownMenuItem>
                    <DropdownMenuItem>Post Announcement</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {course.studentCount} students
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {course.activeAssignments} active lessons
                </span>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Class Average</span>
                    <span className="font-semibold">{course.avgPerformance}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${course.avgPerformance}%` }}
                    />
                  </div>
                </div>
              </div>

              <Button className="w-full mt-6" variant="outline" asChild>
                <Link to={`/teacher/courses/${course.id}`}>
                  View Course
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
      </div>
    </div>
  );
}
