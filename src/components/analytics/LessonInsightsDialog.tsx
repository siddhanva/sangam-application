import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  AlertTriangle,
  XCircle,
  TrendingDown,
  CheckCircle2,
  Video,
  FileText,
  Sparkles,
  Loader2,
  Check,
} from 'lucide-react';
import { Lesson } from '@/data/dummyData';
import { LessonInsight, lessonInsights } from '@/data/lessonInsights';

interface LessonInsightsDialogProps {
  lesson: Lesson;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LessonInsightsDialog({
  lesson,
  open,
  onOpenChange,
}: LessonInsightsDialogProps) {
  const insights = lessonInsights[lesson.id] || [];
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [generatedIds, setGeneratedIds] = useState<Set<string>>(new Set());

  const getInsightIcon = (type: LessonInsight['type']) => {
    switch (type) {
      case 'error': return <XCircle className="w-5 h-5 text-destructive" />;
      case 'struggle': return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'drop-off': return <TrendingDown className="w-5 h-5 text-orange-500" />;
      case 'positive': return <CheckCircle2 className="w-5 h-5 text-success" />;
    }
  };

  const getSeverityColor = (severity: LessonInsight['severity']) => {
    switch (severity) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-success/10 text-success border-success/20';
    }
  };

  const getFixIcon = (type: string) => {
    switch (type) {
      case 'supplementary-video': return <Video className="w-4 h-4" />;
      case 'practice-problems': return <FileText className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const handleGenerateFix = async (insight: LessonInsight) => {
    if (!insight.suggestedFix) return;
    setGeneratingId(insight.id);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2500));
    setGeneratingId(null);
    setGeneratedIds(prev => new Set(prev).add(insight.id));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <img
              src={lesson.thumbnail}
              alt={lesson.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div>
              <span className="block">{lesson.title}</span>
              <span className="text-sm font-normal text-muted-foreground">
                {lesson.subject} • {lesson.grade} • {lesson.masteryRate}% mastery
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>

        {insights.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>No detailed insights available for this lesson yet.</p>
          </div>
        ) : (
          <div className="space-y-4 mt-2">
            {insights.map((insight) => (
              <Card
                key={insight.id}
                className={`border ${
                  insight.type === 'positive' ? 'border-success/20' : 'border-border'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">{getInsightIcon(insight.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h4 className="font-semibold text-sm">{insight.title}</h4>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${getSeverityColor(insight.severity)}`}
                        >
                          {insight.metric}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {insight.description}
                      </p>

                      {insight.suggestedFix && (
                        <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-1">
                            <Sparkles className="w-4 h-4" />
                            Suggested Fix
                          </div>
                          <p className="text-sm font-medium">
                            {insight.suggestedFix.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {insight.suggestedFix.description}
                          </p>

                          {generatedIds.has(insight.id) ? (
                            <div className="mt-2 flex items-center gap-2 text-sm text-success">
                              <Check className="w-4 h-4" />
                              Added to lesson as supplementary content
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              className="mt-2"
                              onClick={() => handleGenerateFix(insight)}
                              disabled={generatingId !== null}
                            >
                              {generatingId === insight.id ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                                  Generating...
                                </>
                              ) : (
                                <>
                                  {getFixIcon(insight.suggestedFix!.type)}
                                  <span className="ml-1.5">
                                    Create {insight.suggestedFix!.type === 'supplementary-video'
                                      ? 'supplementary video'
                                      : insight.suggestedFix!.type === 'practice-problems'
                                      ? 'practice set'
                                      : 'supplement'
                                    } for "{insight.suggestedFix!.title.split(' - ')[0]}"
                                  </span>
                                </>
                              )}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
