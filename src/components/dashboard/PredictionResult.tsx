import { PredictionResult as PredictionResultType } from '@/types/prediction';
import { RiskBadge } from './RiskBadge';
import { Activity, TrendingUp, Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PredictionResultProps {
  result: PredictionResultType | null;
}

export const PredictionResultCard = ({ result }: PredictionResultProps) => {
  if (!result) {
    return (
      <div className="clinical-card flex h-full flex-col items-center justify-center p-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <Activity className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">No Prediction Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter patient data and run a prediction to see results here
        </p>
      </div>
    );
  }

  const probabilityPercent = (result.probability * 100).toFixed(1);
  
  return (
    <div className="clinical-card overflow-hidden fade-in">
      {/* Header with risk indicator */}
      <div className={cn(
        'px-6 py-4',
        result.riskLevel === 'low' && 'bg-risk-low-bg',
        result.riskLevel === 'medium' && 'bg-risk-medium-bg',
        result.riskLevel === 'high' && 'bg-risk-high-bg pulse-alert'
      )}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Prediction Result</p>
            <h3 className={cn(
              'mt-1 text-2xl font-bold',
              result.riskLevel === 'low' && 'text-risk-low',
              result.riskLevel === 'medium' && 'text-risk-medium',
              result.riskLevel === 'high' && 'text-risk-high'
            )}>
              {result.prediction === 1 ? 'Positive' : 'Negative'}
            </h3>
          </div>
          <RiskBadge level={result.riskLevel} />
        </div>
      </div>

      {/* Probability meter */}
      <div className="p-6">
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Risk Probability</span>
            <span className="font-mono text-lg font-semibold text-foreground">{probabilityPercent}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-500',
                result.riskLevel === 'low' && 'bg-risk-low',
                result.riskLevel === 'medium' && 'bg-risk-medium',
                result.riskLevel === 'high' && 'bg-risk-high'
              )}
              style={{ width: `${probabilityPercent}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span>30%</span>
            <span>60%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-accent/50 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Glucose</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold text-foreground">
              {result.patientData.glucose} mg/dL
            </p>
          </div>
          <div className="rounded-lg bg-accent/50 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Activity className="h-3.5 w-3.5" />
              <span>BMI</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold text-foreground">
              {result.patientData.bmi.toFixed(1)}
            </p>
          </div>
          <div className="rounded-lg bg-accent/50 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              <span>Age</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold text-foreground">
              {result.patientData.age} years
            </p>
          </div>
          <div className="rounded-lg bg-accent/50 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>Predicted</span>
            </div>
            <p className="mt-1 font-mono text-sm font-semibold text-foreground">
              {result.timestamp.toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
