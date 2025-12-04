import { PredictionResult } from '@/types/prediction';
import { RiskBadge } from './RiskBadge';
import { Activity, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictionStreamProps {
  predictions: PredictionResult[];
}

export const PredictionStream = ({ predictions }: PredictionStreamProps) => {
  const recentPredictions = predictions.slice(0, 5);

  return (
    <div className="clinical-card p-5 fade-in">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Live Predictions</h3>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-risk-low-bg px-2 py-0.5 text-xs text-risk-low">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-risk-low" />
          Real-time
        </span>
      </div>

      {recentPredictions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Activity className="mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Waiting for predictions...</p>
        </div>
      ) : (
        <div className="space-y-2">
          {recentPredictions.map((prediction, index) => (
            <div
              key={prediction.id}
              className={cn(
                'flex items-center justify-between rounded-lg bg-accent/30 px-3 py-2 transition-all',
                index === 0 && 'ring-1 ring-primary/20'
              )}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  'h-2 w-2 rounded-full',
                  prediction.riskLevel === 'low' && 'bg-risk-low',
                  prediction.riskLevel === 'medium' && 'bg-risk-medium',
                  prediction.riskLevel === 'high' && 'bg-risk-high'
                )} />
                <div>
                  <p className="font-mono text-xs text-foreground">
                    G:{prediction.patientData.glucose} BMI:{prediction.patientData.bmi.toFixed(1)} A:{prediction.patientData.age}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {prediction.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-semibold text-foreground">
                  {(prediction.probability * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
