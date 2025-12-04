import { PredictionResult, BatchPredictionResult, ModelMetrics, PatientData } from '@/types/prediction';

// Simulated logistic regression prediction
export const predictDiabetesRisk = (data: PatientData): { prediction: number; probability: number } => {
  const weights = {
    pregnancies: 0.123,
    glucose: 0.035,
    bloodPressure: -0.013,
    skinThickness: 0.001,
    insulin: -0.001,
    bmi: 0.089,
    diabetesPedigreeFunction: 0.945,
    age: 0.014,
    intercept: -8.404,
  };

  const logit =
    weights.intercept +
    weights.pregnancies * data.pregnancies +
    weights.glucose * data.glucose +
    weights.bloodPressure * data.bloodPressure +
    weights.skinThickness * data.skinThickness +
    weights.insulin * data.insulin +
    weights.bmi * data.bmi +
    weights.diabetesPedigreeFunction * data.diabetesPedigreeFunction +
    weights.age * data.age;

  const probability = 1 / (1 + Math.exp(-logit));
  const prediction = probability >= 0.5 ? 1 : 0;

  return { prediction, probability };
};

export const getRiskLevel = (probability: number): "low" | "medium" | "high" => {
  if (probability < 0.3) return "low";
  if (probability < 0.6) return "medium";
  return "high";
};

export const generateMockPrediction = (data: PatientData): PredictionResult => {
  const { prediction, probability } = predictDiabetesRisk(data);
  return {
    id: `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
    patientData: data,
    prediction,
    probability,
    riskLevel: getRiskLevel(probability),
  };
};

// Sample patient data for demo
export const samplePatients: PatientData[] = [
  { pregnancies: 6, glucose: 148, bloodPressure: 72, skinThickness: 35, insulin: 0, bmi: 33.6, diabetesPedigreeFunction: 0.627, age: 50 },
  { pregnancies: 1, glucose: 85, bloodPressure: 66, skinThickness: 29, insulin: 0, bmi: 26.6, diabetesPedigreeFunction: 0.351, age: 31 },
  { pregnancies: 8, glucose: 183, bloodPressure: 64, skinThickness: 0, insulin: 0, bmi: 23.3, diabetesPedigreeFunction: 0.672, age: 32 },
  { pregnancies: 1, glucose: 89, bloodPressure: 66, skinThickness: 23, insulin: 94, bmi: 28.1, diabetesPedigreeFunction: 0.167, age: 21 },
  { pregnancies: 0, glucose: 137, bloodPressure: 40, skinThickness: 35, insulin: 168, bmi: 43.1, diabetesPedigreeFunction: 2.288, age: 33 },
];

export const generateMockHistory = (): PredictionResult[] => {
  return samplePatients.map((patient, index) => {
    const result = generateMockPrediction(patient);
    result.timestamp = new Date(Date.now() - (index * 3600000));
    return result;
  });
};

// THIS IS THE MISSING FUNCTION THAT BatchUpload.tsx NEEDS!
export const generateBatchPrediction = (filename: string, data: PatientData[]): BatchPredictionResult => {
  const predictions = data.map(patient => generateMockPrediction(patient));
  
  return {
    id: `batch_${Date.now()}`,
    timestamp: new Date(),
    filename,
    totalRecords: data.length,
    predictions,
    summary: {
      lowRisk: predictions.filter(p => p.riskLevel === 'low').length,
      mediumRisk: predictions.filter(p => p.riskLevel === 'medium').length,
      highRisk: predictions.filter(p => p.riskLevel === 'high').length,
    },
  };
};

export const mockModelMetrics: ModelMetrics = {
  accuracy: 0.786,
  precision: 0.742,
  recall: 0.689,
  f1Score: 0.714,
  auc: 0.834,
  coefficients: [
    { feature: "Glucose", weight: 0.035 },
    { feature: "BMI", weight: 0.089 },
  ],
  confusionMatrix: {
    truePositive: 89,
    trueNegative: 143,
    falsePositive: 31,
    falseNegative: 40,
  },
};