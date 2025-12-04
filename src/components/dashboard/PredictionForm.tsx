import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PatientData, PredictionResult } from '@/types/prediction';
import { generateMockPrediction } from '@/lib/mockData';
import { Loader2, Stethoscope, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PredictionFormProps {
  onPrediction: (result: PredictionResult) => void;
}

const initialFormData: PatientData = {
  pregnancies: 0,
  glucose: 0,
  bloodPressure: 0,
  skinThickness: 0,
  insulin: 0,
  bmi: 0,
  diabetesPedigreeFunction: 0,
  age: 0,
};

const formFields = [
  { key: 'pregnancies', label: 'Pregnancies', min: 0, max: 20, step: 1, unit: '' },
  { key: 'glucose', label: 'Glucose Level', min: 0, max: 300, step: 1, unit: 'mg/dL' },
  { key: 'bloodPressure', label: 'Blood Pressure', min: 0, max: 200, step: 1, unit: 'mm Hg' },
  { key: 'skinThickness', label: 'Skin Thickness', min: 0, max: 100, step: 1, unit: 'mm' },
  { key: 'insulin', label: 'Insulin Level', min: 0, max: 900, step: 1, unit: 'μU/ml' },
  { key: 'bmi', label: 'BMI', min: 0, max: 70, step: 0.1, unit: 'kg/m²' },
  { key: 'diabetesPedigreeFunction', label: 'Diabetes Pedigree', min: 0, max: 3, step: 0.001, unit: '' },
  { key: 'age', label: 'Age', min: 0, max: 120, step: 1, unit: 'years' },
];

export const PredictionForm = ({ onPrediction }: PredictionFormProps) => {
  const [formData, setFormData] = useState<PatientData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientData, string>>>({});
  const { toast } = useToast();

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PatientData, string>> = {};
    
    if (formData.glucose <= 0) newErrors.glucose = 'Glucose level is required';
    if (formData.bmi <= 0) newErrors.bmi = 'BMI is required';
    if (formData.age <= 0) newErrors.age = 'Age is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = generateMockPrediction(formData);
    onPrediction(result);
    
    toast({
      title: 'Prediction Complete',
      description: `Risk Level: ${result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)} (${(result.probability * 100).toFixed(1)}%)`,
    });
    
    setIsLoading(false);
  };

  const handleInputChange = (key: keyof PatientData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0,
    }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <div className="clinical-card p-6 fade-in">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Stethoscope className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Single Patient Prediction</h2>
          <p className="text-sm text-muted-foreground">Enter patient data for risk assessment</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {formFields.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key} className="text-xs font-medium text-muted-foreground">
                {field.label}
                {field.unit && <span className="ml-1 text-muted-foreground/60">({field.unit})</span>}
              </Label>
              <div className="relative">
                <Input
                  id={field.key}
                  type="number"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={formData[field.key as keyof PatientData] || ''}
                  onChange={(e) => handleInputChange(field.key as keyof PatientData, e.target.value)}
                  className={`input-clinical font-mono ${errors[field.key as keyof PatientData] ? 'border-risk-high' : ''}`}
                  placeholder="0"
                />
                {errors[field.key as keyof PatientData] && (
                  <AlertCircle className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-risk-high" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4">
          <Button 
            type="submit" 
            disabled={isLoading}
            className="btn-clinical gradient-clinical text-primary-foreground"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Stethoscope className="mr-2 h-4 w-4" />
                Run Prediction
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setFormData(initialFormData)}
            className="btn-clinical"
          >
            Clear Form
          </Button>
        </div>
      </form>
    </div>
  );
};
