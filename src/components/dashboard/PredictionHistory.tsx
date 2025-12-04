import { PredictionResult } from '@/types/prediction';
import { RiskBadge } from './RiskBadge';
import { History, ChevronRight } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface PredictionHistoryProps {
  predictions: PredictionResult[];
}

export const PredictionHistory = ({ predictions }: PredictionHistoryProps) => {
  if (predictions.length === 0) {
    return (
      <div className="clinical-card flex flex-col items-center justify-center p-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <History className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">No Predictions Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Prediction history will appear here after you run analyses
        </p>
      </div>
    );
  }

  return (
    <div className="clinical-card overflow-hidden fade-in">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Prediction History</h2>
            <p className="text-sm text-muted-foreground">{predictions.length} records</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[140px]">Time</TableHead>
              <TableHead>Glucose</TableHead>
              <TableHead>BMI</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Probability</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {predictions.map((prediction) => (
              <TableRow key={prediction.id} className="group cursor-pointer">
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {prediction.timestamp.toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </TableCell>
                <TableCell className="font-mono">
                  {prediction.patientData.glucose}
                  <span className="ml-1 text-xs text-muted-foreground">mg/dL</span>
                </TableCell>
                <TableCell className="font-mono">{prediction.patientData.bmi.toFixed(1)}</TableCell>
                <TableCell className="font-mono">{prediction.patientData.age}</TableCell>
                <TableCell className="font-mono font-medium">
                  {(prediction.probability * 100).toFixed(1)}%
                </TableCell>
                <TableCell>
                  <RiskBadge level={prediction.riskLevel} size="sm" />
                </TableCell>
                <TableCell>
                  <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
