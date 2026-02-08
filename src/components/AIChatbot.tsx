import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sparkles,
  X,
  Send,
  Bot,
  Minimize2,
  Maximize2,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  GraduationCap,
  Lightbulb,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';
import { moderateContent, type ModerationResult, type FlagSeverity } from '@/utils/contentModeration';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  liked?: boolean;
  disliked?: boolean;
  flagged?: boolean;
  flagSeverity?: FlagSeverity;
}

// ─── TEACHER CHATBOT CONFIG ────────────────────────────────────────

const teacherPrompts = [
  "Help me create a quiz on fractions",
  "Write a rubric for a science project",
  "Give me discussion prompts for the water cycle",
  "How can I differentiate this lesson?",
  "Suggest bell-ringer activities for algebra",
  "Help me write feedback for a struggling student",
];

const teacherResponses: Record<string, string> = {
  'quiz': `Here's a **quiz template on Fractions** you can customize: 📝

**Quiz: Understanding Fractions** (25 pts)

**Part A — Multiple Choice (2 pts each)**
1. Which fraction is equivalent to 2/4?
   a) 3/6  b) 1/3  c) 1/2  d) Both a & c ✓

2. What is the LCD of 1/3 and 1/5?
   a) 8  b) 15  c) 3  d) 5

3. Which is greater: 3/8 or 5/12?
   a) 3/8  b) 5/12  c) They're equal

**Part B — Short Answer (3 pts each)**
4. Simplify 12/18 to lowest terms. Show work.
5. Add 2/5 + 1/3. Show all steps.

**Part C — Word Problem (5 pts)**
6. A recipe calls for 3/4 cup of flour. If you want to make 2.5 batches, how much flour do you need?

Want me to adjust the difficulty, add more questions, or create an answer key?`,

  'rubric': `Here's a **Science Project Rubric** ready to use: 📊

| Criteria | Exemplary (4) | Proficient (3) | Developing (2) | Beginning (1) |
|----------|--------------|----------------|----------------|---------------|
| **Hypothesis** | Clear, testable, shows deep understanding | Testable and relevant | Somewhat testable | Missing or unclear |
| **Procedure** | Detailed, repeatable, all variables controlled | Mostly clear, minor gaps | Some steps unclear | Incomplete or missing |
| **Data Collection** | Thorough, organized, multiple trials | Adequate data, organized | Some data, loosely organized | Insufficient data |
| **Analysis** | Insightful conclusions, addresses hypothesis | Sound conclusions | Basic analysis | No real analysis |
| **Presentation** | Polished, visual aids, engages audience | Clear and organized | Somewhat organized | Hard to follow |

**Total: ___ / 20**

**Grading Scale:**
- A: 18-20 | B: 15-17 | C: 12-14 | D: 10-11 | F: Below 10

Would you like me to modify the criteria or add a self-assessment component?`,

  'discussion': `Here are **discussion prompts for the Water Cycle** 💧:

**Warm-up (Think-Pair-Share):**
- "If all the world's water evaporated tomorrow, what would happen to life on Earth?"

**Core Discussion Questions:**
1. 🔄 "Why is the water cycle called a *cycle* and not a *process*? What makes it different?"
2. ☀️ "How would the water cycle change if Earth was closer to the sun? Further away?"
3. 🏙️ "How do cities and concrete affect the water cycle compared to forests?"
4. 🌡️ "Climate change is increasing evaporation rates. What chain reactions might this cause?"

**Extension / Debate:**
- "Should humans try to control the water cycle (cloud seeding, desalination)? What are the ethical considerations?"

**Formative Check:**
- Have students draw the water cycle from memory, then compare with a partner.

Want me to create a Socratic seminar version or add scaffolding for ELL students?`,

  'differentiate': `Here are **differentiation strategies** for your lesson: 🎯

**For Struggling Learners:**
- Provide graphic organizers pre-filled with key terms
- Use manipulatives (fraction tiles, base-10 blocks)
- Break the lesson into smaller chunks with check-ins
- Pair with a "study buddy" for collaborative work

**For On-Level Learners:**
- Standard lesson delivery with guided practice
- Include real-world application problems
- Offer choice boards for practice activities

**For Advanced Learners:**
- Extension problems with multi-step reasoning
- "Become the teacher" — have them create their own problems
- Cross-curricular connections (fractions in music, art, cooking)
- Independent research mini-project

**For ELL Students:**
- Visual vocabulary wall with illustrations
- Sentence frames for mathematical explanations
- Allow use of native language for concept processing
- Pre-teach key academic vocabulary

**Universal Design Tips:**
- Multiple representations (visual, verbal, hands-on)
- Flexible grouping that changes weekly
- Clear learning targets posted and referenced

Which group would you like me to develop materials for specifically?`,

  'bell': `Here are **bell-ringer activities for Algebra** 🔔:

**Monday — Number Crunch:**
"Solve for x: 3(x - 2) = 15. Show each step."

**Tuesday — Error Analysis:**
"A student wrote: 2x + 4 = 10, so 2x = 14. Find and fix the mistake."

**Wednesday — Visual Algebra:**
"Draw a balance scale that represents the equation 4x + 1 = 9."

**Thursday — Real World:**
"A phone plan charges $20/month + $0.10/text. Write an equation for the total cost (C) based on number of texts (t). How many texts can you send for $35?"

**Friday — Challenge:**
"Create your OWN equation that has the solution x = -3. Make it at least 2 steps to solve."

**Tips for effective bell-ringers:**
- Project a 3-minute timer ⏰
- Rotate between skills to spiral review
- Use as formative data — collect every Friday

Want me to generate a whole month's worth, or focus on a specific algebra topic?`,

  'feedback': `Here are **templates for feedback** to a struggling student: 💬

**Growth-Mindset Approach:**
> "I can see you worked really hard on problems 1-3, and your setup was correct! The part where the solution went off track was [specific step]. This is a common challenge — it means you're pushing into new territory. Let's work on this together."

**Specific & Actionable:**
> "Your understanding of [concept they got right] is solid. For [concept they struggled with], try this strategy: [specific strategy]. I've marked two problems for you to retry — come see me during office hours if you want to work through them together."

**Encouragement + Next Steps:**
> "Your effort on this assignment shows real persistence. I noticed you're strongest at [strength], which is great! The area to focus on is [specific skill]. Here's a 5-minute practice sheet that targets exactly that. I believe in your ability to master this."

**Things to AVOID in feedback:**
❌ "You need to try harder" (vague)
❌ "This is wrong" without explaining why
❌ Comparing to other students
❌ Only marking what's wrong — celebrate what's right too

**Pro tip:** Keep a feedback log so you can reference growth over time in parent conferences.

Want me to draft specific feedback for a particular assignment or subject?`,

  'default': `I'm here to help you with anything teaching-related! 🍎

Here's what I can do:

📝 **Assignments & Quizzes** — Create, modify, or generate answer keys
📊 **Rubrics** — Build grading rubrics for any project type
💬 **Discussion Prompts** — Generate thought-provoking questions
🎯 **Differentiation** — Adapt lessons for diverse learners
📣 **Student Feedback** — Draft constructive, growth-oriented comments
📅 **Lesson Planning** — Bell-ringers, activities, pacing guides
📈 **Data Analysis** — Help interpret student performance patterns

Just tell me what you need, and I'll get you a ready-to-use resource!`
};

function getTeacherResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('quiz') || lower.includes('test') || lower.includes('assessment') || lower.includes('question')) return teacherResponses['quiz'];
  if (lower.includes('rubric') || lower.includes('grading') || lower.includes('grade') || lower.includes('score')) return teacherResponses['rubric'];
  if (lower.includes('discussion') || lower.includes('prompt') || lower.includes('water cycle') || lower.includes('socratic')) return teacherResponses['discussion'];
  if (lower.includes('differentiat') || lower.includes('scaffold') || lower.includes('ell') || lower.includes('struggling')) return teacherResponses['differentiate'];
  if (lower.includes('bell') || lower.includes('warm up') || lower.includes('warm-up') || lower.includes('opener') || lower.includes('bell-ringer')) return teacherResponses['bell'];
  if (lower.includes('feedback') || lower.includes('comment') || lower.includes('struggling student') || lower.includes('parent')) return teacherResponses['feedback'];
  return teacherResponses['default'];
}

// ─── STUDENT CHATBOT CONFIG (Socratic / Never gives answers) ───────

const studentPrompts = [
  "I'm stuck on this fraction problem",
  "Can you help me understand equations?",
  "I don't get the water cycle",
  "How do I start this assignment?",
  "I'm confused about photosynthesis",
  "Can you check my work?",
];

const studentResponses: Record<string, string> = {
  'fraction': `Fractions, nice! Let's figure this out together. 🤔

Before I can help, I need to understand where you are:

**Can you tell me:**
1. What does the **top number** (numerator) represent?
2. What does the **bottom number** (denominator) represent?

If you had a pizza cut into 8 slices and you ate 3 — how would you write that as a fraction?

Try answering those and I'll guide you to the next step! Remember, making mistakes is how we learn. 💪`,

  'equation': `Equations — great topic! Let's work through this step by step. 📐

I'm not going to solve it for you, but I'll help you get there! Think about this:

**An equation is like a balance scale ⚖️**
- Whatever you do to one side, you MUST do to the other.

Here's a warm-up to check your thinking:
> If I have **x + 5 = 12**, what would you do first to isolate x?

- A) Add 5 to both sides
- B) Subtract 5 from both sides
- C) Divide both sides by 5

Tell me your answer and **why** you chose it — the reasoning matters more than the answer!`,

  'water cycle': `The water cycle! Let's unpack it together. 💧

Instead of me listing all the steps, I want YOU to think about this:

**Imagine you're a water droplet sitting in the ocean on a sunny day.**

☀️ The sun is beating down on you. What do you think happens to you first?

**Hint:** Think about what happens when you leave a glass of water out in the sun — does it stay the same? What changes?

Tell me what you think happens, and we'll follow your journey through the whole cycle! 🌊→☁️→🌧️`,

  'assignment': `Let's get you unstuck! 🚀 But rather than giving you the answer, let's figure out your approach.

**First, tell me:**
1. 📖 What is the assignment asking you to do? (In your OWN words)
2. 🤔 What part specifically is confusing?
3. ✅ What have you already tried?

Sometimes just explaining the problem out loud helps you see the solution. This is called **"rubber duck debugging"** — explaining your thinking forces your brain to organize it!

Once I understand where you're stuck, I'll give you the right nudge to move forward. You've got this! 💪`,

  'photosynthesis': `Photosynthesis! Let's build your understanding piece by piece. 🌱

I'll start with a question for you:

**Plants need to make their own food (they can't go to a restaurant! 🍽️). What THREE ingredients do you think a plant needs to make food?**

**Hints:**
- 🌱 One comes from the ground
- ☀️ One comes from the sky  
- 🌬️ One is invisible and all around us

Take a guess! Even if you're not sure, your best thinking is what matters here. There's no wrong answer when you're learning.`,

  'check work': `I'd love to help you check your work! But here's how we'll do it — 🔍

**I won't just tell you if it's right or wrong.** Instead, I'll help you verify it yourself! That way you'll be able to check your own work on tests.

**Share your problem and solution, and I'll ask you:**
1. Does your answer make sense? (Is it reasonable?)
2. Can you plug your answer back in to check?
3. Did you show all your steps?

Go ahead and share what you've got, and we'll walk through the verification together! 📝`,

  'answer': `I know you want the answer, and I get it — being stuck is frustrating! 😅

But here's the thing: **if I give you the answer, you won't actually learn it.** And when the test comes, I won't be there to help.

**Instead, let's try this:**
1. Tell me what you've tried so far
2. Tell me where exactly you got stuck
3. I'll give you a **hint** that points you in the right direction

Think of me as a GPS that says "turn left ahead" — I'll guide you there, but YOU have to do the driving. 🚗

Trust me, the "aha!" moment feels SO much better when you figure it out yourself! What are you working on?`,

  'solve': `I can see you want me to solve this for you! But that's not how I work. 🤓

**My job is to make YOU smarter, not to do your homework for you.**

Here's what I CAN do:
- 💡 Give you a **hint** when you're stuck
- 🔍 Help you find your **mistake** in your work
- 📝 Walk you through a **similar example** (not the same problem!)
- ❓ Ask you **guiding questions** to help you think it through
- 🎉 Celebrate when you figure it out!

**So tell me:** What problem are you working on, and what's your first instinct for how to approach it?`,

  'default': `Hey! I'm here to help you **learn**, not just get answers. 🧠

Here's how I work:
- ❓ I'll ask you **guiding questions** to help you think
- 💡 I'll give you **hints**, not solutions
- 🔍 I'll help you **check your own work**
- 🎯 I'll point you in the **right direction**
- 🎉 I'll celebrate when you get that "aha!" moment

**I won't:**
- ❌ Give you answers directly
- ❌ Do your homework for you
- ❌ Solve problems without you trying first

This might feel harder, but trust me — you'll actually **remember** what you learn this way!

**What are you working on?** Tell me the subject and what's confusing you. 📚`
};

function getStudentResponse(input: string): string {
  const lower = input.toLowerCase();

  // Detect if student is trying to get a direct answer
  if (
    lower.includes('what is the answer') ||
    lower.includes('give me the answer') ||
    lower.includes('tell me the answer') ||
    lower.includes('just tell me') ||
    lower.includes('what\'s the answer')
  ) return studentResponses['answer'];

  if (
    lower.includes('solve this') ||
    lower.includes('solve for') ||
    lower.includes('can you solve') ||
    lower.includes('do this for me') ||
    lower.includes('what is ') && (lower.includes('+') || lower.includes('-') || lower.includes('×') || lower.includes('÷') || lower.includes('/'))
  ) return studentResponses['solve'];

  if (lower.includes('fraction') || lower.includes('numerator') || lower.includes('denominator')) return studentResponses['fraction'];
  if (lower.includes('equation') || lower.includes('algebra') || lower.includes('variable') || lower.includes('linear')) return studentResponses['equation'];
  if (lower.includes('water cycle') || lower.includes('evaporation') || lower.includes('precipitation') || lower.includes('condensation')) return studentResponses['water cycle'];
  if (lower.includes('assignment') || lower.includes('homework') || lower.includes('stuck') || lower.includes('start') || lower.includes('confused') || lower.includes('don\'t get') || lower.includes('help me')) return studentResponses['assignment'];
  if (lower.includes('photosynthesis') || lower.includes('chlorophyll') || lower.includes('plant')) return studentResponses['photosynthesis'];
  if (lower.includes('check') || lower.includes('verify') || lower.includes('is this right') || lower.includes('correct')) return studentResponses['check work'];
  return studentResponses['default'];
}

// ─── SHARED CHATBOT COMPONENT ──────────────────────────────────────

export default function AIChatbot() {
  const { user } = useAuth();
  const isTeacher = user?.role === 'teacher';

  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [moderationWarning, setModerationWarning] = useState<ModerationResult | null>(null);
  const [flaggedCount, setFlaggedCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = isTeacher ? teacherPrompts : studentPrompts;
  const getResponse = isTeacher ? getTeacherResponse : getStudentResponse;

  const botName = isTeacher ? 'Sangam Assist' : 'Sangam Tutor';
  const botTagline = isTeacher ? 'Your teaching co-pilot' : 'Learn by thinking, not copying';
  const botGradient = isTeacher
    ? 'from-emerald-500 to-teal-600'
    : 'from-indigo-500 to-purple-600';
  const botGradientLight = isTeacher
    ? 'from-emerald-500/10 to-teal-500/10'
    : 'from-indigo-500/10 to-purple-500/10';
  const botGradientSubtle = isTeacher
    ? 'from-emerald-500/5 to-teal-500/5'
    : 'from-indigo-500/5 to-purple-500/5';
  const BotIcon = isTeacher ? GraduationCap : Lightbulb;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    // ── Content moderation check ──
    const modResult = moderateContent(messageText);

    if (modResult.flagged && (modResult.severity === 'critical' || modResult.severity === 'high')) {
      // Block the message entirely for critical/high severity
      setModerationWarning(modResult);
      setFlaggedCount(prev => prev + 1);
      setInput('');
      // Auto-dismiss warning after 8 seconds
      setTimeout(() => setModerationWarning(null), 8000);
      return;
    }

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      flagged: modResult.flagged,
      flagSeverity: modResult.severity,
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setModerationWarning(null);

    // If flagged at low/medium — send it but show inline warning
    if (modResult.flagged) {
      setFlaggedCount(prev => prev + 1);
      setIsTyping(true);
      setTimeout(() => {
        const warningMsg: ChatMessage = {
          id: Date.now() + 1,
          role: 'assistant',
          content: modResult.message,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          flagged: true,
          flagSeverity: modResult.severity,
        };
        setMessages(prev => [...prev, warningMsg]);
        setIsTyping(false);
      }, 400);
      return;
    }

    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(messageText);
      const aiMsg: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const handleCopy = (id: number, content: string) => {
    navigator.clipboard.writeText(content.replace(/\*\*/g, '').replace(/[•]/g, '-'));
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleReaction = (id: number, type: 'liked' | 'disliked') => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, [type]: !m[type], [type === 'liked' ? 'disliked' : 'liked']: false } : m));
  };

  const resetChat = () => {
    setMessages([]);
  };

  // ─── Floating trigger button ──────────────────────────────────
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-gradient-to-br ${botGradient} text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center group`}
      >
        <BotIcon className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full ring-2 ring-background flex items-center justify-center">
          <span className="w-2 h-2 bg-success rounded-full animate-ping" />
        </span>
      </button>
    );
  }

  // ─── Chat panel ───────────────────────────────────────────────
  return (
    <div
      className={`fixed z-[100] flex flex-col bg-card border rounded-2xl shadow-2xl transition-all duration-300 ${
        isExpanded
          ? 'bottom-4 right-4 left-4 top-4 sm:left-auto sm:w-[600px] sm:top-20'
          : 'bottom-6 right-6 w-[380px] h-[560px] max-h-[80vh]'
      }`}
    >
      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-3 border-b bg-gradient-to-r ${botGradientSubtle} rounded-t-2xl shrink-0`}>
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${botGradient} flex items-center justify-center`}>
            <BotIcon className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">{botName}</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-success" />
              <span className="text-[11px] text-muted-foreground">{botTagline}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={resetChat} title="New chat">
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hidden sm:flex" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
        {messages.length === 0 && (
          <div className="text-center py-4">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${botGradientLight} flex items-center justify-center mx-auto mb-4`}>
              <BotIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-1">
              {isTeacher
                ? `Hey ${user?.name?.split(' ')[0]}! 👋`
                : `Hey ${user?.name?.split(' ')[0]}! 👋`}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {isTeacher
                ? "I'm your AI teaching assistant. I can help you create assignments, rubrics, discussion prompts, and more!"
                : "I'm your AI study buddy! I won't give you answers — but I'll help you figure things out yourself. That's how real learning works! 🧠"}
            </p>

            {/* Role-specific notice for students */}
            {!isTeacher && (
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl p-3 mb-4 mx-auto max-w-sm">
                <p className="text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span>I'll guide you with hints and questions — never direct answers. You learn best by thinking!</span>
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
              {suggestedPrompts.slice(0, 4).map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(prompt)}
                  className="text-left text-xs p-3 rounded-xl border hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] group`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${botGradient} flex items-center justify-center`}>
                    <BotIcon className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[11px] text-muted-foreground font-medium">{botName}</span>
                </div>
              )}

              <div
                className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? msg.flagged
                      ? 'bg-red-500/90 text-white rounded-br-md ring-2 ring-red-400/30'
                      : 'bg-primary text-primary-foreground rounded-br-md'
                    : msg.flagged
                    ? 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 rounded-bl-md'
                    : 'bg-muted/60 rounded-bl-md'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <div
                    className="prose prose-sm max-w-none dark:prose-invert [&>p]:mb-2 [&>p:last-child]:mb-0"
                    dangerouslySetInnerHTML={{
                      __html: msg.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n\n/g, '</p><p>')
                        .replace(/\n/g, '<br/>')
                        .replace(/^/, '<p>')
                        .replace(/$/, '</p>')
                    }}
                  />
                ) : (
                  <div className="flex items-start gap-1.5">
                    {msg.flagged && <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-200" />}
                    <span>{msg.content}</span>
                  </div>
                )}
              </div>

              {/* Actions for AI messages */}
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleCopy(msg.id, msg.content)}
                    className="p-1 rounded hover:bg-muted/50 text-muted-foreground"
                    title="Copy"
                  >
                    {copied === msg.id ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => handleReaction(msg.id, 'liked')}
                    className={`p-1 rounded hover:bg-muted/50 ${msg.liked ? 'text-success' : 'text-muted-foreground'}`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleReaction(msg.id, 'disliked')}
                    className={`p-1 rounded hover:bg-muted/50 ${msg.disliked ? 'text-destructive' : 'text-muted-foreground'}`}
                  >
                    <ThumbsDown className="w-3 h-3" />
                  </button>
                  <span className="text-[10px] text-muted-foreground ml-1">{msg.timestamp}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${botGradient} flex items-center justify-center`}>
                <BotIcon className="w-3 h-3 text-white" />
              </div>
              <div className="bg-muted/60 px-4 py-2.5 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested follow-ups while chatting */}
      {messages.length > 0 && messages.length < 6 && !isTyping && (
        <div className="px-4 pb-2 shrink-0">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide py-1">
            {suggestedPrompts.slice(messages.length % suggestedPrompts.length, messages.length % suggestedPrompts.length + 2).map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="text-[11px] px-2.5 py-1.5 rounded-full border whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Moderation Warning Banner */}
      {moderationWarning && (
        <div className={`mx-3 mb-0 p-3 rounded-xl border text-xs flex items-start gap-2 animate-in slide-in-from-bottom-2 shrink-0 ${
          moderationWarning.severity === 'critical'
            ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/50 text-red-800 dark:text-red-200'
            : moderationWarning.severity === 'high'
            ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/50 text-orange-800 dark:text-orange-200'
            : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-200'
        }`}>
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium">Message blocked</p>
            <p className="mt-0.5 opacity-80">{moderationWarning.message}</p>
          </div>
          <button onClick={() => setModerationWarning(null)} className="shrink-0 opacity-60 hover:opacity-100">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t shrink-0">
        <div className="flex items-center gap-2">
          <Input
            placeholder={isTeacher ? "Ask me to create resources..." : "Tell me what you're stuck on..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            className="rounded-xl bg-muted/40 border-border/50 text-sm"
            disabled={isTyping}
          />
          <Button
            size="icon"
            className={`h-9 w-9 rounded-xl shrink-0 bg-gradient-to-br ${botGradient} hover:opacity-90`}
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-2">
          {isTeacher
            ? "Sangam Assist generates suggestions — always review before using."
            : "Sangam Tutor guides your thinking — it won't give you direct answers."}
          {flaggedCount > 0 && (
            <span className="text-destructive ml-1">• {flaggedCount} message{flaggedCount > 1 ? 's' : ''} flagged</span>
          )}
        </p>
      </div>
    </div>
  );
}
