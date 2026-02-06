import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  Save,
  Eye,
  Play,
  FileText,
  Sparkles,
  CheckCircle2,
  GripVertical,
  Plus,
  Trash2,
  Copy,
  Edit3,
  ChevronDown,
  ChevronRight,
  Video,
  BookOpen,
} from 'lucide-react';
import { lessons } from '@/data/dummyData';

interface Section {
  id: number;
  type: 'video' | 'reading' | 'activity' | 'quiz';
  title: string;
  duration: string;
  edited?: boolean;
  isNew?: boolean;
  content?: string;
}

export default function ForkLesson() {
  const { id } = useParams();
  const originalLesson = lessons.find((l) => l.id === Number(id)) || lessons[0];
  
  const [lessonTitle, setLessonTitle] = useState(`[Fork] ${originalLesson.title}`);
  const [sections, setSections] = useState<Section[]>(
    originalLesson.sections.map((s) => ({ ...s, edited: false, isNew: false }))
  );
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const sectionTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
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

  const addSection = (type: Section['type']) => {
    const newSection: Section = {
      id: Date.now(),
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      duration: '10 min',
      edited: false,
      isNew: true,
    };
    setSections([...sections, newSection]);
  };

  const deleteSection = (sectionId: number) => {
    setSections(sections.filter((s) => s.id !== sectionId));
  };

  const updateSection = (sectionId: number, updates: Partial<Section>) => {
    setSections(
      sections.map((s) =>
        s.id === sectionId ? { ...s, ...updates, edited: true } : s
      )
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const changedSections = sections.filter((s) => s.edited || s.isNew);
  const originalSections = originalLesson.sections;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-card border-b">
        <div className="flex items-center justify-between px-4 lg:px-6 h-16">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to={`/teacher/library/lesson/${originalLesson.id}`}>
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <div>
              <h1 className="font-semibold">Customize Your Lesson</h1>
              <p className="text-sm text-muted-foreground">
                Forking: {originalLesson.title} by {originalLesson.creator}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Auto-saved
            </span>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button variant="hero" size="sm" onClick={handleSave} disabled={isSaving}>
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Publish
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Three Panel Layout */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Panel - Original */}
        <div className="hidden lg:block w-72 border-r bg-card overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Original Version
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              by {originalLesson.creator}
            </p>
          </div>
          <div className="p-4 space-y-2">
            {originalSections.map((section, index) => (
              <div
                key={section.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 text-sm"
              >
                <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{section.title}</p>
                  <p className="text-xs text-muted-foreground capitalize">{section.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Panel - Editor */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto p-6">
            {/* Lesson Title */}
            <div className="mb-8">
              <label className="text-sm font-medium text-muted-foreground">Lesson Title</label>
              <Input
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                className="text-2xl font-bold h-14 mt-2"
              />
            </div>

            {/* Sections */}
            <div className="space-y-4">
              {sections.map((section, index) => (
                <div key={section.id} className="group">
                  <Card className={`relative ${section.edited || section.isNew ? 'ring-2 ring-primary/20' : ''}`}>
                    {(section.edited || section.isNew) && (
                      <Badge 
                        className="absolute -top-2 -right-2 z-10"
                        variant={section.isNew ? 'default' : 'secondary'}
                      >
                        {section.isNew ? 'New' : 'Edited'}
                      </Badge>
                    )}
                    
                    <div
                      className="flex items-center gap-4 p-4 cursor-pointer"
                      onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                    >
                      <div className="cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
                        <GripVertical className="w-4 h-4 text-muted-foreground" />
                      </div>
                      
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                        {index + 1}
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        {sectionTypeIcon(section.type)}
                        <Badge variant="secondary" className="capitalize text-xs">
                          {section.type}
                        </Badge>
                      </div>
                      
                      <Input
                        value={section.title}
                        onChange={(e) => {
                          e.stopPropagation();
                          updateSection(section.id, { title: e.target.value });
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 border-0 p-0 h-auto font-medium focus-visible:ring-0"
                      />
                      
                      <span className="text-sm text-muted-foreground">{section.duration}</span>
                      
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteSection(section.id);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {expandedSection === section.id ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>

                    {expandedSection === section.id && (
                      <CardContent className="border-t pt-4">
                        {section.type === 'video' && (
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Video URL</label>
                              <Input
                                placeholder="https://youtube.com/..."
                                className="mt-1"
                                onChange={() => updateSection(section.id, {})}
                              />
                            </div>
                            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                              <Play className="w-12 h-12 text-muted-foreground" />
                            </div>
                          </div>
                        )}
                        
                        {section.type === 'reading' && (
                          <div className="space-y-4">
                            <Textarea
                              placeholder="Enter reading content..."
                              className="min-h-[200px]"
                              onChange={() => updateSection(section.id, {})}
                            />
                          </div>
                        )}
                        
                        {section.type === 'activity' && (
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Activity Type</label>
                              <Select>
                                <SelectTrigger className="mt-1">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="interactive">Interactive</SelectItem>
                                  <SelectItem value="worksheet">Worksheet</SelectItem>
                                  <SelectItem value="hands-on">Hands-on</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="text-sm font-medium">Instructions</label>
                              <Textarea
                                placeholder="Describe the activity..."
                                className="mt-1 min-h-[150px]"
                                onChange={() => updateSection(section.id, {})}
                              />
                            </div>
                          </div>
                        )}
                        
                        {section.type === 'quiz' && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <label className="text-sm font-medium">Questions</label>
                              <Button variant="outline" size="sm">
                                <Plus className="w-4 h-4 mr-1" />
                                Add Question
                              </Button>
                            </div>
                            <div className="p-4 bg-muted/50 rounded-lg text-center text-muted-foreground">
                              <p>No questions added yet</p>
                              <p className="text-sm mt-1">Click "Add Question" to get started</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    )}
                  </Card>
                </div>
              ))}

              {/* Add Section Button */}
              <div className="border-2 border-dashed border-muted rounded-lg p-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">Add Section:</span>
                  <Button variant="outline" size="sm" onClick={() => addSection('video')}>
                    <Video className="w-4 h-4 mr-1" />
                    Video
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => addSection('reading')}>
                    <FileText className="w-4 h-4 mr-1" />
                    Reading
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => addSection('activity')}>
                    <Sparkles className="w-4 h-4 mr-1" />
                    Activity
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => addSection('quiz')}>
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Quiz
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Changes */}
        <div className="hidden lg:block w-80 border-l bg-card overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Your Changes
            </h2>
          </div>
          
          <div className="p-4 space-y-4">
            {changedSections.length > 0 ? (
              <>
                {changedSections.map((section) => (
                  <div
                    key={section.id}
                    className={`p-3 rounded-lg text-sm ${
                      section.isNew
                        ? 'bg-success/10 border border-success/30'
                        : 'bg-warning/10 border border-warning/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {section.isNew ? (
                        <Plus className="w-4 h-4 text-success" />
                      ) : (
                        <Edit3 className="w-4 h-4 text-warning" />
                      )}
                      <span className="font-medium">{section.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 capitalize">
                      {section.isNew ? 'New section' : 'Modified'} • {section.type}
                    </p>
                  </div>
                ))}
              </>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Edit3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No changes yet</p>
                <p className="text-xs mt-1">Edit sections to see your changes here</p>
              </div>
            )}

            {/* Attribution */}
            <Card className="mt-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Attribution</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Based on:</strong> {originalLesson.title}
                </p>
                <p className="mt-1">
                  <strong className="text-foreground">By:</strong> {originalLesson.creator}
                </p>
                <p className="mt-3 text-xs">
                  Your fork will credit the original creator
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
