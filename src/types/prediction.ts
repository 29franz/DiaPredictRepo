export interface PatientData {
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  diabetesPedigreeFunction: number;
  age: number;
}

export interface PredictionResult {
  id: string;
  timestamp: Date;
  patientData: PatientData;
  prediction: number; // 0 or 1
  probability: number; // 0-1 probability score
  riskLevel: 'low' | 'medium' | 'high';
}

export interface BatchPredictionResult {
  id: string;
  timestamp: Date;
  filename: string;
  totalRecords: number;
  predictions: PredictionResult[];
  summary: {
    lowRisk: number;
    mediumRisk: number;
    highRisk: number;
  };
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  auc: number;
  coefficients: {
    feature: string;
    weight: number;
  }[];
  confusionMatrix: {
    truePositive: number;
    trueNegative: number;
    falsePositive: number;
    falseNegative: number;
  };
}

// Optional: Add utility types for API responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface PredictionRequest {
  patientData: PatientData;
  modelVersion?: string;
}

export interface BatchPredictionRequest {
  file: File;
  modelVersion?: string;
}

// For paginated results
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// For filter options
export interface PredictionFilters {
  riskLevel?: PredictionResult['riskLevel'];
  startDate?: Date;
  endDate?: Date;
  sortBy?: 'timestamp' | 'probability' | 'riskLevel';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

// For analytics/chart data
export interface PredictionAnalytics {
  dailyCounts: {
    date: string;
    count: number;
    positive: number;
    negative: number;
  }[];
  riskDistribution: {
    low: number;
    medium: number;
    high: number;
  };
  featureImportance: {
    feature: string;
    importance: number;
  }[];
}