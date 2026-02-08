import { Lightbulb, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface AIInsightCardProps {
  id: number;
  type: 'struggling' | 'success' | 'suggestion';
  title: string;
  description: string;
  action: string;
  actionUrl: string;
  onDismiss?: (id: number) => void;
}

export default function AIInsightCard({
  id,
  type,
  title,
  description,
  action,
  actionUrl,
  onDismiss,
}: AIInsightCardProps) {
  const getTypeStyles = () => {
    switch (type) {
      case 'struggling':
        return 'from-amber-500/10 to-orange-500/10 border-warning/30';
      case 'success':
        return 'from-emerald-500/10 to-teal-500/10 border-success/30';
      default:
        return 'from-primary/10 to-purple-500/10 border-primary/30';
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'struggling':
        return 'text-warning';
      case 'success':
        return 'text-success';
      default:
        return 'text-primary';
    }
  };

  return (
    <div className={`relative rounded-xl p-5 border bg-gradient-to-br ${getTypeStyles()} animate-fade-in`}>
      {onDismiss && (
        <button
          onClick={() => onDismiss(id)}
          className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-black/5 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      )}
      
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-sm ${getIconColor()}`}>
          <Lightbulb className="w-5 h-5" />
        </div>
        
        <div className="flex-1 pr-6">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
          
          <Button
            variant="link"
            className="p-0 h-auto mt-3 text-primary font-medium"
          >
            {action}
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
