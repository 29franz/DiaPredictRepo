import { PredictionResult } from '@/types/prediction';
import { RiskDistributionChart } from './RiskDistributionChart';
import { FeatureImportanceChart } from './FeatureImportanceChart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, Target, Activity } from 'lucide-react';
import { StatCard } from './StatCard';

interface AnalyticsPanelProps {
  predictions: PredictionResult[];
}

export const AnalyticsPanel = ({ predictions }: AnalyticsPanelProps) => {
  // Generate trend data from predictions
  const trendData = predictions
    .slice()
    .reverse()
    .map((p, i) => ({
      name: `${i + 1}`,
      probability: parseFloat((p.probability * 100).toFixed(1)),
      glucose: p.patientData.glucose,
      bmi: p.patientData.bmi,
    }));

  const avgProbability = predictions.length > 0
    ? (predictions.reduce((sum, p) => sum + p.probability, 0) / predictions.length) * 100
    : 0;

  const avgGlucose = predictions.length > 0
    ? predictions.reduce((sum, p) => sum + p.patientData.glucose, 0) / predictions.length
    : 0;

  const avgBMI = predictions.length > 0
    ? predictions.reduce((sum, p) => sum + p.patientData.bmi, 0) / predictions.length
    : 0;

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          title="Total Predictions"
          value={predictions.length}
          icon={Users}
          variant="primary"
        />
        <StatCard
          title="Avg Risk Score"
          value={`${avgProbability.toFixed(1)}%`}
          icon={Target}
          variant={avgProbability > 50 ? 'danger' : avgProbability > 30 ? 'warning' : 'success'}
        />
        <StatCard
          title="Avg Glucose"
          value={avgGlucose.toFixed(0)}
          subtitle="mg/dL"
          icon={Activity}
          variant="default"
        />
        <StatCard
          title="Avg BMI"
          value={avgBMI.toFixed(1)}
          icon={TrendingUp}
          variant="default"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        <RiskDistributionChart predictions={predictions} />
        <FeatureImportanceChart />
      </div>

      {/* Trend Charts */}
      {predictions.length > 1 && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Risk Probability Trend */}
          <div className="clinical-card p-6 fade-in">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Risk Probability Trend</h3>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(201, 96%, 32%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(201, 96%, 32%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' } as any}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' } as any}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Risk']}
                  />
                  <Area
                    type="monotone"
                    dataKey="probability"
                    stroke="hsl(201, 96%, 32%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorProb)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Glucose Levels Trend */}
          <div className="clinical-card p-6 fade-in">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Glucose Levels Trend</h3>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' } as any}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' } as any}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value: number) => [`${value} mg/dL`, 'Glucose']}
                  />
                  <Line
                    type="monotone"
                    dataKey="glucose"
                    stroke="hsl(38, 92%, 50%)"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(38, 92%, 50%)', r: 3 } as any}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};