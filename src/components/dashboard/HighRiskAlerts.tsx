import { PredictionResult } from '@/types/prediction';
import { AlertTriangle, User, TrendingUp, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HighRiskAlertsProps {
  predictions: PredictionResult[];
}

export const HighRiskAlerts = ({ predictions }: HighRiskAlertsProps) => {
  const highRiskPatients = predictions.filter(p => p.riskLevel === 'high');

  if (highRiskPatients.length === 0) {
    return (
      <div className="clinical-card flex flex-col items-center justify-center p-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-risk-low-bg">
          <AlertTriangle className="h-8 w-8 text-risk-low" />
        </div>
        <h3 className="text-lg font-medium text-foreground">No High-Risk Alerts</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          All patients are currently within acceptable risk thresholds
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Alert Header */}
      <div className="clinical-card border-risk-high/30 bg-risk-high-bg p-4 fade-in">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-risk-high pulse-alert">
            <AlertTriangle className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-risk-high">
              {highRiskPatients.length} High-Risk Patient{highRiskPatients.length > 1 ? 's' : ''}
            </h2>
            <p className="text-sm text-risk-high/80">Immediate attention recommended</p>
          </div>
        </div>
      </div>

      {/* Alert Cards */}
      {highRiskPatients.map((patient) => (
        <div
          key={patient.id}
          className="clinical-card overflow-hidden border-l-4 border-l-risk-high fade-in"
        >
          <div className="p-5">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-risk-high-bg">
                  <User className="h-5 w-5 text-risk-high" />
                </div>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">
                    {patient.id.slice(0, 16)}...
                  </p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {patient.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-2xl font-bold text-risk-high">
                  {(patient.probability * 100).toFixed(1)}%
                </p>
                <p className="text-xs text-muted-foreground">Risk Score</p>
              </div>
            </div>

            {/* Key Risk Factors */}
            <div className="mb-4 grid grid-cols-4 gap-3">
              <div className="rounded-lg bg-accent/50 p-2 text-center">
                <p className="text-xs text-muted-foreground">Glucose</p>
                <p className={`font-mono text-sm font-semibold ${
                  patient.patientData.glucose > 140 ? 'text-risk-high' : 'text-foreground'
                }`}>
                  {patient.patientData.glucose}
                </p>
              </div>
              <div className="rounded-lg bg-accent/50 p-2 text-center">
                <p className="text-xs text-muted-foreground">BMI</p>
                <p className={`font-mono text-sm font-semibold ${
                  patient.patientData.bmi > 30 ? 'text-risk-high' : 'text-foreground'
                }`}>
                  {patient.patientData.bmi.toFixed(1)}
                </p>
              </div>
              <div className="rounded-lg bg-accent/50 p-2 text-center">
                <p className="text-xs text-muted-foreground">Age</p>
                <p className="font-mono text-sm font-semibold text-foreground">
                  {patient.patientData.age}
                </p>
              </div>
              <div className="rounded-lg bg-accent/50 p-2 text-center">
                <p className="text-xs text-muted-foreground">Pedigree</p>
                <p className={`font-mono text-sm font-semibold ${
                  patient.patientData.diabetesPedigreeFunction > 0.5 ? 'text-risk-medium' : 'text-foreground'
                }`}>
                  {patient.patientData.diabetesPedigreeFunction.toFixed(2)}
                </p>
              </div>
            </div>

            <Button variant="outline" className="w-full btn-clinical group">
              View Full Report
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};