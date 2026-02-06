import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  GitBranch,
  Star,
  Trophy,
  Users,
  Eye,
  Clock,
  CheckCircle2,
  Play,
  FileText,
  Sparkles,
  BookOpen,
  ChevronDown,
  ArrowRight,
  ThumbsUp,
  Bookmark,
  Share2,
  ExternalLink,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { lessons, lessonVersions, lessonReviews } from '@/data/dummyData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

export default function LessonDetail() {
  const { id } = useParams();
  const lesson = lessons.find((l) => l.id === Number(id)) || lessons[0];

  const performanceData = [
    { range: '0-50%', students: 12, color: '#EF4444' },
    { range: '51-70%', students: 45, color: '#F59E0B' },
    { range: '71-85%', students: 156, color: '#4F46E5' },
    { range: '86-100%', students: 234, color: '#10B981' },
  ];

  const masteryTrend = [
    { month: 'Aug', mastery: 62 },
    { month: 'Sep', mastery: 65 },
    { month: 'Oct', mastery: 68 },
    { month: 'Nov', mastery: 72 },
    { month: 'Dec', mastery: 75 },
    { month: 'Jan', mastery: 78 },
  ];

  const sectionTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'reading':
        return <FileText className="w-4 h-4" />;
      case 'activity':
        return <Sparkles className="w-4 h-4" />;
      case 'quiz':
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative h-[300px] lg:h-[350px] overflow-hidden">
        <img
          src={lesson.thumbnail}
          alt={lesson.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 pb-8 w-full">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className="bg-primary text-primary-foreground border-0">
                {lesson.subject}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-0 backdrop-blur">
                {lesson.grade}
              </Badge>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
              {lesson.title}
            </h1>
            
            <div className="flex items-center gap-4 text-white/90 mb-6">
              <img
                src={lesson.creatorAvatar}
                alt={lesson.creator}
                className="w-10 h-10 rounded-full border-2 border-white/30"
              />
              <div>
                <p className="font-medium">Created by {lesson.creator}</p>
                <p className="text-sm text-white/70">{lesson.creatorSchool}</p>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-success" />
                <span className="text-xl font-bold text-white">{lesson.masteryRate}%</span>
                <span className="text-white/70">Mastery</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-warning text-warning" />
                <span className="text-xl font-bold text-white">{lesson.rating}</span>
                <span className="text-white/70">Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-purple-400" />
                <span className="text-xl font-bold text-white">{lesson.forkCount}</span>
                <span className="text-white/70">Forks</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button variant="hero" size="lg" asChild>
                <Link to={`/teacher/lesson/fork/${lesson.id}`}>
                  <GitBranch className="w-5 h-5 mr-2" />
                  Fork This Lesson
                </Link>
              </Button>
              <Button variant="secondary" size="lg" className="bg-white/20 text-white border-0 hover:bg-white/30">
                <Eye className="w-5 h-5 mr-2" />
                Preview as Student
              </Button>
              <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                <Bookmark className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About This Lesson</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{lesson.description}</p>
                
                <div>
                  <h4 className="font-semibold mb-2">Learning Objectives</h4>
                  <ul className="space-y-2">
                    {lesson.objectives.map((obj, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Materials Needed</h4>
                    <p className="text-sm text-muted-foreground">
                      {lesson.materials.join(', ')}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Time Required</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {lesson.timeRequired}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lesson Structure */}
            <Card>
              <CardHeader>
                <CardTitle>Lesson Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lesson.sections.map((section, index) => (
                    <Collapsible key={section.id}>
                      <CollapsibleTrigger className="w-full">
                        <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            {sectionTypeIcon(section.type)}
                            <Badge variant="secondary" className="capitalize text-xs">
                              {section.type}
                            </Badge>
                          </div>
                          <span className="font-medium flex-1 text-left">{section.title}</span>
                          <span className="text-sm text-muted-foreground">{section.duration}</span>
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="p-4 pl-16 text-sm text-muted-foreground">
                          Preview content for {section.title} would appear here.
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overall">
                  <TabsList className="mb-6">
                    <TabsTrigger value="overall">Overall Performance</TabsTrigger>
                    <TabsTrigger value="engagement">Engagement</TabsTrigger>
                    <TabsTrigger value="comparison">Comparison</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overall" className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-success/10">
                        <p className="text-sm text-muted-foreground">Average Mastery Rate</p>
                        <p className="text-3xl font-bold text-success">{lesson.masteryRate}%</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Network avg: 65% <span className="text-success">(+13%)</span>
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/10">
                        <p className="text-sm text-muted-foreground">Total Students</p>
                        <p className="text-3xl font-bold text-primary">{lesson.studentCount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Across {lesson.forkCount} teachers
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-4">Student Performance Distribution</h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Bar dataKey="students" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-4">Mastery Rate Over Time</h4>
                      <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={masteryTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} domain={[50, 100]} />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="mastery"
                            stroke="#10B981"
                            strokeWidth={2}
                            dot={{ fill: '#10B981' }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                      <p className="text-sm text-muted-foreground text-center mt-2">
                        ↑ Performance increased 12% since v2.0
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="engagement">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <span>Average time spent</span>
                        <span className="font-semibold">24 minutes</span>
                        <Badge variant="secondary">Expected: 30 min</Badge>
                      </div>
                      <h4 className="font-semibold">Section Engagement</h4>
                      {lesson.sections.map((section) => (
                        <div key={section.id} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>{section.title}</span>
                            <span className="text-muted-foreground">{section.duration}</span>
                          </div>
                          <Progress value={Math.random() * 40 + 60} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="comparison">
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 rounded-lg border">
                          <p className="text-sm text-muted-foreground">This Lesson</p>
                          <p className="text-2xl font-bold text-success">{lesson.masteryRate}%</p>
                        </div>
                        <div className="p-4 rounded-lg border">
                          <p className="text-sm text-muted-foreground">Similar Lessons</p>
                          <p className="text-2xl font-bold">65%</p>
                        </div>
                        <div className="p-4 rounded-lg border">
                          <p className="text-sm text-muted-foreground">Improvement</p>
                          <p className="text-2xl font-bold text-success">+20%</p>
                        </div>
                      </div>
                      <p className="text-center text-muted-foreground">
                        This lesson performs 20% better than similar fractions lessons
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Version History */}
            <Card>
              <CardHeader>
                <CardTitle>Version History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                  <div className="space-y-6">
                    {lessonVersions.map((version, index) => (
                      <div key={version.version} className="relative pl-10">
                        <div className={`absolute left-2.5 w-3 h-3 rounded-full ${
                          version.current ? 'bg-primary' : 'bg-muted-foreground/30'
                        }`} />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">Version {version.version}</span>
                            {version.current && (
                              <Badge variant="secondary" className="text-xs">Current</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Updated {version.date} by {version.author}
                          </p>
                          <p className="text-sm">{version.changes}</p>
                          {version.performance.before > 0 && (
                            <p className="text-sm text-success">
                              Performance: {version.performance.before}% → {version.performance.after}%
                            </p>
                          )}
                          {!version.current && (
                            <Button variant="link" size="sm" className="p-0 h-auto text-primary">
                              View this version
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Teacher Reviews</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {lesson.rating} out of 5 ({lessonReviews.length} ratings)
                  </p>
                </div>
                <Button>Write a Review</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {lessonReviews.map((review) => (
                    <div key={review.id} className="border-b last:border-0 pb-6 last:pb-0">
                      <div className="flex items-start gap-4">
                        <img
                          src={review.teacherAvatar}
                          alt={review.teacherName}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{review.teacherName}</p>
                              <p className="text-sm text-muted-foreground">{review.teacherSchool}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: review.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{review.date}</p>
                          <p className="mt-3">{review.comment}</p>
                          <button className="flex items-center gap-2 mt-3 text-sm text-muted-foreground hover:text-foreground">
                            <ThumbsUp className="w-4 h-4" />
                            {review.helpful} teachers found helpful
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="hero" asChild>
                  <Link to={`/teacher/lesson/fork/${lesson.id}`}>
                    <GitBranch className="w-4 h-4 mr-2" />
                    Fork This Lesson
                  </Link>
                </Button>
                <Button className="w-full" variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview as Student
                </Button>
                <Button className="w-full" variant="outline">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save to Bookmarks
                </Button>
                <Button className="w-full" variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Link
                </Button>
              </CardContent>
            </Card>

            {/* Creator Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Creator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <img
                    src={lesson.creatorAvatar}
                    alt={lesson.creator}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{lesson.creator}</p>
                    <p className="text-sm text-muted-foreground">{lesson.creatorSchool}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      4.9
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lessons shared</span>
                    <span>12</span>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="secondary">
                  Follow
                </Button>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Best For:</p>
                  <div className="space-y-1">
                    {['Visual learners', 'Middle school students', 'Classes 20-30 students'].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">May Need Adaptation:</p>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>• Advanced students - add challenge problems</p>
                    <p>• ELL students - vocabulary support</p>
                  </div>
                </div>
                <Button variant="link" className="p-0 h-auto text-sm">
                  View successful modifications
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>

            {/* Usage Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Usage Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Used in classrooms
                  </span>
                  <span className="font-medium">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <GitBranch className="w-4 h-4" />
                    Times forked
                  </span>
                  <span className="font-medium">{lesson.forkCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Total views
                  </span>
                  <span className="font-medium">{lesson.viewCount.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
