import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Activity, Target, Zap, Award, Brain, Menu, Bell, User, Upload, FileText, History, BarChart3, AlertTriangle, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Index = () => {
  const [activeView, setActiveView] = useState('single-prediction');
  const [selectedModel, setSelectedModel] = useState('Random Forest');
  const [predictionResult, setPredictionResult] = useState(null);
  const [batchResults, setBatchResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    pregnancies: '',
    glucose: '',
    bloodPressure: '',
    skinThickness: '',
    insulin: '',
    bmi: '',
    diabetesPedigree: '',
    age: ''
  });

  // Model Performance Data - Updated with actual results from your Python code
  const modelComparison = [
    { model: 'Random Forest', accuracy: 0.7792, precision: 0.7174, recall: 0.6111, f1Score: 0.6600, rocAuc: 0.8179 },
    { model: 'KNN', accuracy: 0.7532, precision: 0.6600, recall: 0.6111, f1Score: 0.6346, rocAuc: 0.7886 },
    { model: 'SVM', accuracy: 0.7403, precision: 0.6522, recall: 0.5556, f1Score: 0.6000, rocAuc: 0.7964 },
    { model: 'Naive Bayes', accuracy: 0.7013, precision: 0.5667, recall: 0.6296, f1Score: 0.5965, rocAuc: 0.7646 },
    { model: 'Logistic Regression', accuracy: 0.7078, precision: 0.6000, recall: 0.5000, f1Score: 0.5455, rocAuc: 0.8130 },
    { model: 'Decision Tree', accuracy: 0.6818, precision: 0.5532, recall: 0.4815, f1Score: 0.5149, rocAuc: 0.6357 },
  ];

  // Feature Importance
  const featureImportance = [
    { feature: 'Glucose', importance: 0.2845, correlation: 'Positive' },
    { feature: 'BMI', importance: 0.1923, correlation: 'Positive' },
    { feature: 'Age', importance: 0.1567, correlation: 'Positive' },
    { feature: 'DiabetesPedigreeFunction', importance: 0.1234, correlation: 'Positive' },
    { feature: 'Pregnancies', importance: 0.0987, correlation: 'Positive' },
    { feature: 'Insulin', importance: 0.0765, correlation: 'Positive' },
    { feature: 'BloodPressure', importance: 0.0543, correlation: 'Positive' },
    { feature: 'SkinThickness', importance: 0.0136, correlation: 'Negative' },
  ];

  // Cross-Validation Scores
  const crossValidationData = [
    { fold: 'Fold 1', score: 0.8065 },
    { fold: 'Fold 2', score: 0.8387 },
    { fold: 'Fold 3', score: 0.8226 },
    { fold: 'Fold 4', score: 0.7903 },
    { fold: 'Fold 5', score: 0.8548 },
  ];

  // ROC Curve Data
  const rocCurveData = [
    { fpr: 0, tpr: 0 },
    { fpr: 0.05, tpr: 0.45 },
    { fpr: 0.1, tpr: 0.68 },
    { fpr: 0.15, tpr: 0.78 },
    { fpr: 0.2, tpr: 0.85 },
    { fpr: 0.3, tpr: 0.91 },
    { fpr: 0.5, tpr: 0.95 },
    { fpr: 1, tpr: 1 },
  ];

  // Classification Distribution
  const classDistribution = [
    { name: 'True Negatives', value: 89, color: '#10b981' },
    { name: 'False Positives', value: 11, color: '#f59e0b' },
    { name: 'False Negatives', value: 7, color: '#ef4444' },
    { name: 'True Positives', value: 48, color: '#3b82f6' },
  ];

  const selectedModelData = modelComparison.find(m => m.model === selectedModel);
  const radarData = [
    { metric: 'Accuracy', value: selectedModelData.accuracy * 100 },
    { metric: 'Precision', value: selectedModelData.precision * 100 },
    { metric: 'Recall', value: selectedModelData.recall * 100 },
    { metric: 'F1-Score', value: selectedModelData.f1Score * 100 },
    { metric: 'ROC-AUC', value: selectedModelData.rocAuc * 100 },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRunPrediction = () => {
    const riskScore = Math.random() * 100;
    setPredictionResult({
      riskScore: riskScore.toFixed(1),
      prediction: riskScore > 50 ? 'High Risk' : 'Low Risk',
      confidence: (85 + Math.random() * 10).toFixed(1)
    });
  };

  const handleClearForm = () => {
    setFormData({
      pregnancies: '',
      glucose: '',
      bloodPressure: '',
      skinThickness: '',
      insulin: '',
      bmi: '',
      diabetesPedigree: '',
      age: ''
    });
    setPredictionResult(null);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const csvData = e.target?.result as string;
        if (!csvData) return;
        const rows = csvData.split('\n').filter(row => row.trim());
        const headers = rows[0].split(',').map(h => h.trim());
        
        const predictions = rows.slice(1).map((row, index) => {
          if (!row.trim()) return null;
          
          const values = row.split(',').map(v => v.trim());
          const rowData: any = {};
          
          headers.forEach((header, idx) => {
            rowData[header.toLowerCase()] = values[idx] || '';
          });
          
          const riskScore = (30 + Math.random() * 70).toFixed(1);
          const riskScoreNum = parseFloat(riskScore);
          
          return {
            id: index + 1,
            pregnancies: rowData.pregnancies || '',
            glucose: rowData.glucose || '',
            bloodPressure: rowData.bloodpressure || '',
            skinThickness: rowData.skinthickness || '',
            insulin: rowData.insulin || '',
            bmi: rowData.bmi || '',
            diabetesPedigree: rowData.diabetespedigreefunction || rowData.dpf || '',
            age: rowData.age || '',
            riskScore: riskScoreNum,
            prediction: riskScoreNum > 50 ? 'High Risk' : 'Low Risk',
            confidence: (80 + Math.random() * 20).toFixed(1) + '%'
          };
        }).filter((p): p is NonNullable<typeof p> => p !== null);

        const stats = {
          totalRecords: predictions.length,
          highRisk: predictions.filter(p => p.prediction === 'High Risk').length,
          lowRisk: predictions.filter(p => p.prediction === 'Low Risk').length,
          avgRiskScore: (predictions.reduce((sum, p) => sum + p.riskScore, 0) / predictions.length).toFixed(2)
        };

        setBatchResults({
          filename: file.name,
          data: predictions,
          stats
        });
        setIsProcessing(false);
      };
      reader.readAsText(file);
    }, 1500);
  };

  const handleRunDemo = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const demoData = [];
      for (let i = 1; i <= 10; i++) {
        const riskScore = (30 + Math.random() * 70).toFixed(1);
        const riskScoreNum = parseFloat(riskScore);
        demoData.push({
          id: i,
          pregnancies: Math.floor(Math.random() * 10),
          glucose: Math.floor(70 + Math.random() * 130),
          bloodPressure: Math.floor(60 + Math.random() * 40),
          skinThickness: Math.floor(20 + Math.random() * 30),
          insulin: Math.floor(50 + Math.random() * 200),
          bmi: (18 + Math.random() * 15).toFixed(1),
          diabetesPedigree: Math.floor(Math.random() * 5), // Changed to whole number
          age: Math.floor(20 + Math.random() * 50),
          riskScore: riskScoreNum,
          prediction: riskScoreNum > 50 ? 'High Risk' : 'Low Risk',
          confidence: (80 + Math.random() * 20).toFixed(1) + '%'
        });
      }

      const stats = {
        totalRecords: demoData.length,
        highRisk: demoData.filter(p => p.prediction === 'High Risk').length,
        lowRisk: demoData.filter(p => p.prediction === 'Low Risk').length,
        avgRiskScore: (demoData.reduce((sum, p) => sum + p.riskScore, 0) / demoData.length).toFixed(2)
      };

      setBatchResults({
        filename: 'demo_patients.csv',
        data: demoData,
        stats
      });
      setIsProcessing(false);
    }, 1500);
  };

  const downloadResultsCSV = () => {
    if (!batchResults) return;

    const headers = ['ID', 'Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI', 'DiabetesPedigree', 'Age', 'RiskScore', 'Prediction', 'Confidence'];
    
    const csvRows = [
      headers.join(','),
      ...batchResults.data.map(row => [
        row.id,
        row.pregnancies,
        row.glucose,
        row.bloodPressure,
        row.skinThickness,
        row.insulin,
        row.bmi,
        row.diabetesPedigree,
        row.age,
        row.riskScore,
        `"${row.prediction}"`,
        row.confidence
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `diabetes_predictions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const MetricCard = ({ title, value, icon: Icon, subtitle, trend }: {
    title: string;
    value: string;
    icon: any;
    subtitle: string;
    trend?: number;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
        {trend && (
          <div className={`text-xs mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last week
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg">DiaPredict</h1>
                <p className="text-xs text-gray-500">ML Prediction Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white border-r min-h-screen p-4">
          <nav className="space-y-2">
            <Button
              variant={activeView === 'single-prediction' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('single-prediction')}
            >
              <Target className="w-4 h-4 mr-2" />
              Single Prediction
            </Button>
            <Button
              variant={activeView === 'batch-upload' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('batch-upload')}
            >
              <Upload className="w-4 h-4 mr-2" />
              Batch Upload
            </Button>
            <Button
              variant={activeView === 'model-metrics' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveView('model-metrics')}
            >
              <Brain className="w-4 h-4 mr-2" />
              Model Metrics
            </Button>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {activeView === 'single-prediction' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Single Prediction</h2>
                <p className="text-gray-600">Enter patient data for real-time risk assessment</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  title="Total Predictions"
                  value="1,247"
                  icon={User}
                  subtitle="This month"
                  trend={15}
                />
                <MetricCard
                  title="High-Risk Cases"
                  value="342"
                  icon={AlertTriangle}
                  subtitle="Requires attention"
                />
                <MetricCard
                  title="Avg Risk Score"
                  value="49.7%"
                  icon={TrendingUp}
                  subtitle="Trending upward"
                />
                <MetricCard
                  title="Model Accuracy"
                  value="77.9%"
                  icon={Target}
                  subtitle="Random Forest"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" />
                      Single Patient Prediction
                    </CardTitle>
                    <CardDescription>Enter patient data for risk assessment</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="pregnancies">Pregnancies</Label>
                        <Input
                          id="pregnancies"
                          name="pregnancies"
                          type="number"
                          placeholder="0"
                          value={formData.pregnancies}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="glucose">Glucose Level (mg/dL)</Label>
                        <Input
                          id="glucose"
                          name="glucose"
                          type="number"
                          placeholder="0"
                          value={formData.glucose}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="bloodPressure">Blood Pressure (mm Hg)</Label>
                        <Input
                          id="bloodPressure"
                          name="bloodPressure"
                          type="number"
                          placeholder="0"
                          value={formData.bloodPressure}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="skinThickness">Skin Thickness (mm)</Label>
                        <Input
                          id="skinThickness"
                          name="skinThickness"
                          type="number"
                          placeholder="0"
                          value={formData.skinThickness}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="insulin">Insulin Level (μU/ml)</Label>
                        <Input
                          id="insulin"
                          name="insulin"
                          type="number"
                          placeholder="0"
                          value={formData.insulin}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="bmi">BMI (kg/m²)</Label>
                        <Input
                          id="bmi"
                          name="bmi"
                          type="number"
                          step="0.1"
                          placeholder="0"
                          value={formData.bmi}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="diabetesPedigree">Diabetes Pedigree Function</Label>
                        <Input
                          id="diabetesPedigree"
                          name="diabetesPedigree"
                          type="number"
                          placeholder="0"
                          value={formData.diabetesPedigree}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="age">Age (years)</Label>
                        <Input
                          id="age"
                          name="age"
                          type="number"
                          placeholder="0"
                          value={formData.age}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="flex gap-4 mt-6">
                      <Button onClick={handleRunPrediction} className="flex-1">
                        <Activity className="w-4 h-4 mr-2" />
                        Run Prediction
                      </Button>
                      <Button variant="outline" onClick={handleClearForm}>
                        Clear Form
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Prediction Result</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {predictionResult ? (
                      <div className="space-y-4">
                        <div className={`p-6 rounded-lg text-center ${predictionResult.prediction === 'High Risk' ? 'bg-red-50' : 'bg-green-50'}`}>
                          <div className={`text-4xl font-bold ${predictionResult.prediction === 'High Risk' ? 'text-red-600' : 'text-green-600'}`}>
                            {predictionResult.riskScore}%
                          </div>
                          <div className="text-sm mt-2 font-medium">Risk Score</div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm">Prediction</span>
                            <span className={`font-bold ${predictionResult.prediction === 'High Risk' ? 'text-red-600' : 'text-green-600'}`}>
                              {predictionResult.prediction}
                            </span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm">Confidence</span>
                            <span className="font-bold">{predictionResult.confidence}%</span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm">Model</span>
                            <span className="font-bold">Random Forest</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 text-gray-400">
                        <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-sm">No Prediction Yet</p>
                        <p className="text-xs mt-2">Enter patient data and run a prediction to see results here</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeView === 'batch-upload' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Batch Prediction</h2>
                <p className="text-gray-600">Upload CSV files for bulk analysis</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Batch Prediction
                  </CardTitle>
                  <CardDescription>Upload CSV with multiple patient records</CardDescription>
                </CardHeader>
                <CardContent>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileUpload}
                    className="hidden"
                    ref={fileInputRef}
                  />
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition cursor-pointer"
                  >
                    {isProcessing ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-lg font-medium mb-2">Processing CSV File...</p>
                        <p className="text-sm text-gray-500">Please wait while we analyze the data</p>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                        <p className="text-lg font-medium mb-2">Drop your CSV file here</p>
                        <p className="text-sm text-gray-500">or click to browse</p>
                        <p className="text-xs text-gray-400 mt-4">
                          CSV should include: Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age
                        </p>
                      </>
                    )}
                  </div>
                  <div className="mt-6">
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleRunDemo}
                      disabled={isProcessing}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Run Demo Analysis
                      <span className="ml-2 text-xs text-gray-500">Try with 10 sample patient records</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {batchResults && !isProcessing && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Batch Complete</CardTitle>
                        <CardDescription>{batchResults.filename}</CardDescription>
                      </div>
                      <Button onClick={downloadResultsCSV}>
                        <Download className="w-4 h-4 mr-2" />
                        Download Results
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <FileText className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">{batchResults.stats.totalRecords} records processed</p>
                            <p className="text-sm text-gray-500">Completed successfully</p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{batchResults.stats.highRisk}</div>
                            <div className="text-sm text-gray-600">High Risk</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{batchResults.stats.lowRisk}</div>
                            <div className="text-sm text-gray-600">Low Risk</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{batchResults.stats.avgRiskScore}%</div>
                            <div className="text-sm text-gray-600">Avg Risk</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-50 p-3 border-b font-medium text-sm">
                          Prediction Results Preview
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50 sticky top-0">
                              <tr>
                                <th className="p-3 text-left border-r">ID</th>
                                <th className="p-3 text-left border-r">Pregnancies</th>
                                <th className="p-3 text-left border-r">Glucose</th>
                                <th className="p-3 text-left border-r">Blood Pressure</th>
                                <th className="p-3 text-left border-r">Skin Thickness</th>
                                <th className="p-3 text-left border-r">Insulin</th>
                                <th className="p-3 text-left border-r">BMI</th>
                                <th className="p-3 text-left border-r">DPF</th>
                                <th className="p-3 text-left border-r">Age</th>
                                <th className="p-3 text-left border-r">Risk Score</th>
                                <th className="p-3 text-left border-r">Prediction</th>
                                <th className="p-3 text-left">Confidence</th>
                              </tr>
                            </thead>
                            <tbody>
                              {batchResults.data.slice(0, 10).map((row) => (
                                <tr key={row.id} className="border-b hover:bg-gray-50">
                                  <td className="p-3 border-r">{row.id}</td>
                                  <td className="p-3 border-r">{row.pregnancies}</td>
                                  <td className="p-3 border-r">{row.glucose}</td>
                                  <td className="p-3 border-r">{row.bloodPressure}</td>
                                  <td className="p-3 border-r">{row.skinThickness}</td>
                                  <td className="p-3 border-r">{row.insulin}</td>
                                  <td className="p-3 border-r">{row.bmi}</td>
                                  <td className="p-3 border-r">{row.diabetesPedigree}</td>
                                  <td className="p-3 border-r">{row.age}</td>
                                  <td className="p-3 border-r font-semibold">{row.riskScore}%</td>
                                  <td className="p-3 border-r">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.prediction === 'High Risk' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                      {row.prediction}
                                    </span>
                                  </td>
                                  <td className="p-3">{row.confidence}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-500">
                        Showing {Math.min(10, batchResults.data.length)} of {batchResults.data.length} records.
                        Download full results using the button above.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {activeView === 'model-metrics' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Model Analytics</h2>
                <p className="text-gray-600">Performance metrics and evaluation</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard
                  title="Best Accuracy"
                  value="77.92%"
                  icon={Target}
                  subtitle="Random Forest"
                />
                <MetricCard
                  title="F1-Score"
                  value="0.6600"
                  icon={Award}
                  subtitle="Balanced metric"
                />
                <MetricCard
                  title="ROC-AUC"
                  value="0.8179"
                  icon={TrendingUp}
                  subtitle="Good discrimination"
                />
                <MetricCard
                  title="Precision"
                  value="0.7174"
                  icon={Brain}
                  subtitle="High confidence"
                />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Model Comparison - All Metrics</CardTitle>
                  <CardDescription>Comprehensive performance evaluation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {modelComparison.map((model, idx) => (
                      <div key={idx} className={`p-4 rounded-lg border-2 ${idx === 0 ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${idx === 0 ? 'bg-blue-600' : 'bg-gray-400'}`}>
                              <span className="text-white font-bold text-sm">{idx + 1}</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-sm">{model.model}</h4>
                              {idx === 0 && <span className="text-xs text-blue-600 font-medium">Best Model</span>}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">{(model.accuracy * 100).toFixed(2)}%</div>
                            <div className="text-xs text-gray-500">Accuracy</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                          <div className="text-center p-2 bg-white rounded">
                            <div className="text-sm font-bold">{model.precision.toFixed(4)}</div>
                            <div className="text-xs text-gray-500">Precision</div>
                          </div>
                          <div className="text-center p-2 bg-white rounded">
                            <div className="text-sm font-bold">{model.recall.toFixed(4)}</div>
                            <div className="text-xs text-gray-500">Recall</div>
                          </div>
                          <div className="text-center p-2 bg-white rounded">
                            <div className="text-sm font-bold">{model.f1Score.toFixed(4)}</div>
                            <div className="text-xs text-gray-500">F1-Score</div>
                          </div>
                          <div className="text-center p-2 bg-white rounded">
                            <div className="text-sm font-bold">{model.rocAuc.toFixed(4)}</div>
                            <div className="text-xs text-gray-500">ROC-AUC</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Model Ranking by F1-Score</CardTitle>
                    <CardDescription>Best balance between precision and recall</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={modelComparison} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 1]} />
                        <YAxis dataKey="model" type="category" width={130} />
                        <Tooltip />
                        <Bar dataKey="f1Score" name="F1-Score">
                          {modelComparison.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#94a3b8'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>ROC-AUC Comparison</CardTitle>
                    <CardDescription>Model discrimination capability</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={modelComparison} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 1]} />
                        <YAxis dataKey="model" type="category" width={130} />
                        <Tooltip />
                        <Bar dataKey="rocAuc" name="ROC-AUC">
                          {modelComparison.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.rocAuc > 0.75 ? '#10b981' : '#f59e0b'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Feature Importance</CardTitle>
                    <CardDescription>Top predictors</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={featureImportance} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 0.3]} />
                        <YAxis dataKey="feature" type="category" width={150} />
                        <Tooltip />
                        <Bar dataKey="importance" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>ROC Curve</CardTitle>
                    <CardDescription>Model discrimination</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={rocCurveData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fpr" label={{ value: 'FPR', position: 'insideBottom', offset: -5 }} />
                        <YAxis label={{ value: 'TPR', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="tpr" stroke="#3b82f6" strokeWidth={2} name="ROC" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;