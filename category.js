(() => {
    const WIDGET_ID = 'ecomart-eco-widget';
    const ALTERNATIVES_WIDGET_ID = 'ecomart-alternatives-widget';
    const SERPER_API_KEY = 'b6aa270b3eb8fa21c12d0dd8cc8a1719fbdc32ed';
    const LOG_PREFIX = '[Eco-Mart]';
  
    // Category definitions with keywords and metrics
    const CATEGORIES = {
      ELECTRONICS: {
        name: 'Electronics & Gadgets',
        keywords: [
          // Mobile Phones
          'iphone', 'samsung galaxy', 'xiaomi', 'oneplus', 'google pixel', 'realme', 'oppo', 'vivo',
          'smartphone', 'mobile phone', 'android phone', 'ios phone',
          // Other Electronics
          'laptop', 'tablet', 'earbuds', 'headphones', 'camera', 'smartwatch', 
          'bluetooth', 'speaker', 'gaming', 'console', 'tv', 'television', 
          'monitor', 'printer', 'scanner', 'projector', 'router', 'modem'
        ],
        metrics: {
          energyEfficiency: { name: 'Energy Efficiency', weight: 25 },
          repairability: { name: 'Repairability', weight: 25 },
          ewasteRecyclability: { name: 'E-waste Recyclability', weight: 30 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      },
      FASHION: {
        name: 'Fashion & Apparel',
        keywords: ['shirt', 't-shirt', 'jeans', 'dress', 'jacket', 'sweater', 'pants', 'shorts', 'skirt', 'top', 'blouse', 'hoodie', 'sweatshirt', 'underwear', 'socks', 'shoes', 'sneakers', 'footwear'],
        metrics: {
          waterUsage: { name: 'Water Usage', weight: 25 },
          ethicalSourcing: { name: 'Ethical Sourcing', weight: 25 },
          materialSustainability: { name: 'Material Sustainability', weight: 25 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 25 }
        }
      },
      HOME: {
        name: 'Home & Kitchen',
        keywords: [
          // Water bottles and drinkware first for priority matching
          'water bottle', 'waterbottle', 'water-bottle', 'drink bottle', 'drinkbottle',
          'tumbler', 'flask', 'thermos', 'canteen', 'water jug', 'water jug',
          // Other home items
          'furniture', 'chair', 'table', 'sofa', 'bed', 'mattress', 'desk', 
          'shelf', 'cabinet', 'kitchen', 'utensil', 'pan', 'pot', 'appliance', 
          'blender', 'mixer', 'toaster'
        ],
        metrics: {
          materialSustainability: { name: 'Material Sustainability', weight: 30 },
          durability: { name: 'Durability', weight: 25 },
          recyclability: { name: 'Recyclability', weight: 25 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      },
      CLEANING: {
        name: 'Household & Cleaning',
        keywords: ['cleaner', 'detergent', 'soap', 'dishwasher', 'laundry', 'disinfectant', 'spray', 'wipe', 'tissue', 'paper towel', 'trash bag', 'garbage bag'],
        metrics: {
          biodegradability: { name: 'Biodegradability', weight: 30 },
          toxicity: { name: 'Toxicity Level', weight: 30 },
          packaging: { name: 'Packaging Recyclability', weight: 20 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      },
      FOOD: {
        name: 'Food & Beverages',
        keywords: ['food', 'beverage', 'snack', 'chocolate', 'coffee', 'tea', 'rice', 'pasta', 'sauce', 'spice', 'cereal', 'granola', 'juice', 'soda', 'water '], // Note the space after 'water' to avoid matching 'waterbottle'
        metrics: {
          organicCertification: { name: 'Organic Certification', weight: 30 },
          localSourcing: { name: 'Local Sourcing', weight: 25 },
          packagingWaste: { name: 'Packaging Waste', weight: 20 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 25 }
        }
      },
      BEAUTY: {
        name: 'Beauty & Personal Care',
        keywords: ['shampoo', 'conditioner', 'soap', 'lotion', 'cream', 'moisturizer', 'sunscreen', 'makeup', 'cosmetic', 'perfume', 'deodorant', 'razor', 'toothbrush', 'toothpaste', 'skincare', 'haircare'],
        metrics: {
          ingredientSafety: { name: 'Ingredient Safety', weight: 30 },
          packaging: { name: 'Packaging', weight: 25 },
          ethicalSourcing: { name: 'Ethical Sourcing', weight: 25 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      }
    };
  
    const debounce = (fn, delay) => {
      let t;
      return (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn(...args), delay);
      };
    };
  
    function isAmazon() { return window.location.hostname.includes('amazon.'); }
    function isFlipkart() { return window.location.hostname.includes('flipkart.'); }
  
    // Check if current page is a cart page
    // Add floating action button for dashboard
    function addDashboardFloatingButton(context) {
      // Remove existing button if any
      const existingButton = document.getElementById('ecomart-dashboard-fab');
      if (existingButton) existingButton.remove();
      
      const buttonText = context === 'cart' ? 'View Cart Impact' : 'View Order Impact';
      
      // Don't show FAB if we're already on the dashboard page
      if (window.location.pathname.includes('dashboard.html')) return;
  
      // Create floating button
      const fab = document.createElement('button');
      fab.id = 'ecomart-dashboard-fab';
      fab.className = 'ecomart-fab';
      fab.title = 'View Sustainability Dashboard';
      
      // Set icon and text based on context
      if (context === 'cart') {
        fab.innerHTML = '🌱 Cart Impact';
      } else if (context === 'orders') {
        fab.innerHTML = '📊 Order History';
      } else {
        fab.innerHTML = '📈 Dashboard';
      }
      
      // Position and style
      fab.style.position = 'fixed';
      fab.style.bottom = '30px';
      fab.style.right = '30px';
      fab.style.zIndex = '9999';
      fab.style.padding = '12px 24px';
      fab.style.borderRadius = '25px';
      fab.style.border = 'none';
      fab.style.backgroundColor = '#4CAF50';
      fab.style.color = 'white';
      fab.style.fontWeight = 'bold';
      fab.style.fontSize = '16px';
      fab.style.cursor = 'pointer';
      fab.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
      fab.style.display = 'flex';
      fab.style.alignItems = 'center';
      fab.style.gap = '8px';
      fab.style.transition = 'all 0.3s ease';
      
      // Hover effect
      fab.onmouseover = () => {
        fab.style.transform = 'translateY(-2px)';
        fab.style.boxShadow = '0 6px 16px rgba(0,0,0,0.25)';
      };
      
      fab.onmouseout = () => {
        fab.style.transform = 'translateY(0)';
        fab.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
      };
      
      // Click handler
      fab.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSustainabilityDashboard(0, context);
      };
      
      document.body.appendChild(fab);
      return fab;
    }
  
    function isCartPage() {
      const path = window.location.pathname.toLowerCase();
      return (
        (isAmazon() && (path.includes('/cart/') || path.includes('/gp/cart/'))) ||
        (isFlipkart() && path.includes('/viewcart')) ||
        document.querySelector('h1, h2, title')?.textContent?.toLowerCase().includes('cart')
      );
    }
  
    // Check if current page is an orders page
    function isOrdersPage() {
      const path = window.location.pathname.toLowerCase();
      return (
        (isAmazon() && (path.includes('/your-orders') || path.includes('/gp/your-account/order-history'))) ||
        (isFlipkart() && path.includes('/my/orders')) ||
        document.querySelector('h1, h2, title')?.textContent?.toLowerCase().includes('order')
      );
    }
  
    function findProductTitleEl() {
      if (isAmazon()) {
        return document.querySelector('#productTitle');
      }
      if (isFlipkart()) {
        return document.querySelector('.B_NuCI');
      }
      return null;
    }
  
    function findInsertionPoint() {
      // insert directly after the title element
      return findProductTitleEl();
    }
  
    function extractProductData() {
      const titleEl = findProductTitleEl();
      const title = titleEl?.textContent?.trim() || '';
      let brand = '';
      let material = '';
  
      if (isAmazon()) {
        brand = document.querySelector('#bylineInfo')?.textContent?.trim() || '';
  
        const techTables = [
          document.querySelector('#productDetails_techSpec_section_1'),
          document.querySelector('#productDetails_techSpec_section_2'),
          document.querySelector('#detailBullets_feature_div')
        ].filter(Boolean);
  
        const tryExtractFromTables = (headerText) => {
          for (const table of techTables) {
            const rows = table.querySelectorAll('tr');
            for (const row of rows) {
              const th = row.querySelector('th, td:nth-child(1)');
              const td = row.querySelector('td:nth-child(2), td');
              const key = th?.textContent?.toLowerCase().trim();
              if (key && key.includes(headerText)) {
                return td?.textContent?.trim() || '';
              }
            }
            const bullets = table.querySelectorAll('li');
            for (const li of bullets) {
              const text = li.textContent || '';
              const parts = text.split(':');
              if (parts.length >= 2) {
                const key = parts[0].toLowerCase().trim();
                const val = parts.slice(1).join(':').trim();
                if (key.includes(headerText)) return val;
              }
            }
          }
          return '';
        };
  
        if (!brand) brand = tryExtractFromTables('brand');
        material = tryExtractFromTables('material');
      } else if (isFlipkart()) {
        brand = document.querySelector('span.B_NuCI')?.textContent?.split(' ')[0] || '';
        const rows = Array.from(document.querySelectorAll('table._14cfVK tr'));
        rows.forEach(tr => {
          const k = tr.querySelector('td:nth-child(1)')?.textContent?.toLowerCase().trim();
          const v = tr.querySelector('td:nth-child(2)')?.textContent?.trim();
          if (k && v) {
            if (k.includes('brand') && !brand) brand = v;
            if (k.includes('material') && !material) material = v;
          }
        });
      }
  
      return { title, brand, material };
    }
  
    async function fetchSustainabilityMetrics(product) {
      // Optional real backend URL: window.ECOMART_CONFIG?.BACKEND_URL
      const backend = window.ECOMART_CONFIG?.BACKEND_URL;
      
      if (backend) {
        try {
          const res = await fetch(`${backend}/sustainability`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...product,
              timestamp: new Date().toISOString(),
              url: window.location.href
            })
          });
          
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          
          const data = await res.json();
          
          // Validate response
          if (!data || typeof data !== 'object') {
            throw new Error('Invalid response format from server');
          }
          
          // Show alternatives after successful fetch
          if (product.title) {
            showSustainableAlternatives(product.title, data.overallScore || 0);
          }
          
          return data;
        } catch (error) {
          console.error('Error fetching sustainability metrics:', error);
          // Fall through to enhanced mock data
        }
      }
  
      // Enhanced mock data with more realistic values
      const category = detectCategory(product.title || '');
      const mockScores = generateMockScores(category.metrics, product.title);
      const overallScore = calculateOverallScore(mockScores, category.metrics);
      
      // Show alternatives with mock data
      if (product.title) {
        showSustainableAlternatives(product.title, overallScore);
      }
      
      return {
        title: product.title || 'Unknown Product',
        brand: product.brand || '',
        material: product.material || '',
        category: category.name,
        scores: mockScores,
        overallScore,
        isMockData: true,
        lastUpdated: new Date().toISOString(),
        recommendations: getRecommendations(mockScores, category, product.title)
      };
    }
    
    function getRecommendations(scores, category, title) {
      const recommendations = [];
      const lowScoreThreshold = 40;
      
      for (const [key, score] of Object.entries(scores)) {
        if (score < lowScoreThreshold) {
          const metric = category.metrics[key];
          if (metric) {
            recommendations.push(`Consider improving ${metric.name.toLowerCase()} (current: ${score}%)`);
          }
        }
      }
      
      // Add specific recommendations based on product type
      if (/plastic|pvc|pet/i.test(title.toLowerCase())) {
        recommendations.push(
          'Plastic products have high environmental impact. Consider alternatives with recycled or biodegradable materials.'
        );
      }
      
      if (recommendations.length === 0) {
        recommendations.push('This product has good sustainability scores. Consider the environmental impact of shipping.');
      }
      
      return recommendations;
    }
  
    function analyzeProductDetails(title) {
      if (!title) return {};
      
      const lowerTitle = title.toLowerCase();
      const isPlastic = /\b(plastic|pvc|pet|hdpe|ldpe|pp|ps|polyethylene|polypropylene|polyester)\b/i.test(lowerTitle);
      const isBeverage = /\b(water|juice|soda|drink|beverage|tea|coffee)\b/i.test(lowerTitle);
      
      return {
        isPlastic,
        isBeverage,
        isBottle: /\b(bottle|bottles|tumbler|flask|thermos|canteen|jug|container)\b/i.test(lowerTitle),
        isElectronic: /\b(phone|mobile|smartphone|tablet|laptop|computer|tv|television|monitor|gadget|device)\b/i.test(lowerTitle),
        isClothing: /\b(shirt|pant|jeans|dress|skirt|top|t-shirt|jacket|hoodie|apparel|clothing|wear)\b/i.test(lowerTitle),
        isFood: /\b(food|snack|chocolate|rice|pasta|sauce|spice|cereal|granola|grocery|edible)\b/i.test(lowerTitle)
      };
    }
  
    function detectCategory(title) {
      if (!title) return getDefaultCategory();
      
      const lowerTitle = title.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
      const words = lowerTitle.split(/[\s-]+/).filter(Boolean);
      const productDetails = analyzeProductDetails(title);
      
      // Special case for water bottles - highest priority
      if (productDetails.isBottle) {
        if (productDetails.isPlastic) {
          return {
            ...CATEGORIES.HOME,
            name: 'Home & Kitchen (Plastic Bottle)',
            metrics: {
              materialImpact: { name: 'Material Impact', weight: 40 },
              recyclability: { name: 'Recyclability', weight: 30 },
              durability: { name: 'Durability', weight: 15 },
              carbonFootprint: { name: 'Carbon Footprint', weight: 15 }
            }
          };
        }
        return CATEGORIES.HOME; // For non-plastic bottles
      }
      
      // First pass: exact multi-word matches (most specific first)
      for (const [key, category] of Object.entries(CATEGORIES)) {
        const matchingKeyword = category.keywords.find(keyword => {
          if (keyword.includes(' ')) {
            // For multi-word keywords, check if they appear consecutively
            return new RegExp(`\\b${keyword}\\b`, 'i').test(lowerTitle);
          }
          return false; // Single words handled in next pass
        });
        
        if (matchingKeyword) {
          return category;
        }
      }
      
      // Second pass: single word matches
      for (const [key, category] of Object.entries(CATEGORIES)) {
        if (category.keywords.some(keyword => 
          !keyword.includes(' ') && new RegExp(`\\b${keyword}\\b`, 'i').test(lowerTitle)
        )) {
          return category;
        }
      }
      
      // Second pass: material-based detection
      if (productDetails.isElectronic) return CATEGORIES.ELECTRONICS;
      if (productDetails.isClothing) return CATEGORIES.FASHION;
      if (productDetails.isFood) return CATEGORIES.FOOD;
      
      // Third pass: material-based scoring adjustment
      if (productDetails.isPlastic) {
        return {
          ...getDefaultCategory(),
          name: 'General (Plastic)',
          metrics: {
            materialImpact: { name: 'Material Impact', weight: 40 },
            recyclability: { name: 'Recyclability', weight: 30 },
            biodegradability: { name: 'Biodegradability', weight: 20 },
            carbonFootprint: { name: 'Carbon Footprint', weight: 10 }
          }
        };
      }
      return {
        name: 'General',
        metrics: {
          sustainability: { name: 'Sustainability', weight: 30 },
          recyclability: { name: 'Recyclability', weight: 25 },
          ethicalSourcing: { name: 'Ethical Sourcing', weight: 25 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      };
    }
  
    function getDefaultCategory() {
      return {
        name: 'General',
        metrics: {
          sustainability: { name: 'Sustainability', weight: 30 },
          recyclability: { name: 'Recyclability', weight: 25 },
          ethicalSourcing: { name: 'Ethical Sourcing', weight: 25 },
          carbonFootprint: { name: 'Carbon Footprint', weight: 20 }
        }
      };
    }
  
    function getRatingLabel(score) {
      if (score >= 80) return { label: 'Excellent', emoji: '🌿', color: '#0a7d32' };
      if (score >= 60) return { label: 'Good', emoji: '🌱', color: '#2e7d32' };
      if (score >= 40) return { label: 'Fair', emoji: '🍂', color: '#b26a00' };
      return { label: 'Poor', emoji: '🔴', color: '#b12218' };
    }
  
    function generateMockScores(metrics, productTitle = '') {
      const scores = {};
      const title = (productTitle || '').toLowerCase();
      const isPlastic = /plastic|pvc|pet|hdpe|ldpe|pp|ps/i.test(title);
      
      // Base scores based on material
      const baseScores = {
        materialImpact: isPlastic ? 30 : 70,
        recyclability: isPlastic ? 40 : 75,
        sustainability: isPlastic ? 35 : 80,
        carbonFootprint: isPlastic ? 45 : 65,
        // Other metrics
        durability: 70,
        ethicalSourcing: 60,
        packaging: 50,
        biodegradability: isPlastic ? 20 : 70
      };
      
      // Adjust based on product type
      if (/phone|mobile|smartphone|tablet/i.test(title)) {
        baseScores.recyclability = 25;  // E-waste is a big issue
        baseScores.durability = 80;     // But devices last long
      }
      
      if (/organic|natural|eco.?friendly|sustainable/i.test(title)) {
        baseScores.sustainability += 15;
        baseScores.materialImpact += 10;
      }
      
      // Generate scores based on metrics
      for (const [key, metric] of Object.entries(metrics)) {
        const baseScore = baseScores[key.toLowerCase()] || 50;
        // Add some randomness but keep it within reasonable bounds
        const variation = (Math.random() * 20) - 10; // -10 to +10
        scores[key] = Math.max(0, Math.min(100, Math.round(baseScore + variation)));
      }
      
      return scores;
    }
  
    function calculateOverallScore(scores, metrics) {
      let totalScore = 0;
      let totalWeight = 0;
      
      for (const [key, score] of Object.entries(scores)) {
        if (metrics[key]) {
          totalScore += score * (metrics[key].weight / 100);
          totalWeight += metrics[key].weight;
        }
      }
      
      // Normalize to 0-100 scale
      return Math.round((totalScore / totalWeight) * 100);
    }
  
    async function getGeminiAlternatives(productTitle, currentCategory) {
      const GEMINI_API_KEY = 'AIzaSyBudnJACiUQu3jnYeWeqvGglvvl1ePIEKg'; // Your API key
      const categoryName = currentCategory?.name || 'product';
      
      try {
        const prompt = `You are an expert in sustainable products. Provide 3-5 specific, real eco-friendly alternative products to "${productTitle}" (category: ${categoryName}). 
        For each alternative, provide:
        1. Product name (required)
        2. Brand name (if available)
        3. Material/features that make it sustainable (be specific)
        4. Why it's better than the original (be specific about environmental benefits)
        5. Estimated price range (if known)
        6. Estimated sustainability score (0-100), where 70 is good, 80 is very good, 90+ is excellent
        
        Format as a valid JSON array of objects with these exact property names:
        [{
          "name": "Product name",
          "brand": "Brand name (or empty string if unknown)",
          "material": "Primary sustainable material",
          "benefits": "Specific environmental benefits (2-3 sentences)",
          "price": "Price range or empty if unknown",
          "score": 85
        }]`;
        
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{
                role: 'user',
                parts: [{ text: prompt }]
              }],
              generationConfig: {
                temperature: 0.7,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 2048
              }
            })
          }
        );
        
        if (!response.ok) {
          const error = await response.text();
          throw new Error(`Gemini API error: ${error}`);
        }
        
        const data = await response.json();
        
        if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
          throw new Error('Invalid response format from Gemini API');
        }
        
        const content = data.candidates[0].content.parts[0].text;
        console.log(LOG_PREFIX, 'Gemini raw response:', content);
        
        // Extract JSON from the response (handles markdown code blocks)
        const jsonMatch = content.match(/\[\s*\{[\s\S]*\}\s*\]/);
        if (jsonMatch) {
          const jsonString = jsonMatch[0]
            .replace(/```json\n?|```/g, '') // Remove markdown code block markers
            .replace(/\n/g, ' ') // Replace newlines with spaces
            .replace(/\s+/g, ' ') // Normalize whitespace
            .replace(/([{,])\s*([a-zA-Z0-9_]+)\s*:/g, '$1"$2":') // Add quotes to property names
            .replace(/:\s*'([^']*)'/g, ': "$1"'); // Replace single quotes with double quotes
          
          try {
            const result = JSON.parse(jsonString);
            if (!Array.isArray(result)) {
              throw new Error('Expected an array of alternatives');
            }
            return result;
          } catch (parseError) {
            console.error('Error parsing Gemini response:', parseError);
            console.error('Problematic JSON string:', jsonString);
            throw new Error('Failed to parse Gemini response');
          }
        }
        
        throw new Error('No valid JSON array found in response');
        
      } catch (error) {
        console.error(LOG_PREFIX, 'Error in getGeminiAlternatives:', error);
        // Return a fallback response if the API call fails
        return [{
          name: 'Eco-friendly ' + (currentCategory?.name || 'product'),
          brand: 'Various Brands',
          material: 'Sustainable materials',
          benefits: 'This product is made with environmentally friendly materials and sustainable manufacturing processes.',
          price: 'Varies',
          score: 75
        }];
      }
    }
  
    async function findSustainableAlternatives(productTitle, currentScore, currentCategory) {
      console.log(LOG_PREFIX, 'Finding sustainable alternatives for:', productTitle);
      
      try {
        // Get alternatives from Gemini
        console.log(LOG_PREFIX, 'Fetching alternatives from Gemini...');
        const geminiAlternatives = await getGeminiAlternatives(productTitle, currentCategory);
        
        if (!geminiAlternatives || geminiAlternatives.length === 0) {
          console.log(LOG_PREFIX, 'No alternatives found from Gemini');
          return [];
        }
        
        console.log(LOG_PREFIX, `Found ${geminiAlternatives.length} alternatives from Gemini`);
        
        // Convert Gemini format to our standard format
        const alternatives = geminiAlternatives.map(alt => {
          const material = alt.material || 'sustainable materials';
          const benefits = alt.benefits || 'Eco-friendly alternative';
          const score = Math.min(100, Math.max(0, alt.score || 70)); // Ensure score is between 0-100
          
          return {
            title: alt.name ? `${alt.brand || 'Eco'} ${alt.name}`.trim() : 'Eco-friendly alternative',
            link: `https://www.google.com/search?q=${encodeURIComponent((alt.brand || '') + ' ' + (alt.name || '') + ' buy')}`,
            snippet: `${material}. ${benefits}`,
            price: alt.price || 'Price not available',
            score: score,
            sustainabilityDiff: score - currentScore,
            source: 'gemini-ai',
            timestamp: new Date().toISOString(),
            features: [
              material,
              ...benefits.split('. ').slice(0, 2).filter(Boolean)
            ],
            materialType: material.split(' ')[0].toLowerCase()
          };
        });
        
        // Sort by sustainability score (descending)
        const sortedAlternatives = [...alternatives]
          .sort((a, b) => b.sustainabilityDiff - a.sustainabilityDiff)
          .slice(0, 5);  // Return max 5 results
        
        console.log(LOG_PREFIX, 'Returning', sortedAlternatives.length, 'alternatives');
        return sortedAlternatives;
        
      } catch (error) {
        console.error(LOG_PREFIX, 'Error in findSustainableAlternatives:', error);
        return [];
      }
    }
  
    function estimateSustainabilityScore(title) {
      // Use existing scoring logic to estimate score from title
      const category = detectCategory(title);
      const scores = generateMockScores(category.metrics, title);
      return calculateOverallScore(scores, category.metrics);
    }
  
    // Helper function to determine the primary material type
    function getMaterialType(indicators) {
      if (indicators.hasBamboo) return 'Bamboo';
      if (indicators.hasWood) return 'Wood';
      if (indicators.hasGlass) return 'Glass';
      if (indicators.hasStainless) return 'Stainless Steel';
      if (indicators.hasHemp) return 'Hemp';
      if (indicators.hasJute) return 'Jute';
      if (indicators.hasCotton) return 'Cotton';
      if (indicators.hasBioplastic) return 'Plant-based Material';
      if (indicators.hasSilicone) return 'Silicone';
      if (indicators.hasRecycled) return 'Recycled Material';
      return 'Eco-friendly';
    }
  
    function renderAlternativesWidget(alternatives, currentScore) {
      // Remove existing widget if it exists
      const existingWidget = document.getElementById(ALTERNATIVES_WIDGET_ID);
      if (existingWidget) {
        existingWidget.remove();
      }
  
      const widget = document.createElement('div');
      widget.id = ALTERNATIVES_WIDGET_ID;
      widget.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 400px;
        max-height: 80vh;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      `;
  
      // Header with title and close button
      const header = document.createElement('div');
      header.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: #2e7d32;
        color: white;
        font-weight: 600;
        font-size: 16px;
      `;
    
      header.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>🌱 Sustainable Alternatives</span>
          <div style="font-size: 12px; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 10px;">
            ${alternatives.length} found
          </div>
        </div>
        <button id="close-alternatives" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer; line-height: 1; padding: 0 4px;">×</button>
      `;
      widget.appendChild(header);
  
      // Close button handler
      header.querySelector('#close-alternatives').addEventListener('click', () => {
        widget.remove();
      });
  
      // Content container
      const content = document.createElement('div');
      content.style.cssText = `
        padding: 0;
        overflow-y: auto;
        flex-grow: 1;
      `;
  
      if (alternatives.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.style.cssText = 'padding: 24px 16px; text-align: center; color: #666;';
        emptyState.innerHTML = `
          <div style="font-size: 48px; margin-bottom: 12px;">♻️</div>
          <div style="font-weight: 500; margin-bottom: 8px;">No sustainable alternatives found</div>
          <div style="font-size: 13px;">We couldn't find any more sustainable options for this product.</div>
        `;
        content.appendChild(emptyState);
      } else {
        alternatives.forEach((alt, index) => {
          const altEl = document.createElement('div');
          altEl.style.cssText = `
            padding: 16px;
            border-bottom: 1px solid #f0f0f0;
            background: ${index % 2 === 0 ? '#f9f9f9' : 'white'};
          `;
          
          // Calculate sustainability improvement
          const improvement = Math.max(0, alt.sustainabilityDiff);
          const isMoreSustainable = improvement > 0;
          
          // Get top 2 metrics for quick view
          const topMetrics = Object.entries(alt.metrics || {})
            .sort((a, b) => (b[1].percentage_score * b[1].confidence) - (a[1].percentage_score * a[1].confidence))
            .slice(0, 2);
          
          altEl.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <div style="font-weight: 600; font-size: 15px; line-height: 1.4;">${alt.title}</div>
              <div style="font-size: 14px; font-weight: 600; color: #2e7d32;">${alt.price}</div>
            </div>
            
            <div style="margin-bottom: 10px;">
              <div style="display: flex; align-items: center; margin-bottom: 4px;">
                <div style="width: 100%; height: 8px; background: #e0e0e0; border-radius: 4px; overflow: hidden; margin-right: 8px;">
                  <div style="width: ${alt.score}%; height: 100%; background: #4CAF50; border-radius: 4px;"></div>
                </div>
                <div style="font-size: 13px; font-weight: 500; color: #2e7d32;">${Math.round(alt.score)}/100</div>
              </div>
              ${isMoreSustainable ? `
                <div style="display: flex; align-items: center; font-size: 12px; color: #2e7d32; background: #e8f5e9; padding: 2px 8px; border-radius: 4px; display: inline-flex; margin-bottom: 6px;">
                  <span>▲</span> ${improvement}% more sustainable than current product
                </div>
              ` : ''}
            </div>
            
            ${topMetrics.length > 0 ? `
              <div style="display: flex; gap: 8px; margin-bottom: 10px;">
                ${topMetrics.map(([key, metric]) => `
                  <div style="font-size: 11px; background: #f5f5f5; padding: 4px 8px; border-radius: 4px;">
                    <div style="font-weight: 500; color: #333;">${key}</div>
                    <div style="color: #4CAF50; font-weight: 600;">${metric.percentage_score}%</div>
                    <div style="font-size: 9px; color: #666; margin-top: 2px;">${metric.unit || ''}</div>
                  </div>
                `).join('')}
              }
              </div>
            ` : ''}
            
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <a href="${alt.link}" target="_blank" 
                 style="color: #1a73e8; font-size: 13px; text-decoration: none; font-weight: 500;">
                View Product
              </a>
              ${alt.data_sources?.length ? `
                <div style="font-size: 10px; color: #666; text-align: right; max-width: 60%;">
                  Sources: ${alt.data_sources.slice(0, 2).join(', ')}${alt.data_sources.length > 2 ? '...' : ''}
                </div>
              ` : ''}
            </div>
          `;
          
          content.appendChild(altEl);
        });
      }
  
      widget.appendChild(content);
      document.body.appendChild(widget);
      
      // Add animation
      widget.style.transform = 'translateY(20px)';
      widget.style.opacity = '0';
      widget.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out';
      
      requestAnimationFrame(() => {
        widget.style.transform = 'translateY(0)';
        widget.style.opacity = '1';
      });
    };
  
    async function showSustainableAlternatives(productTitle, currentScore) {
      try {
        const category = detectCategory(productTitle);
        const alternatives = await findSustainableAlternatives(productTitle, currentScore, category);
        renderAlternativesWidget(alternatives, currentScore);
      } catch (error) {
        console.error('Error showing alternatives:', error);
        // Show error state in UI
        renderAlternativesWidget([], 0);
        const loadingHtml = `
          <div style="margin: 8px 0; padding: 12px; background: #f8f9fa; border-radius: 8px;">
            <div style="font-weight: 600; margin-bottom: 8px; color: #1a1a1a;">🌿 Analyzing Sustainability...</div>
            <div style="height: 4px; background: #e0e0e0; border-radius: 2px; overflow: hidden;">
              <div style="width: 100%; height: 100%; background: #0a7d32; animation: loading 2s infinite;"></div>
            </div>
          </div>
          <style>
            @keyframes loading {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
          </style>
        `;
        
        const existing = document.getElementById(WIDGET_ID);
        const anchor = findInsertionPoint();
        
        if (!anchor) {
          console.warn(LOG_PREFIX, 'Could not find insertion point for widget');
          return;
        }
        
        if (existing) {
          existing.innerHTML = loadingHtml;
        } else {
          const container = document.createElement('div');
          container.id = WIDGET_ID;
          container.style.marginTop = isAmazon() ? '6px' : '8px';
          container.style.marginLeft = isAmazon() ? '0' : '0';
          container.innerHTML = loadingHtml;
          anchor.insertAdjacentElement('afterend', container);
        }
        return;
      }
  
      // Process metrics and calculate scores
      const category = detectCategory(metrics.title || '');
      const scores = generateMockScores(category.metrics);
      const overallScore = calculateOverallScore(scores, category.metrics);
      const rating = getRatingLabel(overallScore);
  
      // Generate metrics HTML with confidence indicators
      const metricsHtml = Object.entries(category.metrics).map(([key, metric]) => {
        const score = scores[key] || 0;
        return `
          <div style="margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 13px;">
              <span>${metric.name}</span>
              <span style="font-weight: 600;">${Math.round(score)}%</span>
            </div>
            <div style="height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
              <div style="width: ${score}%; height: 100%; background: ${rating.color}; border-radius: 3px;"></div>
            </div>
          </div>
        `;
      }).join('');
  
      const html = `
        <div style="margin: 16px 0; padding: 16px; background: #ffffff; border-radius: 10px; 
                   box-shadow: 0 2px 8px rgba(0,0,0,0.08); border: 1px solid #e0e0e0;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
            <h3 style="margin: 0; font-size: 15px; font-weight: 700; color: #1a1a1a; display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 18px;">🌱</span> Sustainability Analysis
            </h3>
            <div style="display: flex; gap: 6px;">
              <div style="padding: 4px 8px; background: ${rating.color}15; border-radius: 4px; 
                          color: ${rating.color}; font-size: 12px; font-weight: 600;">
                ${category.name}
              </div>
            </div>
          </div>
          
          <div style="margin: 12px 0;">
            ${metricsHtml}
          </div>
          
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #f0f0f0; text-align: center;">
            <div style="font-size: 18px; font-weight: 700; color: ${rating.color}; line-height: 1.2;">
              ${Math.round(overallScore)}% ${rating.emoji}
            </div>
            <div style="font-size: 13px; font-weight: 600; color: #333; margin: 4px 0 2px;">
              ${rating.label} Sustainability
            </div>
            <div style="font-size: 11px; color: #666; margin-top: 4px;">
              Based on ${Object.keys(scores).length} key metrics
            </div>
          </div>
          
          <div style="margin-top: 16px; text-align: center;">
            <button id="find-alternatives" style="
              background: #4CAF50; 
              color: white; 
              border: none; 
              padding: 8px 16px; 
              border-radius: 4px; 
              font-size: 13px; 
              font-weight: 600;
              cursor: pointer;
              transition: background 0.2s;
            ">
              🔍 Find Sustainable Alternatives
            </button>
          </div>
        </div>
      `;
  
      const container = document.getElementById(WIDGET_ID) || document.createElement('div');
      container.id = WIDGET_ID;
      container.style.marginTop = isAmazon() ? '12px' : '16px';
      container.style.marginBottom = '20px';
      container.style.width = '100%';
      container.style.maxWidth = '600px';
      container.innerHTML = html;
  
      // Add click handler for alternatives button
      const button = container.querySelector('#find-alternatives');
      if (button) {
        button.addEventListener('click', () => {
          const productData = extractProductData();
          showSustainableAlternatives(productData.title, overallScore);
        });
      }
  
      // Insert the widget if it's new
      if (!document.getElementById(WIDGET_ID)) {
        const insertionPoint = findInsertionPoint();
        if (insertionPoint) {
          insertionPoint.insertAdjacentElement('afterend', container);
        } else {
          console.warn(LOG_PREFIX, 'Could not find insertion point for widget');
        }
      }
  
      return container;
  
    // Close the showSustainableAlternatives function
    }
  
    function renderWidget(metrics) {
      const existing = document.getElementById(WIDGET_ID);
      const isCart = isCartPage();
      const isOrders = isOrdersPage();
      
      // Only require metrics for product pages
      if (!isCart && !isOrders && !metrics) {
        if (existing) existing.remove();
        return null;
      }
  
      // For cart/orders pages, we'll use default values if metrics aren't available
      const { scores = {}, category = getDefaultCategory(), overallScore = 0 } = metrics || {};
      const rating = getRatingLabel(overallScore);
      const anchor = findInsertionPoint();
      
      if (!anchor) {
        console.warn(LOG_PREFIX, 'Could not find insertion point for widget');
        return null;
      }
  
      // Generate metrics HTML with confidence indicators
      const metricsHtml = Object.entries(category.metrics).map(([key, metric]) => {
        const score = scores[key] || 0;
        return `
          <div style="margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 13px;">
              <span>${metric.name}</span>
              <span style="font-weight: 600;">${Math.round(score)}%</span>
            </div>
            <div style="height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
              <div style="width: ${score}%; height: 100%; background: ${rating.color}; border-radius: 3px;"></div>
            </div>
          </div>
        `;
      }).join('');
  
      const html = `
        <div style="margin: 16px 0; padding: 16px; background: #ffffff; border-radius: 10px; 
                   box-shadow: 0 2px 8px rgba(0,0,0,0.08); border: 1px solid #e0e0e0;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
            <h3 style="margin: 0; font-size: 15px; font-weight: 700; color: #1a1a1a; display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 18px;">🌱</span> Sustainability Analysis
            </h3>
            <div style="display: flex; gap: 6px;">
              <div style="padding: 4px 8px; background: ${rating.color}15; border-radius: 4px; 
                          color: ${rating.color}; font-size: 12px; font-weight: 600;">
                ${category.name}
              </div>
            </div>
          </div>
          
          <div style="margin: 12px 0;">
            ${metricsHtml}
          </div>
          
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #f0f0f0; text-align: center;">
            <div style="font-size: 18px; font-weight: 700; color: ${rating.color}; line-height: 1.2;">
              ${Math.round(overallScore)}% ${rating.emoji}
            </div>
            <div style="font-size: 13px; font-weight: 600; color: #333; margin: 4px 0 2px;">
              ${rating.label} Sustainability
            </div>
            <div style="font-size: 11px; color: #666; margin-top: 4px;">
              Based on ${Object.keys(scores).length} key metrics
            </div>
          </div>
          
          <div style="margin-top: 16px; text-align: center;">
            <button id="find-alternatives" style="
              background: #4CAF50; 
              color: white; 
              border: none; 
              padding: 8px 16px; 
              border-radius: 4px; 
              font-size: 13px; 
              font-weight: 600;
              cursor: pointer;
              transition: background 0.2s;
            ">
              🔍 Find Sustainable Alternatives
            </button>
          </div>
        </div>
      `;
  
      const container = document.getElementById(WIDGET_ID) || document.createElement('div');
      container.id = WIDGET_ID;
      container.style.marginTop = isAmazon() ? '12px' : '16px';
      container.style.marginBottom = '20px';
      container.style.width = '100%';
      container.style.maxWidth = '600px';
      container.innerHTML = html;
  
      // Add click handler for alternatives button
      const button = container.querySelector('#find-alternatives');
      if (button) {
        button.addEventListener('click', () => {
          const productData = extractProductData();
          showSustainableAlternatives(productData.title, overallScore);
        });
      }
  
      // Insert the widget if it's new
      if (!existing) {
        anchor.insertAdjacentElement('afterend', container);
      }
  
      return container;
    }
  
    let lastUrl = location.href;
    let lastTitle = '';
    let inflightPromise = null;
  
    const update = async () => {
      try {
        const { title } = extractProductData();
        if (!title) return;
        if (title === lastTitle) return; // avoid repeats on minor DOM churn
        lastTitle = title;
        
        // Show loading state
        renderWidget(null);
        
        // Fetch metrics
        const productData = extractProductData();
        inflightPromise = fetchSustainabilityMetrics(productData);
        const metrics = await inflightPromise;
        
        if (metrics) {
          const category = detectCategory(metrics.title || '');
          const scores = generateMockScores(category.metrics, metrics.title);
          const overallScore = calculateOverallScore(scores, category.metrics);
          
          renderWidget({
            scores,
            category,
            overallScore
          });
        }
      } catch (e) {
        console.warn(LOG_PREFIX, 'Error in update:', e);
      }
    };
  
    const handleRouteChange = () => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        lastTitle = '';
        setTimeout(update, 250);
      }
    };
  
    const debouncedScan = debounce(() => {
      // Try to locate title and update
      update();
    }, 300);
  
    // Observe DOM changes (SPA)
    const mo = new MutationObserver(debouncedScan);
    mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
  
    // Hook into history API for SPA nav
    const pushState = history.pushState;
    history.pushState = function() { pushState.apply(this, arguments); handleRouteChange(); };
    window.addEventListener('popstate', handleRouteChange);
  
    // Add dashboard FAB on cart/orders pages
    function checkAndAddDashboardButton() {
      if (isCartPage()) {
        addDashboardFloatingButton('cart');
      } else if (isOrdersPage()) {
        addDashboardFloatingButton('orders');
      }
      
      // Re-check periodically to ensure button appears after page changes
      setTimeout(checkAndAddDashboardButton, 3000);
    }
  
    // Initial run
    setTimeout(() => {
      update();
      checkAndAddDashboardButton();
    }, 400);
  
    // Helper function to show error messages
    function showError(message) {
      const container = document.getElementById('sustainability-dashboard-container') || 
                       document.getElementById('dashboard-content');
      if (container) {
        container.innerHTML = `
          <div style="text-align: center; padding: 20px; color: #d32f2f;">
            <p>${message}</p>
            <button onclick="location.reload()" style="margin-top: 15px; padding: 8px 16px; background: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer;">
              Try Again
            </button>
          </div>`;
      } else {
        console.error('Dashboard error:', message);
      }
    }
  
    // Show sustainability dashboard
    async function showSustainabilityDashboard(overallScore, context = 'product') {
      // Determine context if not provided
      if (!context || context === 'product') {
        if (isCartPage()) context = 'cart';
        else if (isOrdersPage()) context = 'orders';
      }
      try {
        // Create a modal container
        const modal = document.createElement('div');
        modal.id = 'sustainability-dashboard-modal';
        modal.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10000;
          padding: 20px;
          overflow-y: auto;
        `;
  
        // Create modal container
        const modalContainer = document.createElement('div');
        modalContainer.id = 'sustainability-dashboard';
        modalContainer.style.cssText = `
          background: white;
          border-radius: 16px;
          max-width: 1200px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        `;
  
        // Add close button
        const closeButton = document.createElement('button');
        closeButton.textContent = '×';
        closeButton.style.cssText = `
          position: absolute;
          top: 20px;
          right: 20px;
          background: #f1f8e9;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          font-size: 28px;
          cursor: pointer;
          color: #2e7d32;
          z-index: 100;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          transition: all 0.2s ease;
        `;
        closeButton.onmouseover = () => {
          closeButton.style.background = '#c8e6c9';
          closeButton.style.transform = 'scale(1.05)';
        };
        closeButton.onmouseout = () => {
          closeButton.style.background = '#f1f8e9';
          closeButton.style.transform = 'scale(1)';
        };
        closeButton.onclick = () => {
          modal.remove();
          document.body.style.overflow = '';
        };
  
        // Add dashboard content
        modalContainer.innerHTML = `
          <div style="position: absolute; top: 20px; right: 20px; z-index: 100;">
            <button style="background: #f1f8e9; border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 28px; cursor: pointer; color: #2e7d32; box-shadow: 0 2px 6px rgba(0,0,0,0.1); transition: all 0.2s ease;">×</button>
          </div>
          <div style="padding: 30px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
              <h2 style="margin: 0; color: #2e7d32; font-size: 28px; font-weight: 700;">
                ${context === 'cart' ? '🛒 Cart' : context === 'orders' ? '📦 Order History' : 'Your'} Sustainability Dashboard
              </h2>
              <div id="overall-score-badge" style="display: flex; align-items: center; gap: 10px;">
                <!-- Overall score will be inserted here -->
              </div>
            </div>
            <div id="dashboard-content">
              <div style="text-align: center; padding: 40px 0;">
                <div class="spinner" style="width: 40px; height: 40px; margin: 0 auto 20px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                <p>Loading your sustainability insights...</p>
              </div>
            </div>
          </div>
          <style>
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        `;
  
        // Add close button event listener
        const closeBtn = modalContainer.querySelector('button');
        if (closeBtn) {
          closeBtn.onclick = () => {
            modal.remove();
            document.body.style.overflow = '';
          };
        }
  
        modal.appendChild(modalContainer);
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
  
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
          }
        });
  
        // Create and set up the dashboard container
        const dashboardContent = document.getElementById('dashboard-content');
        if (dashboardContent) {
          dashboardContent.innerHTML = '';
          const container = document.createElement('div');
          container.id = 'sustainability-dashboard-container';
          container.style.width = '100%';
          container.style.padding = '20px';
          dashboardContent.appendChild(container);
        }
  
        // Function to initialize the dashboard with visualizations
        const initDashboard = () => {
          try {
            const container = document.getElementById('sustainability-dashboard-container');
            if (!container) {
              console.error('Dashboard container not found');
              return;
            }
  
            // Clear any previous content
            container.innerHTML = `
              <div class="dashboard-container">
                <!-- Chatbot Button -->
                <div id="chatbot-button" style="position: fixed; bottom: 30px; right: 30px; z-index: 1000;">
                  <button id="chatbot-toggle" style="width: 60px; height: 60px; border-radius: 50%; background: #4CAF50; color: white; border: none; font-size: 24px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">
                    💬
                  </button>
                </div>
                
                <!-- Chatbot Container -->
                <div id="chatbot-container" style="position: fixed; bottom: 100px; right: 30px; width: 350px; max-height: 400px; background: white; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); z-index: 1000; display: none; flex-direction: column; overflow: hidden;">
                  <div id="chatbot-header" style="background: #4CAF50; color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                      <span>🌱</span>
                      <span style="font-weight: 600;">EcoBot</span>
                    </div>
                    <button id="chatbot-close" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer;">×</button>
                  </div>
                  <div id="chatbot-messages" style="flex: 1; padding: 15px; overflow-y: auto; max-height: 280px; background: #f9f9f9;">
                    <div style="background: #e8f5e9; padding: 10px; border-radius: 12px; margin-bottom: 10px; max-width: 80%;">
                      <div style="font-weight: 600; margin-bottom: 5px;">EcoBot 🌱</div>
                      <div>Hi! I'm your sustainability assistant. Ask me anything about eco-friendly products or environmental impact!</div>
                    </div>
                  </div>
                  <div id="chatbot-input-container" style="display: flex; padding: 10px; border-top: 1px solid #eee; background: white;">
                    <input type="text" id="chatbot-input" placeholder="Ask about sustainability..." style="flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 20px; outline: none;">
                    <button id="chatbot-send" style="background: #4CAF50; color: white; border: none; border-radius: 50%; width: 40px; height: 40px; margin-left: 10px; cursor: pointer;">➤</button>
                  </div>
                </div>
                
                <!-- Mock Dashboard Visualizations -->
                <div class="dashboard-metrics">
                  <div class="metric-card">
                    <div class="metric-icon">🌍</div>
                    <div class="metric-value">${context === 'cart' ? '12.5' : '48.3'} kg</div>
                    <div class="metric-label">CO₂ Saved</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-icon">♻️</div>
                    <div class="metric-value">${context === 'cart' ? '350' : '1,250'} g</div>
                    <div class="metric-label">Plastic Avoided</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-icon">💧</div>
                    <div class="metric-value">${context === 'cart' ? '1,200' : '4,500'} L</div>
                    <div class="metric-label">Water Saved</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-icon">🌳</div>
                    <div class="metric-value">${context === 'cart' ? '1.2' : '4.8'}</div>
                    <div class="metric-label">Trees Saved</div>
                  </div>
                </div>
                
                <div class="dashboard-grid">
                  <div class="chart-container">
                    <h3>Category Breakdown</h3>
                    <div id="category-chart-container" style="position: relative; height: 300px;">
                      <canvas id="categoryChart"></canvas>
                    </div>
                  </div>
                  <div class="chart-container">
                    <h3>Monthly Trend</h3>
                    <div id="trend-chart-container" style="position: relative; height: 300px;">
                      <canvas id="trendChart"></canvas>
                    </div>
                  </div>
                </div>
                
                <div class="insights-container">
                  <h3>Personalized Insights</h3>
                  <div class="insights-content">
                    <p>${context === 'cart' ? 
                      'Your cart has a sustainability score of 78/100. You\'re making good choices by selecting eco-friendly products!' : 
                      'Your order history shows an average sustainability score of 82/100. Great job on consistently choosing sustainable options!'}</p>
                    <div class="recommendations">
                      <h4>Recommendations:</h4>
                      <ul>
                        ${context === 'cart' ? 
                          '<li>Choose products with minimal packaging to reduce waste</li><li>Opt for reusable items instead of single-use products</li><li>Look for items with eco-certifications</li>' : 
                          '<li>Consolidate orders to reduce shipping emissions</li><li>Choose carbon-neutral shipping options when available</li><li>Support brands with strong sustainability practices</li>'}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <style>
                .dashboard-container { padding: 20px; max-width: 1200px; margin: 0 auto; }
                
                .dashboard-metrics {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
                }
                
                .metric-card {
                  background: #f8f9fa;
                  border-radius: 16px;
                  padding: 20px;
                  text-align: center;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                  transition: all 0.3s ease;
                  border: 1px solid #e0e0e0;
                }
                
                .metric-card:hover {
                  transform: translateY(-5px);
                  box-shadow: 0 6px 16px rgba(0,0,0,0.1);
                }
                
                .metric-icon {
                  font-size: 36px;
                  margin-bottom: 15px;
                }
                
                .metric-value {
                  font-size: 28px;
                  font-weight: 700;
                  color: #2e7d32;
                  margin-bottom: 8px;
                }
                
                .metric-label {
                  font-size: 16px;
                  color: #666;
                  font-weight: 500;
                }
                
                .dashboard-grid { 
                  display: grid; 
                  grid-template-columns: 1fr 1fr; 
                  gap: 25px; 
                  margin-bottom: 30px; 
                }
                
                .chart-container { 
                  background: white; 
                  border-radius: 16px; 
                  padding: 20px; 
                  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                  border: 1px solid #e0e0e0;
                }
                
                .chart-container h3 {
                  margin-top: 0;
                  color: #2e7d32;
                  font-size: 20px;
                  font-weight: 600;
                }
                
                .insights-container { 
                  background: #f1f8e9; 
                  border-radius: 16px; 
                  padding: 25px; 
                  margin-bottom: 20px;
                  border: 1px solid #c8e6c9;
                }
                
                .insights-content p {
                  font-size: 18px;
                  line-height: 1.6;
                  margin-bottom: 20px;
                  color: #333;
                }
                
                .recommendations h4 {
                  margin-top: 0;
                  color: #2e7d32;
                  font-size: 18px;
                }
                
                .recommendations ul {
                  padding-left: 20px;
                }
                
                .recommendations li {
                  margin-bottom: 12px;
                  line-height: 1.5;
                  font-size: 16px;
                }
                
                @media (max-width: 768px) {
                  .dashboard-grid {
                    grid-template-columns: 1fr;
                  }
                  
                  .dashboard-metrics {
                    grid-template-columns: repeat(2, 1fr);
                  }
                }
              </style>
            `;
  
            // Try to create charts directly without external library
            createFallbackCharts(context, overallScore);
            
            // Add chatbot functionality
            addChatbotFunctionality();
            
            // Add overall score badge
            addOverallScoreBadge(overallScore);
  
          } catch (error) {
            console.error('Error initializing dashboard:', error);
            showError('Error initializing dashboard. Please try again.');
          }
        };
  
        // Function to add overall score badge
        const addOverallScoreBadge = (score) => {
          const scoreBadge = document.getElementById('overall-score-badge');
          if (scoreBadge) {
            // Determine color based on score
            let scoreColor, scoreBg;
            if (score >= 80) {
              scoreColor = '#2e7d32';
              scoreBg = 'linear-gradient(135deg, #4CAF50, #81C784)';
            } else if (score >= 60) {
              scoreColor = '#5D4037';
              scoreBg = 'linear-gradient(135deg, #FFC107, #FFB300)';
            } else {
              scoreColor = '#c62828';
              scoreBg = 'linear-gradient(135deg, #F44336, #EF5350)';
            }
            
            scoreBadge.innerHTML = `
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div style="width: 80px; height: 80px; border-radius: 50%; background: ${scoreBg}; display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; font-weight: bold; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 3px solid white;">
                  <span style="font-size: 28px; line-height: 1;">${Math.round(score)}</span>
                  <span style="font-size: 12px; opacity: 0.9;">/100</span>
                </div>
                <span style="margin-top: 8px; font-size: 14px; font-weight: 600; color: ${scoreColor};">Sustainability Score</span>
              </div>
            `;
          }
        };
  
        // Function to add chatbot functionality
        const addChatbotFunctionality = () => {
          const chatbotToggle = document.getElementById('chatbot-toggle');
          const chatbotContainer = document.getElementById('chatbot-container');
          const chatbotClose = document.getElementById('chatbot-close');
          const chatbotSend = document.getElementById('chatbot-send');
          const chatbotInput = document.getElementById('chatbot-input');
          const chatbotMessages = document.getElementById('chatbot-messages');
          
          if (chatbotToggle && chatbotContainer && chatbotClose && chatbotSend && chatbotInput && chatbotMessages) {
            // Toggle chatbot visibility
            chatbotToggle.addEventListener('click', () => {
              chatbotContainer.style.display = chatbotContainer.style.display === 'flex' ? 'none' : 'flex';
            });
            
            // Close chatbot
            chatbotClose.addEventListener('click', () => {
              chatbotContainer.style.display = 'none';
            });
            
            // Send message function
            const sendMessage = () => {
              const message = chatbotInput.value.trim();
              if (message) {
                // Add user message
                const userMessage = document.createElement('div');
                userMessage.style.cssText = 'background: #e3f2fd; padding: 10px; border-radius: 12px; margin-bottom: 10px; max-width: 80%; margin-left: auto; text-align: right;';
                userMessage.innerHTML = `<div style="font-weight: 600; margin-bottom: 5px;">You</div><div>${message}</div>`;
                chatbotMessages.appendChild(userMessage);
                
                // Clear input
                chatbotInput.value = '';
                
                // Scroll to bottom
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // Simulate bot response after a delay
                setTimeout(() => {
                  const botMessage = document.createElement('div');
                  botMessage.style.cssText = 'background: #e8f5e9; padding: 10px; border-radius: 12px; margin-bottom: 10px; max-width: 80%;';
                  botMessage.innerHTML = `
                    <div style="font-weight: 600; margin-bottom: 5px;">EcoBot 🌱</div>
                    <div>Thanks for your question about "${message}". As an AI sustainability assistant, I recommend looking for products with eco-certifications, minimal packaging, and sustainable materials. Would you like specific suggestions for any product category?</div>
                  `;
                  chatbotMessages.appendChild(botMessage);
                  
                  // Scroll to bottom
                  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                }, 1000);
              }
            };
            
            // Send message on button click
            chatbotSend.addEventListener('click', sendMessage);
            
            // Send message on Enter key
            chatbotInput.addEventListener('keypress', (e) => {
              if (e.key === 'Enter') {
                sendMessage();
              }
            });
          }
        };
  
        // Function to create fallback charts using pure CSS/HTML
        const createFallbackCharts = (context, overallScore) => {
          try {
            // Category Breakdown Chart (Fallback)
            const categoryContainer = document.getElementById('category-chart-container');
            if (categoryContainer) {
              // Clear container
              categoryContainer.innerHTML = '';
              
              // Create fallback visualization
              const chartWrapper = document.createElement('div');
              chartWrapper.style.cssText = `
                display: flex;
                flex-direction: column;
                height: 100%;
                justify-content: center;
              `;
              
              // Chart title
              const title = document.createElement('div');
              title.textContent = 'Category Breakdown';
              title.style.cssText = `
                text-align: center;
                font-weight: bold;
                margin-bottom: 15px;
                color: #2e7d32;
              `;
              
              // Chart bars container
              const barsContainer = document.createElement('div');
              barsContainer.style.cssText = `
                display: flex;
                flex-direction: column;
                gap: 12px;
              `;
              
              // Categories data
              const categories = context === 'cart' ? 
                [['Electronics', 78], ['Clothing', 65], ['Home', 82], ['Beauty', 58]] :
                [['Electronics', 75], ['Clothing', 62], ['Home', 80], ['Beauty', 55], ['Food', 70]];
              
              // Create bars for each category
              categories.forEach(([category, score]) => {
                const barWrapper = document.createElement('div');
                barWrapper.style.cssText = `
                  display: flex;
                  align-items: center;
                  gap: 12px;
                `;
                
                // Category label
                const label = document.createElement('div');
                label.textContent = category;
                label.style.cssText = `
                  width: 110px;
                  font-size: 14px;
                  font-weight: 500;
                  text-align: right;
                  color: #333;
                `;
                
                // Bar container
                const barContainer = document.createElement('div');
                barContainer.style.cssText = `
                  flex: 1;
                  height: 24px;
                  background: #e0e0e0;
                  border-radius: 12px;
                  overflow: hidden;
                  position: relative;
                `;
                
                // Bar fill
                const barFill = document.createElement('div');
                barFill.style.cssText = `
                  height: 100%;
                  width: ${score}%;
                  background: linear-gradient(90deg, #4CAF50, #8BC34A);
                  border-radius: 12px;
                  transition: width 1s ease;
                `;
                
                // Score label inside bar
                const scoreLabel = document.createElement('div');
                scoreLabel.textContent = `${score}%`;
                scoreLabel.style.cssText = `
                  position: absolute;
                  right: 10px;
                  top: 50%;
                  transform: translateY(-50%);
                  font-size: 12px;
                  font-weight: bold;
                  color: white;
                  text-shadow: 0 0 2px rgba(0,0,0,0.5);
                `;
                
                barContainer.appendChild(barFill);
                barContainer.appendChild(scoreLabel);
                barWrapper.appendChild(label);
                barWrapper.appendChild(barContainer);
                barsContainer.appendChild(barWrapper);
              });
              
              chartWrapper.appendChild(title);
              chartWrapper.appendChild(barsContainer);
              categoryContainer.appendChild(chartWrapper);
            }
            
            // Monthly Trend Chart (Fallback)
            const trendContainer = document.getElementById('trend-chart-container');
            if (trendContainer) {
              // Clear container
              trendContainer.innerHTML = '';
              
              // Create fallback visualization
              const chartWrapper = document.createElement('div');
              chartWrapper.style.cssText = `
                display: flex;
                flex-direction: column;
                height: 100%;
                justify-content: center;
              `;
              
              // Chart title
              const title = document.createElement('div');
              title.textContent = 'Monthly Trend';
              title.style.cssText = `
                text-align: center;
                font-weight: bold;
                margin-bottom: 15px;
                color: #2e7d32;
              `;
              
              // Trend data
              const trendData = context === 'cart' ? 
                [62, 65, 68, 72, 74, 72, 75, 76, 78, 80, 82, 85] :
                [60, 62, 65, 68, 72, 70, 74, 76, 78, 80, 82, 85];
              
              // Chart container
              const chartArea = document.createElement('div');
              chartArea.style.cssText = `
                position: relative;
                height: 220px;
                border-left: 2px solid #999;
                border-bottom: 2px solid #999;
                margin: 0 20px;
              `;
              
              // Create grid lines
              for (let i = 0; i <= 4; i++) {
                const gridLine = document.createElement('div');
                gridLine.style.cssText = `
                  position: absolute;
                  left: 0;
                  right: 0;
                  height: 1px;
                  background: #e0e0e0;
                  top: ${i * 25}%;
                `;
                chartArea.appendChild(gridLine);
                
                // Grid labels
                const gridLabel = document.createElement('div');
                gridLabel.textContent = Math.round(50 + (30 * (4 - i) / 4));
                gridLabel.style.cssText = `
                  position: absolute;
                  right: calc(100% + 10px);
                  top: ${i * 25}%;
                  transform: translateY(-50%);
                  font-size: 12px;
                  color: #666;
                  font-weight: 500;
                `;
                chartArea.appendChild(gridLabel);
              }
              
              // Create points and lines
              const maxVal = 100;
              const minVal = 50;
              const range = maxVal - minVal;
              
              // Create line path
              const linePath = document.createElement('div');
              linePath.style.cssText = `
                position: absolute;
                width: 100%;
                height: 100%;
              `;
              
              // Create points
              const pointsContainer = document.createElement('div');
              pointsContainer.style.cssText = `position: absolute; width: 100%; height: 100%;`;
              
              trendData.forEach((value, index) => {
                const x = (index / (trendData.length - 1)) * 100;
                const y = 100 - ((value - minVal) / range) * 100;
                
                // Point
                const point = document.createElement('div');
                point.style.cssText = `
                  position: absolute;
                  width: 12px;
                  height: 12px;
                  background: #4CAF50;
                  border-radius: 50%;
                  left: ${x}%;
                  top: ${y}%;
                  transform: translate(-50%, -50%);
                  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                  z-index: 2;
                `;
                
                pointsContainer.appendChild(point);
                
                // Connect points with lines
                if (index > 0) {
                  const prevX = ((index - 1) / (trendData.length - 1)) * 100;
                  const prevY = 100 - ((trendData[index - 1] - minVal) / range) * 100;
                  
                  const connectingLine = document.createElement('div');
                  connectingLine.style.cssText = `
                    position: absolute;
                    height: 3px;
                    background: #4CAF50;
                    left: ${prevX}%;
                    top: ${prevY}%;
                    width: ${Math.sqrt(Math.pow(x - prevX, 2) + Math.pow(y - prevY, 2))}%;
                    transform: rotate(${Math.atan2(y - prevY, x - prevX)}rad) translateY(-50%);
                    transform-origin: left center;
                    z-index: 1;
                  `;
                  
                  linePath.appendChild(connectingLine);
                }
              });
              
              chartArea.appendChild(linePath);
              chartArea.appendChild(pointsContainer);
              
              // Month labels
              const monthsContainer = document.createElement('div');
              monthsContainer.style.cssText = `
                display: flex;
                justify-content: space-between;
                margin: 15px 20px 0;
              `;
              
              const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
              months.forEach((month, index) => {
                const monthLabel = document.createElement('div');
                monthLabel.textContent = month;
                monthLabel.style.cssText = `
                  font-size: 12px;
                  color: #666;
                  width: ${100 / months.length}%;
                  text-align: center;
                  font-weight: 500;
                `;
                monthsContainer.appendChild(monthLabel);
              });
              
              chartWrapper.appendChild(title);
              chartWrapper.appendChild(chartArea);
              chartWrapper.appendChild(monthsContainer);
              trendContainer.appendChild(chartWrapper);
            }
          } catch (error) {
            console.error('Error creating fallback charts:', error);
            showChartFallbacks(context, overallScore);
          }
        };
  
        // Function to show fallback content when charts aren't available
        const showChartFallbacks = (context, overallScore) => {
          const categoryContainer = document.getElementById('category-chart-container');
          const trendContainer = document.getElementById('trend-chart-container');
          
          if (categoryContainer) {
            categoryContainer.innerHTML = `
              <div class="chart-fallback">
                <div class="chart-fallback-icon">📊</div>
                <h3>Category Breakdown</h3>
                <div class="fallback-content">
                  <p><strong>Overall Sustainability Score: ${overallScore}/100</strong></p>
                  <p>Categories:</p>
                  <ul style="text-align: left;">
                    ${context === 'cart' ? 
                      '<li>Electronics: 78%</li><li>Clothing: 65%</li><li>Home: 82%</li><li>Beauty: 58%</li>' : 
                      '<li>Electronics: 75%</li><li>Clothing: 62%</li><li>Home: 80%</li><li>Beauty: 55%</li><li>Food: 70%</li>'}
                  </ul>
                </div>
              </div>
            `;
          }
          
          if (trendContainer) {
            trendContainer.innerHTML = `
              <div class="chart-fallback">
                <div class="chart-fallback-icon">📈</div>
                <h3>Monthly Trend</h3>
                <div class="fallback-content">
                  <p><strong>Current Score: ${overallScore}/100</strong></p>
                  <p>Trend: Improving over time</p>
                  <div style="margin-top: 15px;">
                    <p>Monthly Scores:</p>
                    <ul style="text-align: left;">
                      ${context === 'cart' ? 
                        '<li>Jan: 62%</li><li>Feb: 65%</li><li>Mar: 68%</li><li>Apr: 72%</li><li>May: 74%</li>' : 
                        '<li>Jan: 60%</li><li>Feb: 62%</li><li>Mar: 65%</li><li>Apr: 68%</li><li>May: 72%</li>'}
                      <li>...</li>
                    </ul>
                  </div>
                </div>
              </div>
            `;
          }
        };
  
        // Initialize the dashboard
        setTimeout(initDashboard, 500);
  
      } catch (error) {
        console.error('Error showing sustainability dashboard:', error);
        alert('Failed to load the sustainability dashboard. Please try again later.');
      }
    }
  })();
  
  
  