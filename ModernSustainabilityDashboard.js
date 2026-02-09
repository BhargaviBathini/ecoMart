import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from './ModernSustainabilityDashboard.module.css';

const ModernSustainabilityDashboard = ({ context = 'orders' }) => {
  // Mock data based on context
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      const data = generateMockData(context);
      setDashboardData(data);
      setLoading(false);
    }, 800);
  }, [context]);

  const generateMockData = (context) => {
    if (context === 'cart') {
      return {
        sustainabilityScore: 78,
        co2Saved: 12.5,
        plasticAvoided: 3.5,
        waterSaved: 1200,
        sustainablePurchases: 72,
        categoryScores: [
          { name: 'Electronics', score: 78, color: '#4CAF50' },
          { name: 'Fashion', score: 65, color: '#2196F3' },
          { name: 'Home', score: 82, color: '#FF9800' },
          { name: 'Beauty', score: 58, color: '#9C27B0' },
        ],
        monthlyTrends: [
          { month: 'Jan', score: 62 },
          { month: 'Feb', score: 65 },
          { month: 'Mar', score: 68 },
          { month: 'Apr', score: 72 },
          { month: 'May', score: 74 },
          { month: 'Jun', score: 72 },
          { month: 'Jul', score: 75 },
          { month: 'Aug', score: 76 },
          { month: 'Sep', score: 78 },
          { month: 'Oct', score: 80 },
          { month: 'Nov', score: 82 },
          { month: 'Dec', score: 85 },
        ],
        productInsights: [
          { id: 1, name: 'Wireless Headphones', brand: 'EcoSound', price: 89.99, impact: 'sustainable', reason: 'Carbon-neutral shipping' },
          { id: 2, name: 'Organic Cotton T-Shirt', brand: 'GreenWear', price: 29.99, impact: 'sustainable', reason: 'Organic materials' },
          { id: 3, name: 'Plastic Water Bottle', brand: 'AquaPure', price: 12.99, impact: 'high', reason: 'Single-use plastic' },
          { id: 4, name: 'LED Desk Lamp', brand: 'BrightEco', price: 34.99, impact: 'moderate', reason: 'High packaging waste' },
        ],
        recommendations: [
          { id: 1, name: 'Bamboo Water Bottle', brand: 'EcoHydrate', price: 24.99, sustainabilityScore: 92, currentScore: 45 },
          { id: 2, name: 'Solar Charger', brand: 'SunPower', price: 49.99, sustainabilityScore: 88, currentScore: 65 },
          { id: 3, name: 'Reusable Shopping Bags', brand: 'EcoCarry', price: 14.99, sustainabilityScore: 95, currentScore: 30 },
        ],
        userSummary: {
          scoreImprovement: 20,
          topCategory: 'Home essentials',
        }
      };
    } else {
      return {
        sustainabilityScore: 82,
        co2Saved: 48.3,
        plasticAvoided: 12.5,
        waterSaved: 4500,
        sustainablePurchases: 78,
        categoryScores: [
          { name: 'Electronics', score: 75, color: '#4CAF50' },
          { name: 'Fashion', score: 62, color: '#2196F3' },
          { name: 'Home', score: 80, color: '#FF9800' },
          { name: 'Beauty', score: 55, color: '#9C27B0' },
          { name: 'Food', score: 70, color: '#F44336' },
        ],
        monthlyTrends: [
          { month: 'Jan', score: 60 },
          { month: 'Feb', score: 62 },
          { month: 'Mar', score: 65 },
          { month: 'Apr', score: 68 },
          { month: 'May', score: 72 },
          { month: 'Jun', score: 70 },
          { month: 'Jul', score: 74 },
          { month: 'Aug', score: 76 },
          { month: 'Sep', score: 78 },
          { month: 'Oct', score: 80 },
          { month: 'Nov', score: 82 },
          { month: 'Dec', score: 85 },
        ],
        productInsights: [
          { id: 1, name: 'Smartphone', brand: 'TechEco', price: 699.99, impact: 'sustainable', reason: 'Recycled materials' },
          { id: 2, name: 'Organic Skincare Set', brand: 'NatureGlow', price: 49.99, impact: 'sustainable', reason: 'Biodegradable packaging' },
          { id: 3, name: 'Plastic Storage Containers', brand: 'StoragePlus', price: 19.99, impact: 'high', reason: 'Non-recyclable materials' },
          { id: 4, name: 'Cotton Bed Sheets', brand: 'ComfyHome', price: 79.99, impact: 'moderate', reason: 'Conventional cotton' },
          { id: 5, name: 'Energy Efficient Blender', brand: 'EcoKitchen', price: 89.99, impact: 'sustainable', reason: 'Energy star certified' },
        ],
        recommendations: [
          { id: 1, name: 'Compostable Phone Case', brand: 'BioCase', price: 29.99, sustainabilityScore: 94, currentScore: 55 },
          { id: 2, name: 'Reusable Food Wraps', brand: 'BeesWrap', price: 19.99, sustainabilityScore: 91, currentScore: 40 },
          { id: 3, name: 'LED Light Bulbs', brand: 'EcoBright', price: 12.99, sustainabilityScore: 89, currentScore: 60 },
        ],
        userSummary: {
          scoreImprovement: 25,
          topCategory: 'Electronics',
        }
      };
    }
  };

  // Function to get impact badge style
  const getImpactBadge = (impact) => {
    switch (impact) {
      case 'sustainable':
        return { text: '🌿 Sustainable', color: 'bg-green-100 text-green-800', bgColor: 'bg-green-500' };
      case 'moderate':
        return { text: '⚠️ Moderate', color: 'bg-yellow-100 text-yellow-800', bgColor: 'bg-yellow-500' };
      case 'high':
        return { text: '🚫 High Impact', color: 'bg-red-100 text-red-800', bgColor: 'bg-red-500' };
      default:
        return { text: '🌿 Sustainable', color: 'bg-green-100 text-green-800', bgColor: 'bg-green-500' };
    }
  };

  // Function to get progress ring for sustainability score
  const ProgressRing = ({ score }) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let strokeColor;
    if (score >= 80) strokeColor = '#4CAF50';
    else if (score >= 60) strokeColor = '#FFC107';
    else strokeColor = '#F44336';

    return (
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="transition-all duration-1000 ease-out"
          />
          <text
            x="50"
            y="50"
            textAnchor="middle"
            dy="7"
            fontSize="20"
            fontWeight="bold"
            fill={strokeColor}
          >
            {score}
          </text>
        </svg>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-6 h-32"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-800 rounded-xl p-6 h-80"></div>
              <div className="bg-gray-800 rounded-xl p-6 h-80"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="h-6 bg-gray-700 rounded w-1/4 mb-6"></div>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-16 bg-gray-700 rounded"></div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="h-6 bg-gray-700 rounded w-1/4 mb-6"></div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-gray-700 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) return null;

  return (
    <div className={styles.container}>
      <div className="max-w-7xl mx-auto">
        {/* Header with Title and Score */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              {context === 'cart' ? '🛒 Cart Sustainability Dashboard' : '📦 Order History Sustainability Dashboard'}
            </h1>
            <p className={styles.subtitle}>
              Track your environmental impact and make more sustainable choices
            </p>
          </div>
          <div className={styles.scoreContainer}>
            <ProgressRing score={dashboardData.sustainabilityScore} />
            <span className={styles.scoreText}>Sustainability Score</span>
          </div>
        </div>

        {/* Key Impact Cards */}
        <div className={styles.cardsGrid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardTitle}>CO₂ Saved</p>
                <h3 className={styles.cardValue}>{dashboardData.co2Saved} kg</h3>
              </div>
              <div className={styles.cardIcon}>
                <span className="text-white text-xl">🌍</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardTitle}>Plastic Avoided</p>
                <h3 className={styles.cardValue}>{dashboardData.plasticAvoided} kg</h3>
              </div>
              <div className={styles.cardIcon}>
                <span className="text-white text-xl">♻️</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardTitle}>Water Saved</p>
                <h3 className={styles.cardValue}>{dashboardData.waterSaved.toLocaleString()} L</h3>
              </div>
              <div className={styles.cardIcon}>
                <span className="text-white text-xl">💧</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <p className={styles.cardTitle}>Sustainable Purchases</p>
                <h3 className={styles.cardValue}>{dashboardData.sustainablePurchases}%</h3>
              </div>
              <div className={styles.cardIcon}>
                <span className="text-white text-xl">🌱</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className={styles.chartsGrid}>
          {/* Category Breakdown Chart */}
          <div className={styles.chartContainer}>
            <h2 className={styles.chartTitle}>Sustainability by Category</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardData.categoryScores} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45} 
                    textAnchor="end" 
                    height={60} 
                    tick={{ fill: '#ddd', fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tick={{ fill: '#ddd' }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      borderColor: '#374151', 
                      borderRadius: '0.5rem',
                      color: 'white'
                    }}
                    formatter={(value) => [`${value}%`, 'Score']}
                    labelStyle={{ color: '#10b981' }}
                  />
                  <Bar dataKey="score" name="Sustainability Score">
                    {dashboardData.categoryScores.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Trend Chart */}
          <div className={styles.chartContainer}>
            <h2 className={styles.chartTitle}>Eco-Score Trend</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboardData.monthlyTrends} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis 
                    dataKey="month" 
                    angle={-45} 
                    textAnchor="end" 
                    height={60} 
                    tick={{ fill: '#ddd', fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[50, 100]} 
                    tick={{ fill: '#ddd' }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      borderColor: '#374151', 
                      borderRadius: '0.5rem',
                      color: 'white'
                    }}
                    formatter={(value) => [`${value}%`, 'Eco-Score']}
                    labelStyle={{ color: '#10b981' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    name="Eco-Score" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ stroke: '#10b981', strokeWidth: 2, r: 5, fill: '#1f2937' }}
                    activeDot={{ r: 8, fill: '#10b981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Product Insights and Recommendations */}
        <div className={styles.contentGrid}>
          {/* Product Insights */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>🛒 Product Insights</h2>
            <div className="space-y-4">
              {dashboardData.productInsights.map((product) => {
                const badge = getImpactBadge(product.impact);
                return (
                  <div key={product.id} className={styles.productItem}>
                    <div className={styles.productHeader}>
                      <div>
                        <h3 className={styles.productName}>{product.name}</h3>
                        <p className={styles.productBrand}>{product.brand} • ${product.price}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                        {badge.text}
                      </span>
                    </div>
                    <div className={styles.productReason}>
                      {product.reason}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personalized Recommendations */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>💡 Recommendations</h2>
            <div className="space-y-4">
              {dashboardData.recommendations.map((product) => (
                <div key={product.id} className={styles.recommendationItem}>
                  <div className={styles.recommendationHeader}>
                    <div>
                      <h3 className={styles.productName}>{product.name}</h3>
                      <p className={styles.productBrand}>{product.brand} • ${product.price}</p>
                    </div>
                    <div className={styles.recommendationScore}>
                      {product.sustainabilityScore}
                    </div>
                  </div>
                  <div className={styles.scoreComparison}>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill} 
                        style={{ width: `${product.sustainabilityScore}%` }}
                      ></div>
                    </div>
                    <span className={styles.scoreLabel}>
                      vs {product.currentScore}
                    </span>
                  </div>
                  <div className={styles.recommendationReason}>
                    Better sustainability score: {product.sustainabilityScore} vs {product.currentScore}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Summary */}
        <div className={styles.summaryContainer}>
          <h2 className={styles.sectionTitle}>📈 Your Impact Summary</h2>
          <div className={styles.summaryGrid}>
            <div className={styles.summaryItem}>
              <div className={styles.summaryIcon}>
                <span className="text-white text-xl">📊</span>
              </div>
              <div>
                <p className={styles.summaryLabel}>Score Improvement</p>
                <p className={styles.summaryValue}>+{dashboardData.userSummary.scoreImprovement}% this month</p>
              </div>
            </div>
            <div className={styles.summaryItem}>
              <div className={styles.summaryIcon}>
                <span className="text-white text-xl">🏆</span>
              </div>
              <div>
                <p className={styles.summaryLabel}>Top Category</p>
                <p className={styles.summaryValue}>{dashboardData.userSummary.topCategory}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernSustainabilityDashboard;