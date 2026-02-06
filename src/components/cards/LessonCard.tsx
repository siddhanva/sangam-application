import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Eye, 
  Users, 
  Star, 
  GitBranch, 
  Sparkles,
  BookOpen,
  Clock
} from 'lucide-react';
import { Lesson } from '@/data/dummyData';

interface LessonCardProps {
  lesson: Lesson;
  variant?: 'default' | 'compact' | 'library';
  showActions?: boolean;
}

export default function LessonCard({ lesson, variant = 'default', showActions = true }: LessonCardProps) {
  const getMasteryColor = (rate: number) => {
    if (rate >= 80) return 'text-success';
    if (rate >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getMasteryBg = (rate: number) => {
    if (rate >= 80) return 'bg-success/10';
    if (rate >= 60) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  if (variant === 'compact') {
    return (
      <div className="lesson-card p-4">
        <div className="flex gap-4">
          <img
            src={lesson.thumbnail}
            alt={lesson.title}
            className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm line-clamp-1">{lesson.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{lesson.creator}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className={`text-sm font-bold ${getMasteryColor(lesson.masteryRate)}`}>
                {lesson.masteryRate}%
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Star className="w-3 h-3" /> {lesson.rating}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'library') {
    return (
      <div className="lesson-card group">
        {/* Thumbnail */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={lesson.thumbnail}
            alt={lesson.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Tags overlay */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-primary/90 text-primary-foreground border-0 text-xs">
              {lesson.subject}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-white/90 text-foreground border-0 text-xs">
              {lesson.grade}
            </Badge>
          </div>
          
          {/* Mastery badge */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${getMasteryBg(lesson.masteryRate)} backdrop-blur-sm`}>
              <span className={`text-sm font-bold ${getMasteryColor(lesson.masteryRate)}`}>
                {lesson.masteryRate}% Mastery Rate
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <h3 className="font-semibold line-clamp-2 leading-tight">{lesson.title}</h3>
          
          {/* Creator */}
          <div className="flex items-center gap-2">
            <img
              src={lesson.creatorAvatar}
              alt={lesson.creator}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm text-muted-foreground">
              Created by <span className="text-foreground">{lesson.creator}</span>
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {lesson.studentCount.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <GitBranch className="w-4 h-4" />
              {lesson.forkCount}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              {lesson.rating}
            </span>
          </div>

          {/* AI Insight */}
          <div className="ai-insight-card">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">{lesson.aiInsight}</p>
            </div>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1" asChild>
                <Link to={`/teacher/library/lesson/${lesson.id}`}>Preview</Link>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <Link to={`/teacher/lesson/fork/${lesson.id}`}>
                  <GitBranch className="w-4 h-4 mr-1" />
                  Fork
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="lesson-card group">
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={lesson.thumbnail}
          alt={lesson.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-primary/90 text-primary-foreground border-0 text-xs">
            <BookOpen className="w-3 h-3 mr-1" />
            {lesson.subject}
          </Badge>
          <Badge variant="secondary" className="bg-white/90 text-foreground border-0 text-xs">
            {lesson.grade}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-semibold line-clamp-2 leading-tight">{lesson.title}</h3>
        
        {/* Stats row */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {lesson.viewCount}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {lesson.studentCount}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-warning text-warning" />
            {lesson.rating}
          </span>
          <span className="flex items-center gap-1">
            <GitBranch className="w-4 h-4" />
            {lesson.forkCount}
          </span>
        </div>

        {/* Performance indicator */}
        <div className={`flex items-center justify-between p-3 rounded-lg ${getMasteryBg(lesson.masteryRate)}`}>
          <span className="text-sm text-muted-foreground">Mastery Rate</span>
          <span className={`text-lg font-bold ${getMasteryColor(lesson.masteryRate)}`}>
            {lesson.masteryRate}%
          </span>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 pt-1">
            <Button variant="outline" size="sm" className="flex-1">
              View Analytics
            </Button>
            <Button variant="secondary" size="sm" className="flex-1">
              Edit Lesson
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
