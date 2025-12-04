import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { BatchPredictionResult, PatientData } from '@/types/prediction';
import { generateBatchPrediction, samplePatients } from '@/lib/mockData';
import { Upload, FileSpreadsheet, Download, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { RiskBadge } from './RiskBadge';

interface BatchUploadProps {
  onBatchPrediction: (result: BatchPredictionResult) => void;
}

export const BatchUpload = ({ onBatchPrediction }: BatchUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [batchResult, setBatchResult] = useState<BatchPredictionResult | null>(null);
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = async (file: File) => {
    setUploadedFile(file);
    setIsProcessing(true);

    // Simulate file processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demo, use sample patients
    const result = generateBatchPrediction(file.name, samplePatients);
    setBatchResult(result);
    onBatchPrediction(result);

    toast({
      title: 'Batch Processing Complete',
      description: `Processed ${result.totalRecords} records. ${result.summary.highRisk} high-risk patients detected.`,
    });

    setIsProcessing(false);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      processFile(file);
    } else {
      toast({
        title: 'Invalid File',
        description: 'Please upload a CSV file.',
        variant: 'destructive',
      });
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const downloadResults = () => {
    if (!batchResult) return;

    const headers = ['ID', 'Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI', 'DiabetesPedigree', 'Age', 'Prediction', 'Probability', 'RiskLevel'];
    const rows = batchResult.predictions.map(p => [
      p.id,
      p.patientData.pregnancies,
      p.patientData.glucose,
      p.patientData.bloodPressure,
      p.patientData.skinThickness,
      p.patientData.insulin,
      p.patientData.bmi,
      p.patientData.diabetesPedigreeFunction,
      p.patientData.age,
      p.prediction,
      p.probability.toFixed(4),
      p.riskLevel,
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `predictions_${Date.now()}.csv`;
    a.click();
  };

  const runDemoAnalysis = () => {
    const demoFile = new File([''], 'demo_patients.csv', { type: 'text/csv' });
    processFile(demoFile);
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <div className="clinical-card p-6 fade-in">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileSpreadsheet className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Batch Prediction</h2>
            <p className="text-sm text-muted-foreground">Upload CSV with multiple patient records</p>
          </div>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-all ${
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50 hover:bg-accent/50'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
              <p className="text-sm font-medium text-foreground">Processing {uploadedFile?.name}...</p>
              <p className="mt-1 text-xs text-muted-foreground">Running predictions on all records</p>
            </>
          ) : (
            <>
              <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Drop your CSV file here</p>
              <p className="mt-1 text-xs text-muted-foreground">or click to browse</p>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileSelect}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </>
          )}
        </div>

        <div className="mt-4 flex items-center gap-4">
          <Button
            variant="outline"
            onClick={runDemoAnalysis}
            disabled={isProcessing}
            className="btn-clinical"
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Run Demo Analysis
          </Button>
          <p className="text-xs text-muted-foreground">
            Try with 10 sample patient records
          </p>
        </div>
      </div>

      {/* Results Summary */}
      {batchResult && (
        <div className="clinical-card p-6 fade-in">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-risk-low" />
              <div>
                <h3 className="font-semibold text-foreground">Batch Complete</h3>
                <p className="text-sm text-muted-foreground">{batchResult.filename}</p>
              </div>
            </div>
            <Button onClick={downloadResults} className="btn-clinical">
              <Download className="mr-2 h-4 w-4" />
              Download Results
            </Button>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="rounded-lg bg-accent/50 p-4 text-center">
              <p className="font-mono text-2xl font-bold text-foreground">{batchResult.totalRecords}</p>
              <p className="text-xs text-muted-foreground">Total Records</p>
            </div>
            <div className="rounded-lg bg-risk-low-bg p-4 text-center">
              <p className="font-mono text-2xl font-bold text-risk-low">{batchResult.summary.lowRisk}</p>
              <p className="text-xs text-muted-foreground">Low Risk</p>
            </div>
            <div className="rounded-lg bg-risk-medium-bg p-4 text-center">
              <p className="font-mono text-2xl font-bold text-risk-medium">{batchResult.summary.mediumRisk}</p>
              <p className="text-xs text-muted-foreground">Medium Risk</p>
            </div>
            <div className="rounded-lg bg-risk-high-bg p-4 text-center">
              <p className="font-mono text-2xl font-bold text-risk-high">{batchResult.summary.highRisk}</p>
              <p className="text-xs text-muted-foreground">High Risk</p>
            </div>
          </div>

          {/* High Risk Alerts */}
          {batchResult.summary.highRisk > 0 && (
            <div className="mt-4 rounded-lg border border-risk-high/30 bg-risk-high-bg p-4">
              <div className="mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-risk-high" />
                <span className="text-sm font-medium text-risk-high">
                  {batchResult.summary.highRisk} High-Risk Patients Detected
                </span>
              </div>
              <div className="space-y-2">
                {batchResult.predictions
                  .filter(p => p.riskLevel === 'high')
                  .slice(0, 3)
                  .map(p => (
                    <div key={p.id} className="flex items-center justify-between rounded bg-card/50 px-3 py-2">
                      <span className="font-mono text-xs text-foreground">{p.id.slice(0, 12)}...</span>
                      <span className="font-mono text-sm font-medium text-risk-high">
                        {(p.probability * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
