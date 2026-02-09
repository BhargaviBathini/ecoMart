class SustainabilityDashboard {
  constructor(containerId, options = {}) {
    this.containerId = containerId;
    this.context = options.context || 'product'; // 'product', 'cart', or 'orders'
    this.products = [];
    this.overallScore = options.score || 0;
    this.container = document.getElementById(containerId) || document.createElement('div');
    this.container.id = containerId || 'sustainability-dashboard';
    this.container.className = 'sustainability-dashboard';
    this.styles = this.getDashboardStyles();
    
    // Initialize with default data structure
    this.data = {
      overallScore: 0,
      metrics: {
        co2Saved: 0,        // in kg
        plasticAvoided: 0,  // in grams
        waterSaved: 0,      // in liters
        productsAnalyzed: 0,
        treesSaved: 0,      // number of trees
        energySaved: 0      // in kWh
      },
      categories: {},
      monthlyTrends: [],
      recommendations: []
    };
    
    // Mock data for demonstration
    this.mockData = {
      cart: {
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
        ]
      },
      orders: {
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
        ]
      }
    };
  }

  async loadData() {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Use mock data based on context
      if (this.context === 'cart' || this.context === 'orders') {
        const mockData = this.mockData[this.context];
        
        // Update metrics
        this.data.metrics = {
          co2Saved: mockData.co2Saved,
          plasticAvoided: mockData.plasticAvoided,
          waterSaved: mockData.waterSaved,
          productsAnalyzed: mockData.productsAnalyzed,
          treesSaved: mockData.treesSaved,
          energySaved: mockData.energySaved
        };
        
        // Set overall score (average of category scores)
        const scores = Object.values(mockData.categoryScores);
        this.data.overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        
        // Set categories and trends
        this.data.categories = mockData.categoryScores;
        this.data.monthlyTrends = mockData.monthlyTrends;
        
        // Generate mock recommendations
        this.data.recommendations = this.generateRecommendations();
        
        // Generate mock products
        this.products = this.generateMockProducts();
      }
      
      return true;
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      throw error;
    }
  }
  
  generateMockProducts() {
    const categories = Object.keys(this.data.categories || {});
    const mockProducts = [];
    
    for (let i = 0; i < 3; i++) {
      const category = categories[i % categories.length];
      const score = this.data.categories[category];
      
      mockProducts.push({
        id: `product-${i + 1}`,
        name: `${category} Product ${i + 1}`,
        category: category,
        price: (Math.random() * 100 + 10).toFixed(2),
        quantity: Math.floor(Math.random() * 3) + 1,
        score: score + (Math.random() * 10 - 5),
        image: `https://via.placeholder.com/80?text=${encodeURIComponent(category)}+${i + 1}`,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    
    return mockProducts;
  }
  
  generateRecommendations() {
    const baseRecs = [
      {
        icon: '🌱',
        title: 'Choose Eco-Friendly Packaging',
        description: 'Select products with minimal or biodegradable packaging to reduce waste.',
        action: { text: 'View options', url: '#' }
      },
      {
        icon: '♻️',
        title: 'Recycle More',
        description: 'Recycle at least 3 more items per week to improve your sustainability score.',
        action: { text: 'Learn how', url: '#' }
      }
    ];
    
    if (this.context === 'cart') {
      baseRecs.unshift({
        icon: '🔄',
        title: 'Complete Your Purchase',
        description: 'Complete your purchase to see your full sustainability impact and get personalized recommendations.',
        action: { text: 'Checkout now', url: '#' }
      });
    } else if (this.context === 'orders') {
      baseRecs.unshift({
        icon: '📦',
        title: 'Consolidate Your Orders',
        description: 'Try to order multiple items together to reduce packaging and shipping emissions.',
        action: { text: 'Shop now', url: '#' }
      });
    }
    
    return baseRecs;
  }
  
  getDashboardStyles() {
    return `
      <style>
        /* Base Styles */
        .sustainability-dashboard {
          font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          max-width: 1200px;
          margin: 20px auto;
          padding: 30px;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          color: #333;
        }
        
        /* Loading and Error States */
        .loading-container, .error-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          text-align: center;
        }
        
        .loading-spinner {
          border: 4px solid rgba(0,0,0,0.1);
          border-radius: 50%;
          border-top: 4px solid #4CAF50;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .error-container {
          color: #d32f2f;
        }
        
        .error-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        
        .retry-button {
          margin-top: 20px;
          padding: 10px 24px;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .retry-button:hover {
          background: #43a047;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        /* Header */
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 32px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }
        
        .dashboard-title {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          margin: 0 0 8px 0;
        }
        
        .dashboard-subtitle {
          font-size: 16px;
          color: #666;
          margin: 0;
          max-width: 600px;
          line-height: 1.5;
        }
        .dashboard-title {
          font-size: 24px;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }
        /* Score Badge */
        .score-badge {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 16px 24px;
          border-radius: 16px;
          background: linear-gradient(135deg, #4CAF50, #81C784);
          color: white;
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
          min-width: 100px;
          text-align: center;
        }
        
        .score-value {
          font-size: 32px;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 4px;
        }
        
        .score-label {
          font-size: 14px;
          font-weight: 600;
          opacity: 0.9;
        }
        /* Metrics Grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
          margin: 32px 0;
        }
        
        .dashboard-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin: 32px 0;
        }
        
        @media (max-width: 900px) {
          .dashboard-row {
            grid-template-columns: 1fr;
          }
        }
        /* Metric Card */
        .metric-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          text-align: left;
          border-left: 4px solid #4CAF50;
          transition: transform 0.2s, box-shadow 0.2s;
          display: flex;
          flex-direction: column;
        }
        
        .metric-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.1);
        }
        
        .metric-card.co2 { border-color: #4CAF50; }
        .metric-card.plastic { border-color: #2196F3; }
        .metric-card.water { border-color: #00BCD4; }
        .metric-card.products { border-color: #9C27B0; }
        .metric-card.trees { border-color: #8BC34A; }
        .metric-card.energy { border-color: #FFC107; }
        .metric-value {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          margin: 8px 0 4px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .metric-value .unit {
          font-size: 16px;
          font-weight: 500;
          color: #666;
        }
        .metric-label {
          font-size: 15px;
          color: #666;
          font-weight: 500;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .metric-icon {
          font-size: 18px;
        }
        
        .metric-change {
          font-size: 13px;
          margin-left: 8px;
          padding: 2px 8px;
          border-radius: 10px;
          font-weight: 500;
        }
        
        .metric-change.positive {
          background: #e8f5e9;
          color: #2e7d32;
        }
        
        .metric-change.negative {
          background: #ffebee;
          color: #c62828;
        }
        /* Chart Container */
        .chart-container {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          height: 320px;
          display: flex;
          flex-direction: column;
        }
        
        .chart {
          flex: 1;
          min-height: 240px;
          position: relative;
        }
        
        .chart-title {
          font-size: 18px;
          font-weight: 600;
          color: #1a1a1a;
          margin: 0 0 20px 0;
          display: flex;
          align-items: center;
        }
        .chart-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 16px 0;
          color: #3c4043;
        }
        /* Product List */
        .product-list {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          margin-top: 32px;
        }
        
        .product-list h3 {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a1a;
          margin: 0 0 20px 0;
          padding-bottom: 12px;
          border-bottom: 1px solid #eee;
        }
        
        .product-items {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .product-card {
          border: 1px solid #eee;
          border-radius: 10px;
          overflow: hidden;
          transition: all 0.2s;
        }
        
        .product-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.08);
        }
        
        .product-image {
          width: 100%;
          height: 160px;
          object-fit: cover;
          border-bottom: 1px solid #f5f5f5;
        }
        
        .product-details {
          padding: 16px;
        }
        
        .product-name {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 8px 0;
          color: #1a1a1a;
        }
        
        .product-meta {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: #666;
          margin-bottom: 12px;
        }
        
        .product-score {
          display: inline-flex;
          align-items: center;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          margin-top: 8px;
        }
        
        .score-high { background: #e8f5e9; color: #2e7d32; }
        .score-medium { background: #fff8e1; color: #f57f17; }
        .score-low { background: #ffebee; color: #c62828; }
        /* Recommendations */
        .recommendations-container {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 24px;
          margin: 32px 0;
        }
        
        .recommendations-container h3 {
          font-size: 20px;
          font-weight: 600;
          color: #1a1a1a;
          margin: 0 0 20px 0;
        }
        
        .recommendations-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .recommendation-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          display: flex;
          gap: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          transition: all 0.2s;
        }
        
        .recommendation-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        
        .recommendation-icon {
          font-size: 24px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e8f5e9;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #4CAF50;
        }
        
        .recommendation-content h4 {
          margin: 0 0 8px 0;
          font-size: 16px;
          color: #1a1a1a;
        }
        
        .recommendation-content p {
          margin: 0 0 12px 0;
          font-size: 14px;
          color: #666;
          line-height: 1.5;
        }
        
        .recommendation-action {
          font-size: 14px;
          font-weight: 500;
          color: #1a73e8;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s;
        }
        
        .recommendation-action:hover {
          color: #0d47a1;
          text-decoration: underline;
        }
        
        /* Summary Cards */
        .summary-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
          margin: 24px 0;
        }
        
        .summary-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .summary-value {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          margin: 8px 0 4px;
        }
        
        .summary-label {
          font-size: 14px;
          color: #666;
        }
        
        .product-item {
          display: flex;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #f1f3f4;
        }
        .product-item:last-child {
          border-bottom: none;
        }
        .product-image {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: 4px;
          margin-right: 16px;
        }
        .product-details {
          flex: 1;
        }
        .product-title {
          font-weight: 500;
          margin: 0 0 4px 0;
          color: #202124;
        }
        .product-meta {
          display: flex;
          align-items: center;
          font-size: 13px;
          color: #5f6368;
        }
        .sustainability-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          margin-right: 8px;
          font-size: 14px;
          cursor: help;
          position: relative;
        }
        .badge-green {
          background: #e8f5e9;
          color: #2e7d32;
        }
        .badge-yellow {
          background: #fff8e1;
          color: #f9a825;
        }
        .badge-red {
          background: #ffebee;
          color: #c62828;
        }
        .tooltip {
          visibility: hidden;
          width: 200px;
          background-color: #333;
          color: #fff;
          text-align: center;
          border-radius: 6px;
          padding: 8px;
          position: absolute;
          z-index: 1;
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
          opacity: 0;
          transition: opacity 0.3s;
          font-size: 12px;
          font-weight: normal;
        }
        .sustainability-badge:hover .tooltip {
          visibility: visible;
          opacity: 1;
        }
        .recommendations {
          margin-top: 24px;
          padding: 16px;
          background: #e8f0fe;
          border-radius: 8px;
        }
        .recommendations-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 12px 0;
          color: #1a73e8;
        }
        .recommendation-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 8px;
          font-size: 14px;
          color: #3c4043;
        }
        .recommendation-item:before {
          content: '•';
          margin-right: 8px;
          color: #1a73e8;
        }
      </style>
    `;
  }

  getDashboardTitle() {
    switch (this.context) {
      case 'cart': return 'Your Cart Sustainability';
      case 'orders': return 'Order Sustainability Insights';
      default: return 'Product Sustainability';
    }
  }

  getDashboardSubtitle() {
    switch (this.context) {
      case 'cart': 
        return 'See the environmental impact of the items in your cart and discover ways to shop more sustainably.';
      case 'orders': 
        return `You've analyzed ${this.data.metrics.productsAnalyzed} products with an average sustainability score of ${this.data.overallScore}.`;
      default: 
        return 'Detailed sustainability information for this product.';
    }
  }

  getProductSectionTitle() {
    switch (this.context) {
      case 'cart': return 'Items in Your Cart';
      case 'orders': return 'Your Recent Orders';
      default: return 'Product Details';
    }
  }

  extractCurrentProductData() {
    // Implementation will depend on your site's structure
    const title = document.querySelector('h1')?.textContent?.trim() || 'Current Product';
    return {
      id: 'current',
      name: title,
      score: this.overallScore,
      category: 'General',
      impact: {
        co2: 0,
        water: 0,
        waste: 0
      },
      badges: []
    };
  }

  async fetchCartItems() {
    // In a real implementation, this would extract items from the cart page
    // For demonstration, using mock data
    return [
      {
        id: 'cart-1',
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        score: 85,
        category: 'Clothing',
        impact: { co2: 2.1, water: 2490, waste: 0.1 },
        badges: ['Organic', 'Fair Trade']
      },
      {
        id: 'cart-2',
        name: 'Bamboo Toothbrush',
        price: 4.99,
        score: 92,
        category: 'Personal Care',
        impact: { co2: 0.2, water: 50, waste: 0.05 },
        badges: ['Biodegradable', 'Plastic-Free']
      }
    ];
  }

  async fetchOrderHistory() {
    // In a real implementation, this would fetch from user's order history
    // For demonstration, using mock data
    return [
      {
        id: 'order-1',
        name: 'Reusable Water Bottle',
        price: 24.99,
        score: 88,
        category: 'Home',
        impact: { co2: 1.5, water: 100, waste: 0.3 },
        badges: ['Reusable', 'BPA Free'],
        purchaseDate: '2023-10-15',
        quantity: 2
      },
      {
        id: 'order-2',
        name: 'Organic Cotton Tote Bag',
        price: 12.99,
        score: 90,
        category: 'Accessories',
        impact: { co2: 0.8, water: 1500, waste: 0.1 },
        badges: ['Organic', 'Reusable'],
        purchaseDate: '2023-10-10',
        quantity: 1
      },
      {
        id: 'order-3',
        name: 'Bamboo Cutlery Set',
        price: 14.99,
        score: 95,
        category: 'Kitchen',
        impact: { co2: 0.3, water: 200, waste: 0.05 },
        badges: ['Compostable', 'Plastic-Free'],
        purchaseDate: '2023-10-05',
        quantity: 1
      }
    ];
  }

  async fetchProducts() {
    try {
      if (this.context === 'cart') {
        return await this.fetchCartItems();
      } else if (this.context === 'orders') {
        return await this.fetchOrderHistory();
      } else {
        // For product page, return current product data
        const productData = this.extractCurrentProductData();
        return productData ? [productData] : [];
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  }

  calculateOverallMetrics() {
    if (this.products.length === 0) return;
    
    let totalScore = 0;
    let totalCO2 = 0;
    let totalWater = 0;
    let totalWaste = 0;
    
    this.products.forEach(product => {
      totalScore += product.score || 0;
      totalCO2 += (product.impact?.co2 || 0) * (product.quantity || 1);
      totalWater += (product.impact?.water || 0) * (product.quantity || 1);
      totalWaste += (product.impact?.waste || 0) * (product.quantity || 1);
    });
    
    this.overallScore = Math.round(totalScore / this.products.length);
    this.totalImpact = {
      co2: parseFloat(totalCO2.toFixed(1)),
      water: Math.round(totalWater),
      waste: parseFloat(totalWaste.toFixed(2))
    };
  }

  renderScoreCard() {
    return `
      <div class="score-card">
        <div class="score-value">${this.overallScore}</div>
        <div class="score-label">${this.context === 'orders' ? 'Average' : ''} Sustainability Score</div>
        <div class="score-description">
          ${this.getScoreDescription(this.overallScore)}
          ${this.products.length > 1 ? `
            <div class="item-count">
              Based on ${this.products.length} items
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  renderImpactCards() {
    return `
      <div class="impact-card">
        <div class="impact-value">${this.totalImpact.co2} kg</div>
        <div class="impact-label">CO₂ Emissions</div>
      </div>
      <div class="impact-card">
        <div class="impact-value">${this.totalImpact.water} L</div>
        <div class="impact-label">Water Usage</div>
      </div>
      <div class="impact-card">
        <div class="impact-value">${this.totalImpact.waste} kg</div>
        <div class="impact-label">Waste Generation</div>
      </div>
    `;
  }

  renderProductCard(product) {
    const quantity = product.quantity > 1 ? `×${product.quantity}` : '';
    const purchaseInfo = this.context === 'orders' && product.purchaseDate ? `
      <div class="purchase-date">
        Purchased on ${new Date(product.purchaseDate).toLocaleDateString()}
      </div>
    ` : '';

    return `
      <div class="product-card">
        <div class="product-score" style="background: ${this.getScoreColor(product.score)}">
          ${product.score}
        </div>
        <div class="product-details">
          <h4>${product.name} ${quantity}</h4>
          <div class="product-category">${product.category}</div>
          <div class="product-price">
            $${(product.price * (product.quantity || 1)).toFixed(2)}
            ${quantity ? `<span class="unit-price">($${product.price.toFixed(2)} each)</span>` : ''}
          </div>
          ${purchaseInfo}
          <div class="product-badges">
            ${(product.badges || []).map(badge => `
              <span class="badge">${badge}</span>
            `).join('')}
          </div>
          ${this.renderProductImpact(product)}
        </div>
      </div>
    `;
  }

  renderProductImpact(product) {
    if (!product.impact) return '';
    
    return `
      <div class="product-impact">
        <div class="impact-metric">
          <span class="metric-icon">🌍</span>
          <span class="metric-value">${product.impact.co2 || 0} kg CO₂</span>
        </div>
        <div class="impact-metric">
          <span class="metric-icon">💧</span>
          <span class="metric-value">${product.impact.water || 0}L</span>
        </div>
        <div class="impact-metric">
          <span class="metric-icon">🗑️</span>
          <span class="metric-value">${product.impact.waste || 0} kg</span>
        </div>
      </div>
    `;
  }

  getScoreColor(score) {
    if (score >= 80) return '#34C759';
    else if (score >= 60) return '#F7DC6F';
    else return '#FFC107';
  }

  getScoreDescription(score) {
    if (score >= 80) return 'Excellent sustainability score!';
    else if (score >= 60) return 'Good sustainability score. Keep up the good work!';
    else return 'Room for improvement. Consider more sustainable options.';
  }

  renderSummaryCards() {
    if (this.context === 'product') return '';
    
    return `
      <div class="summary-cards">
        <div class="summary-card">
          <div class="summary-value">${this.data.overallScore}</div>
          <div class="summary-label">Average Score</div>
        </div>
        <div class="summary-card">
          <div class="summary-value">${this.data.metrics.productsAnalyzed}</div>
          <div class="summary-label">Products Analyzed</div>
        </div>
        <div class="summary-card">
          <div class="summary-value">${Math.round((this.data.overallScore / 100) * 5 * 10) / 10}/5</div>
          <div class="summary-label">Eco Rating</div>
        </div>
        <div class="summary-card">
          <div class="summary-value">${this.data.monthlyTrends.length > 0 ? 
            (this.data.monthlyTrends[this.data.monthlyTrends.length - 1].score - this.data.monthlyTrends[0].score) + '%' : '0%'}</div>
          <div class="summary-label">Improvement</div>
        </div>
      </div>
    `;
  }

  renderImpactCards() {
    const metrics = [
      {
        key: 'co2Saved',
        label: 'CO₂ Emissions',
        value: this.data.metrics.co2Saved,
        unit: 'kg',
        icon: '🌍',
        description: this.context === 'cart' ? 
          'Estimated CO₂ emissions from production and shipping' :
          'Total CO₂ emissions saved compared to conventional products'
      },
      {
        key: 'plasticAvoided',
        label: 'Plastic Waste',
        value: this.data.metrics.plasticAvoided,
        unit: 'g',
        icon: '♻️',
        description: this.context === 'cart' ?
          'Plastic waste from packaging and products' :
          'Plastic waste avoided through sustainable choices'
      },
      {
        key: 'waterSaved',
        label: 'Water Usage',
        value: this.data.metrics.waterSaved,
        unit: 'L',
        icon: '💧',
        description: this.context === 'cart' ?
          'Water used in production and supply chain' :
          'Water saved through sustainable production methods'
      },
      {
        key: 'treesSaved',
        label: 'Trees Saved',
        value: this.data.metrics.treesSaved,
        unit: '',
        icon: '🌳',
        description: 'Equivalent number of trees saved from deforestation'
      },
      {
        key: 'energySaved',
        label: 'Energy Saved',
        value: this.data.metrics.energySaved,
        unit: 'kWh',
        icon: '⚡',
        description: 'Energy saved through sustainable manufacturing'
      }
    ];

    return metrics.map(metric => `
      <div class="metric-card ${metric.key}">
        <div class="metric-label">
          <span class="metric-icon">${metric.icon}</span>
          ${metric.label}
          <span class="metric-tooltip" title="${metric.description}">ℹ️</span>
        </div>
        <div class="metric-value">
          ${metric.value.toLocaleString()}
          ${metric.unit ? `<span class="unit">${metric.unit}</span>` : ''}
        </div>
        <div class="metric-description">
          ${metric.description}
        </div>
      </div>
    `).join('');
  }

  renderProductList() {
    if (this.products.length === 0) {
      return '<div style="text-align: center; padding: 40px 20px; color: #666;">No products to display.</div>';
    }
    
    return this.products.map(product => {
      const scoreClass = this.getScoreClass(product.score);
      const scoreLabel = this.getRatingLabel(product.score);
      
      return `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" class="product-image">
          <div class="product-details">
            <h4 class="product-name">${product.name}</h4>
            <div class="product-meta">
              <span>${product.category}</span>
              <span>$${product.price} x ${product.quantity}</span>
            </div>
            <div class="product-score ${scoreClass}">
              ${product.score}% ${scoreLabel}
            </div>
            ${this.context === 'orders' ? `
              <div style="margin-top: 12px; font-size: 13px; color: #888;">
                Purchased on ${product.date}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  getRatingLabel(score) {
    if (score >= 80) return '🌿 Excellent';
    if (score >= 60) return '🌱 Good';
    if (score >= 40) return '⚠️ Fair';
    if (score >= 20) return '⚠️ Poor';
    return '🚫 Very Poor';
  }
  
  getScoreClass(score) {
    if (score >= 70) return 'score-high';
    if (score >= 40) return 'score-medium';
    return 'score-low';
  }

  initCharts() {
    // Initialize category chart
    this.initCategoryChart();
    
    // Initialize trend chart
    this.initTrendChart();
  }
  
  initCategoryChart() {
    const ctx = document.getElementById('category-chart');
    if (!ctx) return;
    
    const categories = Object.keys(this.data.categories);
    const scores = Object.values(this.data.categories);
    
    // Create gradient for bars
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(76, 175, 80, 0.8)');
    gradient.addColorStop(1, 'rgba(76, 175, 80, 0.2)');
    
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: categories,
        datasets: [{
          label: 'Sustainability Score',
          data: scores,
          backgroundColor: gradient,
          borderColor: '#4CAF50',
          borderWidth: 1,
          borderRadius: 4,
          maxBarThickness: 40
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.parsed.y + '%';
              }
            }
          }
        }
      }
    });
  }
  
  initTrendChart() {
    const ctx = document.getElementById('trend-chart');
    if (!ctx) return;
    
    const months = this.data.monthlyTrends.map(item => item.month);
    const scores = this.data.monthlyTrends.map(item => item.score);
    
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Sustainability Score',
          data: scores,
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          borderWidth: 2,
          tension: 0.3,
          fill: true,
          pointBackgroundColor: '#4CAF50',
          pointBorderColor: '#fff',
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#4CAF50',
          pointHoverBorderColor: '#fff',
          pointHitRadius: 10,
          pointBorderWidth: 2,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: false,
            min: Math.max(0, Math.min(...scores) - 10),
            max: Math.min(100, Math.max(...scores) + 10),
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return 'Score: ' + context.parsed.y + '%';
              }
            }
          }
        }
      }
    });
  }

  async render() {
    try {
      // Add styles to the document
      this.addStyles();
      
      // Clear the container
      this.container.innerHTML = '';
      
      // Show loading state
      this.container.innerHTML = `
        <div class="loading-container">
          <div class="loading-spinner"></div>
          <p>Loading sustainability insights...</p>
        </div>
      `;
      
      // Load data first
      await this.loadData();
      
      // Render the dashboard
      this.container.innerHTML = `
        <div class="dashboard-header">
          <div>
            <h1 class="dashboard-title">${this.getDashboardTitle()}</h1>
            <p class="dashboard-subtitle">${this.getDashboardSubtitle()}</p>
          </div>
          <div class="score-badge">
            <span class="score-value">${this.data.overallScore}</span>
            <span class="score-label">${this.getRatingLabel(this.data.overallScore)}</span>
          </div>
        </div>
        
        ${this.renderSummaryCards()}
        
        <div class="metrics-grid">
          ${this.renderImpactCards()}
        </div>
        
        <div class="dashboard-row">
          <div class="chart-container">
            <h3 class="chart-title">Sustainability by Category</h3>
            <div class="chart" id="category-chart"></div>
          </div>
          <div class="chart-container">
            <h3 class="chart-title">Your Sustainability Trend</h3>
            <div class="chart" id="trend-chart"></div>
          </div>
        </div>
        
        ${this.data.recommendations && this.data.recommendations.length > 0 ? `
          <div class="recommendations-container">
            <h3>${this.context === 'cart' ? 'Eco-Friendly Swaps' : 'Recommendations'}</h3>
            <div class="recommendations-list">
              ${this.data.recommendations.map(rec => `
                <div class="recommendation-card">
                  <span class="recommendation-icon">${rec.icon || '💡'}</span>
                  <div class="recommendation-content">
                    <h4>${rec.title}</h4>
                    <p>${rec.description}</p>
                    ${rec.action ? `<a href="${rec.action.url || '#'}" class="recommendation-action">${rec.action.text || 'Learn more'}</a>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        ${this.products.length > 0 ? `
          <div class="product-list">
            <h3>${this.getProductSectionTitle()}</h3>
            <div class="product-items">
              ${this.renderProductList()}
            </div>
          </div>
        ` : ''}
      `;
      
      // Initialize charts
      this.initCharts();
      
    } catch (error) {
      console.error('Error rendering dashboard:', error);
      this.container.innerHTML = `
        <div class="error-container">
          <div class="error-icon">⚠️</div>
          <h3>Something went wrong</h3>
          <p>We couldn't load the sustainability dashboard. Please try again later.</p>
          <button onclick="location.reload()" class="retry-button">Retry</button>
        </div>
      `;
    }
  }
}

// Make the SustainabilityDashboard available globally
window.SustainabilityDashboard = SustainabilityDashboard;

// Initialize the dashboard when the DOM is loaded if we're in the dashboard page
if (document.getElementById('sustainability-dashboard-container')) {
  document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const context = urlParams.get('context') || 'product';
    const score = parseInt(urlParams.get('score')) || 0;
    
    const dashboard = new SustainabilityDashboard('sustainability-dashboard-container', {
      context: context,
      score: score
    });
    
    dashboard.render();
  });
}
