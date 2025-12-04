import { mockModelMetrics } from '@/lib/mockData';
import { Activity, Target, Zap, BarChart2 } from 'lucide-react';

export const ModelMetricsPanel = () => {
  const metrics = mockModelMetrics;
  const cm = metrics.confusionMatrix;
  const total = cm.truePositive + cm.trueNegative + cm.falsePositive + cm.falseNegative;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="clinical-card p-6 fade-in">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Model Performance</h2>
            <p className="text-sm text-muted-foreground">Logistic Regression v1.2.0</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-accent/50 p-4 text-center">
            <Target className="mx-auto mb-2 h-5 w-5 text-primary" />
            <p className="font-mono text-2xl font-bold text-foreground">
              {(metrics.accuracy * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">Accuracy</p>
          </div>
          <div className="rounded-lg bg-accent/50 p-4 text-center">
            <Zap className="mx-auto mb-2 h-5 w-5 text-risk-medium" />
            <p className="font-mono text-2xl font-bold text-foreground">
              {(metrics.precision * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">Precision</p>
          </div>
          <div className="rounded-lg bg-accent/50 p-4 text-center">
            <BarChart2 className="mx-auto mb-2 h-5 w-5 text-risk-low" />
            <p className="font-mono text-2xl font-bold text-foreground">
              {(metrics.recall * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">Recall</p>
          </div>
          <div className="rounded-lg bg-accent/50 p-4 text-center">
            <Activity className="mx-auto mb-2 h-5 w-5 text-chart-5" />
            <p className="font-mono text-2xl font-bold text-foreground">
              {(metrics.auc * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">AUC-ROC</p>
          </div>
        </div>
      </div>

      {/* Confusion Matrix */}
      <div className="clinical-card p-6 fade-in">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Confusion Matrix</h3>
        <div className="mx-auto max-w-xs">
          <div className="mb-2 flex justify-end pr-2">
            <span className="w-20 text-center text-xs text-muted-foreground">Predicted</span>
          </div>
          <div className="flex">
            <div className="flex w-12 flex-col items-center justify-center">
              <span className="rotate-[-90deg] whitespace-nowrap text-xs text-muted-foreground">
                Actual
              </span>
            </div>
            <div className="flex-1">
              <div className="mb-1 flex gap-1">
                <div className="w-1/2 text-center text-xs text-muted-foreground">Neg</div>
                <div className="w-1/2 text-center text-xs text-muted-foreground">Pos</div>
              </div>
              <div className="flex gap-1">
                <div className="flex w-1/2 flex-col gap-1">
                  <div className="rounded-lg bg-risk-low-bg p-4 text-center">
                    <p className="font-mono text-lg font-bold text-risk-low">{cm.trueNegative}</p>
                    <p className="text-[10px] text-muted-foreground">TN</p>
                  </div>
                  <div className="rounded-lg bg-risk-high-bg p-4 text-center">
                    <p className="font-mono text-lg font-bold text-risk-high">{cm.falseNegative}</p>
                    <p className="text-[10px] text-muted-foreground">FN</p>
                  </div>
                </div>
                <div className="flex w-1/2 flex-col gap-1">
                  <div className="rounded-lg bg-risk-medium-bg p-4 text-center">
                    <p className="font-mono text-lg font-bold text-risk-medium">{cm.falsePositive}</p>
                    <p className="text-[10px] text-muted-foreground">FP</p>
                  </div>
                  <div className="rounded-lg bg-risk-low-bg p-4 text-center">
                    <p className="font-mono text-lg font-bold text-risk-low">{cm.truePositive}</p>
                    <p className="text-[10px] text-muted-foreground">TP</p>
                  </div>
                </div>
              </div>
              <div className="mt-1 flex gap-1">
                <div className="w-1/2 text-center text-xs text-muted-foreground">Neg</div>
                <div className="w-1/2 text-center text-xs text-muted-foreground">Pos</div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Total samples: {total} | Correct: {cm.truePositive + cm.trueNegative}
        </p>
      </div>

      {/* Model Coefficients */}
      <div className="clinical-card p-6 fade-in">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Logistic Regression Weights</h3>
        <div className="space-y-2">
          {metrics.coefficients.map((coef) => (
            <div
              key={coef.feature}
              className="flex items-center justify-between rounded-lg bg-accent/30 px-3 py-2"
            >
              <span className="text-sm text-foreground">{coef.feature}</span>
              <span
                className={`font-mono text-sm font-medium ${
                  coef.weight > 0 ? 'text-primary' : 'text-risk-high'
                }`}
              >
                {coef.weight > 0 ? '+' : ''}
                {coef.weight.toFixed(3)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
