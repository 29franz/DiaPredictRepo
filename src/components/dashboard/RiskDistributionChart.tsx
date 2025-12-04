import { PredictionResult } from '@/types/prediction';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { BarChart3 } from 'lucide-react';

interface RiskDistributionChartProps {
  predictions: PredictionResult[];
}

export const RiskDistributionChart = ({ predictions }: RiskDistributionChartProps) => {
  const data = [
    {
      name: 'Low Risk',
      value: predictions.filter(p => p.riskLevel === 'low').length,
      color: 'hsl(142, 76%, 36%)',
    },
    {
      name: 'Medium Risk',
      value: predictions.filter(p => p.riskLevel === 'medium').length,
      color: 'hsl(38, 92%, 50%)',
    },
    {
      name: 'High Risk',
      value: predictions.filter(p => p.riskLevel === 'high').length,
      color: 'hsl(0, 84%, 60%)',
    },
  ].filter(d => d.value > 0);

  if (predictions.length === 0) {
    return (
      <div className="clinical-card flex h-[300px] flex-col items-center justify-center p-6">
        <BarChart3 className="mb-3 h-10 w-10 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">No data available</p>
      </div>
    );
  }

  return (
    <div className="clinical-card p-6 fade-in">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Risk Distribution</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-muted-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
