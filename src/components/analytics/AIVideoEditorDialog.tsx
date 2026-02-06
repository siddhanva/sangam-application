import { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Play,
  Pause,
  RotateCcw,
  Send,
  Loader2,
  Check,
  Sparkles,
  Video,
  Wand2,
  Volume2,
  Maximize2,
} from 'lucide-react';
import { LessonInsight } from '@/data/lessonInsights';

interface AIVideoEditorDialogProps {
  insight: LessonInsight;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToLesson: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "I've generated a supplementary video based on the insight. You can preview it on the left. Let me know if you'd like any changes — for example, adjusting the pacing, adding more examples, or changing the visual style.",
  },
];

export default function AIVideoEditorDialog({
  insight,
  open,
  onOpenChange,
  onAddToLesson,
}: AIVideoEditorDialogProps) {
  const [isGenerating, setIsGenerating] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [added, setAdded] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulate initial generation
  useEffect(() => {
    if (open && isGenerating) {
      const timer = setTimeout(() => setIsGenerating(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [open, isGenerating]);

  // Reset state on open
  useEffect(() => {
    if (open) {
      setIsGenerating(true);
      setIsPlaying(false);
      setProgress(0);
      setMessages(initialMessages);
      setInputValue('');
      setAdded(false);
    }
  }, [open]);

  // Scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate playback
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return p + 0.5;
        });
      }, 100);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const handleSend = async () => {
    if (!inputValue.trim() || isSending) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSending(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1500));

    const responses: Record<string, string> = {
      default:
        "Got it! I've updated the video with your feedback. The new version should better address the student struggle point. Preview the changes on the left.",
    };

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responses.default,
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsSending(false);
    // Reset playback to show "new" version
    setProgress(0);
    setIsPlaying(false);
  };

  const handleAddToLesson = () => {
    setAdded(true);
    onAddToLesson();
  };

  const fixTitle = insight.suggestedFix?.title || 'Supplementary Video';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="px-6 pt-6 pb-3 border-b">
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Video Editor — {fixTitle}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col lg:flex-row h-[70vh]">
          {/* Left: Video Preview */}
          <div className="flex-1 flex flex-col p-6 border-r">
            <div className="flex-1 rounded-xl bg-muted/80 flex items-center justify-center relative overflow-hidden">
              {isGenerating ? (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  <p className="text-sm font-medium">Generating video...</p>
                  <p className="text-xs">Analyzing student struggle points</p>
                </div>
              ) : (
                <>
                  {/* Simulated video frame */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                        <Video className="w-10 h-10 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{fixTitle}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          AI-Generated • 3:24
                        </p>
                      </div>
                      {isPlaying && (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground">
                            <Wand2 className="w-3 h-3 animate-pulse text-primary" />
                            Playing preview...
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Play/pause overlay */}
                  {!isPlaying && (
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors z-10"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                        <Play className="w-7 h-7 text-primary-foreground ml-1" />
                      </div>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Video controls */}
            {!isGenerating && (
              <div className="mt-3 space-y-2">
                {/* Progress bar */}
                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => {
                        setProgress(0);
                        setIsPlaying(false);
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    <span className="text-xs text-muted-foreground ml-2">
                      {Math.floor((progress / 100) * 204)}s / 3:24
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                    <Maximize2 className="w-4 h-4 text-muted-foreground ml-2" />
                  </div>
                </div>

                {/* Add to lesson button */}
                <div className="pt-2">
                  {added ? (
                    <div className="flex items-center gap-2 text-sm text-success font-medium justify-center py-2">
                      <Check className="w-5 h-5" />
                      Added to lesson as supplementary content
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleAddToLesson}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Add to Lesson
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Chat Panel */}
          <div className="w-full lg:w-[360px] flex flex-col bg-muted/30">
            <div className="px-4 py-3 border-b bg-card">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-primary" />
                Edit with AI
              </h3>
              <p className="text-xs text-muted-foreground">
                Describe changes to refine the video
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <Card
                    className={`px-3 py-2 max-w-[85%] text-sm shadow-none ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground border-0'
                        : 'bg-card'
                    }`}
                  >
                    {msg.content}
                  </Card>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <Card className="px-3 py-2 bg-card shadow-none">
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  </Card>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick suggestions */}
            {messages.length <= 2 && !isSending && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {[
                  'Slow down the pacing',
                  'Add more visual examples',
                  'Make it simpler',
                  'Add a summary slide',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInputValue(suggestion);
                    }}
                    className="text-xs px-2.5 py-1 rounded-full border bg-card hover:bg-accent transition-colors text-muted-foreground"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t bg-card">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <Input
                  placeholder="Describe changes..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isSending || isGenerating}
                  className="text-sm"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!inputValue.trim() || isSending || isGenerating}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
