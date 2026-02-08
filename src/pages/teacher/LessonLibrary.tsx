import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import LessonCard from '@/components/cards/LessonCard';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { lessons } from '@/data/dummyData';

const subjects = ['All Subjects', 'Math', 'Science', 'English', 'History'];
const levels = ['All Levels', 'K', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', 'Honors', 'AP'];
const styles = ['All Styles', 'Project-Based', 'Inquiry', 'Direct Instruction', 'Interactive', 'Experiential'];
const performance = ['Any Performance', 'High Mastery (>80%)', 'Highly Rated (>4.5★)', 'Most Forked'];
const sortOptions = ['Highest Mastery', 'Most Forked', 'Trending', 'Newest', 'Highest Rated'];

interface Filter {
  subject: string;
  level: string;
  style: string;
  performance: string;
}

export default function LessonLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Filter>({
    subject: 'All Subjects',
    level: 'All Levels',
    style: 'All Styles',
    performance: 'Any Performance',
  });
  const [sortBy, setSortBy] = useState('Highest Mastery');
  const [showFilters, setShowFilters] = useState(false);

  const activeFilters = Object.entries(filters).filter(
    ([_, value]) => !value.startsWith('All') && !value.startsWith('Any')
  );

  const clearFilter = (key: keyof Filter) => {
    const defaults: Filter = {
      subject: 'All Subjects',
      level: 'All Levels',
      style: 'All Styles',
      performance: 'Any Performance',
    };
    setFilters({ ...filters, [key]: defaults[key] });
  };

  const clearAllFilters = () => {
    setFilters({
      subject: 'All Subjects',
      level: 'All Levels',
      style: 'All Styles',
      performance: 'Any Performance',
    });
    setSearchQuery('');
  };

  // Filter and sort lessons
  const filteredLessons = lessons.filter((lesson) => {
    if (searchQuery && !lesson.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.subject !== 'All Subjects' && lesson.subject !== filters.subject) {
      return false;
    }
    if (filters.level !== 'All Levels' && lesson.grade !== filters.level) {
      return false;
    }
    if (filters.performance === 'High Mastery (>80%)' && lesson.masteryRate <= 80) {
      return false;
    }
    if (filters.performance === 'Highly Rated (>4.5★)' && lesson.rating <= 4.5) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'Highest Mastery':
        return b.masteryRate - a.masteryRate;
      case 'Most Forked':
        return b.forkCount - a.forkCount;
      case 'Highest Rated':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary/90 to-purple-600 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold mb-4">
              Lesson Library
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mb-8">
              Discover and fork lessons from thousands of teachers. See what works, build on success.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for lessons: 'fractions', 'photosynthesis', 'Shakespeare'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-white text-foreground border-0 shadow-lg rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4">
          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center gap-3 flex-wrap">
            <Select
              value={filters.subject}
              onValueChange={(value) => setFilters({ ...filters, subject: value })}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.level}
              onValueChange={(value) => setFilters({ ...filters, level: value })}
            >
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {levels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.style}
              onValueChange={(value) => setFilters({ ...filters, style: value })}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {styles.map((style) => (
                  <SelectItem key={style} value={style}>
                    {style}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.performance}
              onValueChange={(value) => setFilters({ ...filters, performance: value })}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {performance.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex-1" />

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilters.length > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {activeFilters.length}
                </Badge>
              )}
            </Button>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filters Expanded */}
          {showFilters && (
            <div className="lg:hidden grid grid-cols-2 gap-3 mt-4">
              <Select
                value={filters.subject}
                onValueChange={(value) => setFilters({ ...filters, subject: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.level}
                onValueChange={(value) => setFilters({ ...filters, level: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.style}
                onValueChange={(value) => setFilters({ ...filters, style: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {styles.map((style) => (
                    <SelectItem key={style} value={style}>
                      {style}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.performance}
                onValueChange={(value) => setFilters({ ...filters, performance: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {performance.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              {activeFilters.map(([key, value]) => (
                <Badge key={key} variant="secondary" className="flex items-center gap-1">
                  {value}
                  <button
                    onClick={() => clearFilter(key as keyof Filter)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-muted-foreground"
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <p className="text-muted-foreground mb-6">
          {filteredLessons.length} lessons found
        </p>

        {filteredLessons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} variant="library" />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No lessons found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search query
            </p>
            <Button variant="outline" onClick={clearAllFilters}>
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
