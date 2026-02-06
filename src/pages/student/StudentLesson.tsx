import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  Maximize2,
  CheckCircle2,
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Clock,
} from 'lucide-react';
import { lessons } from '@/data/dummyData';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

export default function StudentLesson() {
  const { id } = useParams();
  const lesson = lessons.find((l) => l.id === Number(id)) || lessons[0];
  
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionCompleted, setSectionCompleted] = useState<boolean[]>(
    new Array(lesson.sections.length).fill(false)
  );
  const [showAIChat, setShowAIChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const section = lesson.sections[currentSection];
  const progress = ((currentSection + 1) / lesson.sections.length) * 100;

  const handleComplete = () => {
    const newCompleted = [...sectionCompleted];
    newCompleted[currentSection] = true;
    setSectionCompleted(newCompleted);
  };

  const handleNext = () => {
    if (currentSection < lesson.sections.length - 1) {
      handleComplete();
      setCurrentSection(currentSection + 1);
      setSelectedAnswer('');
      setQuizSubmitted(false);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: chatInput,
    };
    
    setChatMessages([...chatMessages, userMessage]);
    setChatInput('');
    
    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: getAIResponse(chatInput),
      };
      setChatMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const getAIResponse = (question: string): string => {
    const responses = [
      "Great question! A fraction represents parts of a whole. Think of it like slicing a pizza - if you cut it into 4 equal pieces and take 1, you have 1/4 (one-fourth) of the pizza.",
      "I can help with that! The numerator (top number) tells you how many parts you have, and the denominator (bottom number) tells you how many equal parts the whole is divided into.",
      "Let me explain it another way: imagine you have a chocolate bar with 8 squares. If you eat 3 squares, you've eaten 3/8 of the chocolate bar!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const allCompleted = sectionCompleted.every(Boolean);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-card border-b">
        <div className="flex items-center justify-between px-4 lg:px-6 h-14">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/student/dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Save & Exit
            </Link>
          </Button>
          
          <div className="flex items-center gap-4 flex-1 max-w-xl mx-4">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              Section {currentSection + 1} of {lesson.sections.length}
            </span>
            <Progress value={progress} className="h-2 flex-1" />
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm">12:34</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Section Content */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2">{section.title}</h1>
            <p className="text-muted-foreground capitalize">{section.type} • {section.duration}</p>
          </div>

          {/* Video Section */}
          {section.type === 'video' && (
            <Card className="mb-8 overflow-hidden">
              <div className="relative aspect-video bg-muted flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <Button size="lg" className="rounded-full w-16 h-16">
                  <Play className="w-8 h-8 ml-1" />
                </Button>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="text-white">
                    <Play className="w-5 h-5" />
                  </Button>
                  <Progress value={35} className="flex-1 h-1" />
                  <span className="text-white text-sm">1:45 / 5:00</span>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Volume2 className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Maximize2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Reading Section */}
          {section.type === 'reading' && (
            <Card className="mb-8">
              <CardContent className="p-6 prose prose-sm max-w-none">
                <p className="text-lg leading-relaxed">
                  Fractions are a fundamental concept in mathematics that help us describe parts of a whole. 
                  When we divide something into equal parts and take some of those parts, we're working with fractions.
                </p>
                <h3 className="text-xl font-semibold mt-6 mb-4">Understanding the Parts</h3>
                <p className="leading-relaxed">
                  Every fraction has two parts:
                </p>
                <ul className="space-y-2 list-disc pl-6">
                  <li><strong>Numerator</strong> - The top number tells us how many parts we have</li>
                  <li><strong>Denominator</strong> - The bottom number tells us how many equal parts the whole is divided into</li>
                </ul>
                <p className="mt-4 leading-relaxed">
                  For example, in the fraction 3/4, the numerator is 3 and the denominator is 4. 
                  This means we have 3 parts out of a total of 4 equal parts.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Activity Section */}
          {section.type === 'activity' && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">Pizza Fraction Builder</h3>
                    <p className="text-muted-foreground mt-2">
                      Click to start the interactive activity
                    </p>
                    <Button className="mt-4">
                      <Play className="w-4 h-4 mr-2" />
                      Start Activity
                    </Button>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  In this activity, you'll create your own pizza and divide it into fractions. 
                  Choose toppings and see how fractions represent different parts of your pizza!
                </p>
              </CardContent>
            </Card>
          )}

          {/* Quiz Section */}
          {section.type === 'quiz' && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="mb-6">
                  <span className="text-sm text-muted-foreground">Question 1 of 5</span>
                  <h3 className="text-xl font-semibold mt-2">
                    What fraction of the pizza is left if you eat 2 slices out of 8?
                  </h3>
                </div>

                <RadioGroup
                  value={selectedAnswer}
                  onValueChange={setSelectedAnswer}
                  className="space-y-3"
                  disabled={quizSubmitted}
                >
                  {['2/8', '6/8', '8/2', '2/6'].map((option) => (
                    <div
                      key={option}
                      className={`flex items-center space-x-3 p-4 rounded-lg border transition-colors ${
                        quizSubmitted && option === '6/8'
                          ? 'bg-success/10 border-success'
                          : quizSubmitted && selectedAnswer === option && option !== '6/8'
                          ? 'bg-destructive/10 border-destructive'
                          : selectedAnswer === option
                          ? 'bg-primary/10 border-primary'
                          : 'hover:bg-muted/50'
                      }`}
                    >
                      <RadioGroupItem value={option} id={option} />
                      <Label
                        htmlFor={option}
                        className="flex-1 cursor-pointer font-medium"
                      >
                        {option}
                      </Label>
                      {quizSubmitted && option === '6/8' && (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      )}
                    </div>
                  ))}
                </RadioGroup>

                {quizSubmitted && (
                  <div className="mt-6 p-4 bg-success/10 rounded-lg border border-success/30">
                    <p className="font-medium text-success">Correct! 🎉</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      If you eat 2 slices out of 8, there are 6 slices left. So the fraction remaining is 6/8.
                    </p>
                  </div>
                )}

                {!quizSubmitted && (
                  <Button
                    className="mt-6"
                    onClick={() => setQuizSubmitted(true)}
                    disabled={!selectedAnswer}
                  >
                    Submit Answer
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Mark as Complete */}
          <div className="flex items-center gap-3 mb-8">
            <Checkbox
              id="complete"
              checked={sectionCompleted[currentSection]}
              onCheckedChange={(checked) => {
                const newCompleted = [...sectionCompleted];
                newCompleted[currentSection] = !!checked;
                setSectionCompleted(newCompleted);
              }}
            />
            <Label htmlFor="complete" className="text-sm">
              Mark this section as complete
            </Label>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <footer className="sticky bottom-0 bg-card border-t">
        <div className="flex items-center justify-between px-4 lg:px-6 h-16">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentSection === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {/* Progress Dots */}
          <div className="hidden sm:flex items-center gap-2">
            {lesson.sections.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSection(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  index === currentSection
                    ? 'bg-primary'
                    : sectionCompleted[index]
                    ? 'bg-success'
                    : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>

          {currentSection === lesson.sections.length - 1 ? (
            <Button variant="hero" onClick={handleComplete} asChild>
              <Link to="/student/dashboard">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Complete Lesson
              </Link>
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </footer>

      {/* AI Help Button */}
      <button
        onClick={() => setShowAIChat(true)}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-purple-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <Sparkles className="w-6 h-6" />
      </button>

      {/* AI Chat Panel */}
      {showAIChat && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-card border-l shadow-xl z-50 flex flex-col animate-slide-up">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">AI Study Helper</h3>
                <p className="text-xs text-muted-foreground">Ask me anything!</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setShowAIChat(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Hi! I'm here to help you understand the lesson. Ask me any question!
                </p>
                <div className="mt-4 space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setChatInput("What is a fraction?");
                      handleSendMessage();
                    }}
                  >
                    What is a fraction?
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setChatInput("Can you give me an example?");
                      handleSendMessage();
                    }}
                  >
                    Can you give me an example?
                  </Button>
                </div>
              </div>
            )}

            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-gradient-to-br from-primary to-purple-600 text-white'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Ask a question..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button size="icon" onClick={handleSendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
