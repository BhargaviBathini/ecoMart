import { React, useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import styles from "./SustainabilityAnalysis.module.css";

const SustainabilityAnalysis = ({ analysis, showMockData = false, context = 'product' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [mockData, setMockData] = useState(null);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    if (showMockData) {
      // Generate mock data based on context
      const mock = generateMockDashboardData(context);
      setMockData(mock);
    }
  }, [showMockData, context]);

  const generateMockDashboardData = (context) => {
    if (context === 'cart') {
      return {
        sustainabilityScore: 78,
        co2Saved: 12.5,
        plasticAvoided: 350,
        waterSaved: 1200,
        productsAnalyzed: 5,
        treesSaved: 1.2,
        energySaved: 45,
        categoryScores: {
          'Electronics': 78,
          'Fashion': 65,
          'Home': 82,
          'Beauty': 58
        },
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
          { month: 'Dec', score: 85 }
        ],
        recommendations: [
          "Choose products with minimal packaging to reduce waste",
          "Opt for reusable items instead of single-use products",
          "Look for items with eco-certifications"
        ]
      };
    } else {
      // Orders context
      return {
        sustainabilityScore: 82,
        co2Saved: 48.3,
        plasticAvoided: 1250,
        waterSaved: 4500,
        productsAnalyzed: 22,
        treesSaved: 4.8,
        energySaved: 180,
        categoryScores: {
          'Electronics': 75,
          'Fashion': 62,
          'Home': 80,
          'Beauty': 55,
          'Food': 70
        },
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
          { month: 'Dec', score: 85 }
        ],
        recommendations: [
          "Consolidate orders to reduce shipping emissions",
          "Choose carbon-neutral shipping options when available",
          "Support brands with strong sustainability practices"
        ]
      };
    }
  };

  const getColor = (percentage, parameterName) => {
    if (parameterName === "carbonFootprint") return styles.blue;
    if (percentage < 50) return styles.red;
    if (percentage < 75) return styles.orange;
    return styles.green;
  };

  const getEmoji = (percentage) => {
    if (percentage < 50) return "😔";
    if (percentage < 75) return "✨";
    return "⭐";
  };

  const getParameterIcon = (key) => {
    const icons = {
      carbonFootprint: "🌍",
      ecoCertifications: "📜",
      energyEfficiency: "⚡",
      recyclability: "♻️",
      waterUsage: "💧",
      biodegradability: "🌱",
      toxicMaterials: "⚠️",
      lifespan: "⏳",
      repairability: "🔧",
      packagingWaste: "📦",
      transportDistance: "🚚",
    };
    return icons[key] || "📊";
  };

  const formatParameterTitle = (parameterName) => {
    // First, split by capital letters and ensure first letter is capital
    const words = parameterName
      .replace(/([A-Z])/g, " $1") // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()) // Capitalize first letter
      .trim(); // Remove any extra spaces

    return words;
  };

  const renderParameter = (param) => (
    <div className={styles.parameter} key={param.parameter}>
      <h3 className={styles.parameterTitle}>
        {getParameterIcon(param.parameter)}{" "}
        {formatParameterTitle(param.parameter)}
        {/* <span className={styles.weightBadge}>
          Weight: {(param.weight * 100).toFixed()}%
        </span> */}
      </h3>
      <div className={styles.parameterContent}>
        <div className={styles["progress-bar"]}>
          {isLoading ? (
            <div className={styles.progressLoading}>
              <div className={styles.skeleton}>
                <div className={styles.skeletonShimmer}></div>
              </div>
            </div>
          ) : (
            <div
              className={`${styles.progress} ${getColor(
                param.rawScore,
                param.parameter
              )}`}
              style={{
                width: `${param.rawScore}%`,
                transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              data-value={
                param.parameter === "carbonFootprint"
                  ? `${param.rawScore}% towards sustainability`
                  : `${param.rawScore}%`
              }
            />
          )}
        </div>
        <div className={styles.scoreWrapper}>
          <span className={styles.actualValue}>
            {param.actualValue} {param.unit}
          </span>
          <span className={styles.contribution}>
            Contribution: {param.weightedScore}
          </span>
          <span className={styles.emoji}>
            {!isLoading && getEmoji(param.rawScore)}
          </span>
        </div>
      </div>
    </div>
  );

  // Fallback chart component using pure CSS
  const CategoryBreakdownChart = ({ context }) => {
    const categoryData = context === 'cart' ? 
      [['Electronics', 78], ['Fashion', 65], ['Home', 82], ['Beauty', 58]] :
      [['Electronics', 75], ['Fashion', 62], ['Home', 80], ['Beauty', 55], ['Food', 70]];
    
    return (
      <div className={styles.fallbackChart}>
        <div className={styles.fallbackChartTitle}>Category Breakdown</div>
        <div className={styles.fallbackChartBars}>
          {categoryData.map(([category, score], index) => (
            <div key={index} className={styles.fallbackChartBarRow}>
              <div className={styles.fallbackChartLabel}>{category}</div>
              <div className={styles.fallbackChartBarContainer}>
                <div 
                  className={styles.fallbackChartBar} 
                  style={{ width: `${score}%` }}
                >
                  <div className={styles.fallbackChartBarFill}></div>
                </div>
                <div className={styles.fallbackChartValue}>{score}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Fallback trend chart component using pure CSS
  const MonthlyTrendChart = ({ context }) => {
    const trendData = context === 'cart' ? 
      [62, 65, 68, 72, 74, 72, 75, 76, 78, 80, 82, 85] :
      [60, 62, 65, 68, 72, 70, 74, 76, 78, 80, 82, 85];
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const maxVal = 100;
    const minVal = 50;
    const range = maxVal - minVal;
    
    return (
      <div className={styles.fallbackChart}>
        <div className={styles.fallbackChartTitle}>Monthly Trend</div>
        <div className={styles.fallbackTrendChart}>
          <div className={styles.fallbackTrendGrid}>
            {/* Grid lines and labels */}
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className={styles.fallbackTrendGridLine} style={{ top: `${i * 25}%` }}>
                <span className={styles.fallbackTrendGridLabel}>
                  {Math.round(minVal + (range * (4 - i) / 4))}
                </span>
              </div>
            ))}
            
            {/* Trend line and points */}
            <div className={styles.fallbackTrendLineContainer}>
              {trendData.map((value, index) => {
                const x = (index / (trendData.length - 1)) * 100;
                const y = 100 - ((value - minVal) / range) * 100;
                
                return (
                  <div key={index}>
                    {/* Point */}
                    <div 
                      className={styles.fallbackTrendPoint}
                      style={{ left: `${x}%`, top: `${y}%` }}
                    ></div>
                    
                    {/* Line to next point */}
                    {index < trendData.length - 1 && (() => {
                      const nextX = ((index + 1) / (trendData.length - 1)) * 100;
                      const nextY = 100 - ((trendData[index + 1] - minVal) / range) * 100;
                      const length = Math.sqrt(Math.pow(nextX - x, 2) + Math.pow(nextY - y, 2));
                      const angle = Math.atan2(nextY - y, nextX - x) * 180 / Math.PI;
                      
                      return (
                        <div 
                          className={styles.fallbackTrendLine}
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            width: `${length}%`,
                            transform: `rotate(${angle}deg)`
                          }}
                        ></div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Month labels */}
          <div className={styles.fallbackTrendMonths}>
            {months.map((month, index) => (
              <div key={index} className={styles.fallbackTrendMonthLabel}>
                {month}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderMockDashboard = () => {
    if (!mockData) return null;

    // Determine color based on score
    let scoreColor, scoreBg;
    if (mockData.sustainabilityScore >= 80) {
      scoreColor = '#2e7d32';
      scoreBg = 'linear-gradient(135deg, #4CAF50, #81C784)';
    } else if (mockData.sustainabilityScore >= 60) {
      scoreColor = '#5D4037';
      scoreBg = 'linear-gradient(135deg, #FFC107, #FFB300)';
    } else {
      scoreColor = '#c62828';
      scoreBg = 'linear-gradient(135deg, #F44336, #EF5350)';
    }

    return (
      <div className={styles["analysis-results"]}>
        <div className={styles.card}>
          {/* Header with title and score */}
          <div className={styles.dashboardHeader}>
            <h2 className={styles.title}>
              {context === 'cart' ? '🛒 Cart' : '📦 Order History'} Sustainability Dashboard
            </h2>
            <div className={styles.scoreBadge} style={{ background: scoreBg }}>
              <div className={styles.scoreValue}>{mockData.sustainabilityScore}</div>
              <div className={styles.scoreLabel}>/100</div>
              <div className={styles.scoreText} style={{ color: scoreColor }}>Sustainability Score</div>
            </div>
          </div>

          {/* Impact Metrics */}
          <div className={styles.metricsGrid}>
            <div className={`${styles.metricCard} ${styles.co2Metric}`}>
              <div className={styles.metricIcon}>🌍</div>
              <div className={styles.metricValue}>
                {mockData.co2Saved.toLocaleString()} kg
              </div>
              <div className={styles.metricLabel}>CO₂ Saved</div>
            </div>
            
            <div className={`${styles.metricCard} ${styles.plasticMetric}`}>
              <div className={styles.metricIcon}>♻️</div>
              <div className={styles.metricValue}>
                {mockData.plasticAvoided.toLocaleString()} g
              </div>
              <div className={styles.metricLabel}>Plastic Avoided</div>
            </div>
            
            <div className={`${styles.metricCard} ${styles.waterMetric}`}>
              <div className={styles.metricIcon}>💧</div>
              <div className={styles.metricValue}>
                {mockData.waterSaved.toLocaleString()} L
              </div>
              <div className={styles.metricLabel}>Water Saved</div>
            </div>
            
            <div className={`${styles.metricCard} ${styles.treesMetric}`}>
              <div className={styles.metricIcon}>🌳</div>
              <div className={styles.metricValue}>
                {mockData.treesSaved.toLocaleString()}
              </div>
              <div className={styles.metricLabel}>Trees Saved</div>
            </div>
          </div>

          {/* Charts */}
          <div className={styles.dashboardGrid}>
            <div className={styles.chartContainer}>
              <CategoryBreakdownChart context={context} />
            </div>
            <div className={styles.chartContainer}>
              <MonthlyTrendChart context={context} />
            </div>
          </div>

          {/* Category Breakdown */}
          <div className={styles.categorySection}>
            <h3>Category Breakdown</h3>
            <div className={styles.categoryGrid}>
              {Object.entries(mockData.categoryScores).map(([category, score]) => (
                <div className={styles.categoryItem} key={category}>
                  <div className={styles.categoryName}>{category}</div>
                  <div className={styles.categoryScoreContainer}>
                    <div className={styles.categoryScoreBar}>
                      <div 
                        className={styles.categoryScoreFill}
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                    <div className={styles.categoryScoreValue}>{score}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className={styles.recommendationsSection}>
            <h3>Personalized Recommendations</h3>
            <ul className={styles.recommendationsList}>
              {mockData.recommendations.map((rec, index) => (
                <li key={index} className={styles.recommendationItem}>
                  <span className={styles.recommendationIcon}>💡</span>
                  <span className={styles.recommendationText}>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Chatbot Button */}
          <button 
            className={styles.chatbotButton}
            onClick={() => setShowChatbot(!showChatbot)}
          >
            💬 Ask EcoBot
          </button>

          {/* Chatbot Container */}
          {showChatbot && (
            <div className={styles.chatbotContainer}>
              <div className={styles.chatbotHeader}>
                <span>🌱 EcoBot</span>
                <button 
                  className={styles.chatbotClose}
                  onClick={() => setShowChatbot(false)}
                >
                  ×
                </button>
              </div>
              <div className={styles.chatbotMessages}>
                <div className={styles.chatbotMessage}>
                  <div className={styles.chatbotMessageSender}>EcoBot 🌱</div>
                  <div>Hi! I'm your sustainability assistant. Ask me anything about eco-friendly products or environmental impact!</div>
                </div>
              </div>
              <div className={styles.chatbotInputContainer}>
                <input 
                  type="text" 
                  className={styles.chatbotInput} 
                  placeholder="Ask about sustainability..."
                />
                <button className={styles.chatbotSendButton}>➤</button>
              </div>
            </div>
          )}

          <div className={styles.disclaimerCard}>
            <div className={styles.disclaimerContent}>
              <span className={styles.aiIcon}>🤖</span>
              <p className={styles.disclaimerText}>
                Mock Data Visualization: This dashboard shows sample sustainability metrics 
                when cart/order analysis is not available. Actual data would be generated 
                from your real shopping data.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // If showing mock data, render the dashboard instead
  if (showMockData) {
    return renderMockDashboard();
  }

  // Original rendering for actual analysis data
  return (
    <div className={styles["analysis-results"]}>
      <div className={styles.card}>
        <h2 className={styles.title}>🌿 Sustainability Analysis</h2>

        <div className={styles["overall-score"]}>
          <h3>Overall Sustainability Score</h3>
          <div className={styles.scoreDisplay}>
            <span className={styles.scoreNumber}>
              {analysis.sustainabilityScore}
            </span>
            <span className={styles.scoreTotal}>/100</span>
            <span className={styles.scoreEmoji}>
              {getEmoji(analysis.sustainabilityScore)}
            </span>
          </div>
        </div>

        <div className={styles.parameters}>
          {analysis.weightedBreakdown
            .sort((a, b) => {
              if (a.parameter === "carbonFootprint") return 1;
              if (b.parameter === "carbonFootprint") return -1;
              return 0;
            })
            .map((param) => renderParameter(param))}
        </div>

        <div className={styles.disclaimerCard}>
          <div className={styles.disclaimerContent}>
            <span className={styles.aiIcon}>🤖</span>
            <p className={styles.disclaimerText}>
              AI-Powered Analysis: This environmental assessment is generated
              using artificial intelligence and should be used as a general
              guide only. Actual environmental impact may vary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

SustainabilityAnalysis.propTypes = {
  analysis: PropTypes.shape({
    sustainabilityScore: PropTypes.number.isRequired,
    weightedBreakdown: PropTypes.arrayOf(
      PropTypes.shape({
        parameter: PropTypes.string.isRequired,
        actualValue: PropTypes.number.isRequired,
        unit: PropTypes.string.isRequired,
        rawScore: PropTypes.number.isRequired,
        weight: PropTypes.number.isRequired,
        weightedScore: PropTypes.string.isRequired,
      })
    ).isRequired,
  }),
  showMockData: PropTypes.bool,
  context: PropTypes.string,
};

export default SustainabilityAnalysis;