import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Header } from '@/components/dashboard/Header';
import { PredictionForm } from '@/components/dashboard/PredictionForm';
import { PredictionResultCard } from '@/components/dashboard/PredictionResult';
import { BatchUpload } from '@/components/dashboard/BatchUpload';
import { PredictionHistory } from '@/components/dashboard/PredictionHistory';
import { HighRiskAlerts } from '@/components/dashboard/HighRiskAlerts';
import { ModelMetricsPanel } from '@/components/dashboard/ModelMetricsPanel';
import { PredictionStream } from '@/components/dashboard/PredictionStream';
import { StatCard } from '@/components/dashboard/StatCard';
import { PredictionResult, BatchPredictionResult } from '@/types/prediction';
import { generateMockHistory } from '@/lib/mockData';
import { Users, AlertTriangle, TrendingUp, Activity } from 'lucide-react';

const Index = () => {
  const [activeTab, setActiveTab] = useState('predict');
  const [latestResult, setLatestResult] = useState<PredictionResult | null>(null);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [isConnected, setIsConnected] = useState(true);

  // Initialize with demo data
  useEffect(() => {
    const mockHistory = generateMockHistory();
    setPredictions(mockHistory);
  }, []);

  const handlePrediction = (result: PredictionResult) => {
    setLatestResult(result);
    setPredictions(prev => [result, ...prev]);
  };

  const handleBatchPrediction = (result: BatchPredictionResult) => {
    setPredictions(prev => [...result.predictions, ...prev]);
  };

  const highRiskCount = predictions.filter(p => p.riskLevel === 'high').length;
  const avgRisk = predictions.length > 0
    ? (predictions.reduce((sum, p) => sum + p.probability, 0) / predictions.length) * 100
    : 0;

  const renderContent = () => {
    switch (activeTab) {
      case 'predict':
        return (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard
                title="Total Predictions"
                value={predictions.length}
                icon={Users}
                variant="primary"
                trend={{ value: 12, isPositive: true }}
              />
              <StatCard
                title="High-Risk Cases"
                value={highRiskCount}
                icon={AlertTriangle}
                variant="danger"
              />
              <StatCard
                title="Avg Risk Score"
                value={`${avgRisk.toFixed(1)}%`}
                icon={TrendingUp}
                variant={avgRisk > 50 ? 'warning' : 'success'}
              />
              <StatCard
                title="Model Accuracy"
                value="78.6%"
                icon={Activity}
                variant="primary"
              />
            </div>

            {/* Main Content */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <PredictionForm onPrediction={handlePrediction} />
              </div>
              <div className="space-y-6">
                <PredictionResultCard result={latestResult} />
                <PredictionStream predictions={predictions} />
              </div>
            </div>
          </div>
        );

      case 'batch':
        return <BatchUpload onBatchPrediction={handleBatchPrediction} />;

      case 'history':
        return <PredictionHistory predictions={predictions} />;

      case 'analytics':
        // analytics tab removed
        return null;

      case 'alerts':
        return <HighRiskAlerts predictions={predictions} />;

      case 'metrics':
        return <ModelMetricsPanel />;

      default:
        return null;
    }
  };

  const pageTitles: Record<string, { title: string; subtitle: string }> = {
    predict: { title: 'Single Prediction', subtitle: 'Enter patient data for real-time risk assessment' },
    batch: { title: 'Batch Prediction', subtitle: 'Upload CSV files for bulk analysis' },
    history: { title: 'Prediction History', subtitle: 'View all past prediction records' },
    // analytics entry removed
    alerts: { title: 'High-Risk Alerts', subtitle: 'Patients requiring immediate attention' },
    metrics: { title: 'Model Metrics', subtitle: 'Performance statistics and coefficients' },
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="pl-64">
        <Header isConnected={isConnected} />
        
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground">
              {pageTitles[activeTab]?.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {pageTitles[activeTab]?.subtitle}
            </p>
          </div>

          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
