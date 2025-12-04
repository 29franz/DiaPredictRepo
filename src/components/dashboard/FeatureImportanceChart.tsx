import { mockModelMetrics } from '@/lib/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

export const FeatureImportanceChart = () => {
  const data = mockModelMetrics.coefficients
    .map(c => ({
      name: c.feature,
      weight: Math.abs(c.weight),
      isPositive: c.weight > 0,
    }))
    .sort((a, b) => b.weight - a.weight);

  return (
    <div className="clinical-card p-6 fade-in">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Feature Importance</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 100, bottom: 0 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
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
              formatter={(value: number) => [value.toFixed(3), 'Weight']}
            />
            <Bar dataKey="weight" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.isPositive ? 'hsl(201, 96%, 32%)' : 'hsl(0, 84%, 60%)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded bg-primary" />
          Positive correlation
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded bg-risk-high" />
          Negative correlation
        </span>
      </div>
    </div>
  );
};
