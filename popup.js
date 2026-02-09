import React from "react";
import ReactDOM from "react-dom";
import App from "./pages/_app";
import DashboardPage from "./pages/dashboard";

// Check if we're on the dashboard page
if (window.location.pathname.includes('dashboard.html')) {
  // Render the dashboard page
  ReactDOM.render(
    <React.StrictMode>
      <DashboardPage />
    </React.StrictMode>,
    document.getElementById("root")
  );
} else {
  // Original popup functionality
  document.addEventListener("DOMContentLoaded", async () => {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      // Check if we're on a cart or orders page
      const url = tab.url.toLowerCase();
      const isCartPage = url.includes('/cart') || url.includes('cart/') || url.includes('viewcart');
      const isOrdersPage = url.includes('/orders') || url.includes('orders/') || url.includes('your-orders');

      if (isCartPage || isOrdersPage) {
        // For cart/orders pages, show mock dashboard
        document.getElementById("pageTitle").textContent = isCartPage ? "🛒 Cart Sustainability" : "📦 Order History";
        document.getElementById("productTitle").textContent = "Sustainability Dashboard";
        document.getElementById("description").textContent = isCartPage ? 
          "View your cart's environmental impact and discover ways to shop more sustainably." :
          "See the environmental impact of your past orders and track your sustainability progress.";
        
        // Add a button to view the dashboard
        const analyzeBtn = document.getElementById("analyzeBtn");
        if (analyzeBtn) {
          analyzeBtn.textContent = "View Sustainability Dashboard";
          analyzeBtn.onclick = async () => {
            try {
              await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                function: () => {
                  // This will trigger the dashboard in the content script
                  if (typeof showSustainabilityDashboard !== 'undefined') {
                    // Use a default score for mock data
                    const context = window.location.href.toLowerCase().includes('cart') ? 'cart' : 'orders';
                    showSustainabilityDashboard(context === 'cart' ? 78 : 82, context);
                  }
                }
              });
            } catch (error) {
              console.error("Error opening dashboard:", error);
            }
          };
          
          // Add a button to view the modern dashboard
          const modernDashboardBtn = document.createElement("button");
          modernDashboardBtn.className = "btn";
          modernDashboardBtn.textContent = "View Modern Dashboard";
          modernDashboardBtn.style.marginTop = "8px";
          modernDashboardBtn.style.display = "block";
          modernDashboardBtn.style.width = "100%";
          modernDashboardBtn.onclick = async () => {
            try {
              // Open the modern dashboard in a new tab
              chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
            } catch (error) {
              console.error("Error opening modern dashboard:", error);
            }
          };
          
          // Insert the button after the analyze button
          analyzeBtn.parentNode.insertBefore(modernDashboardBtn, analyzeBtn.nextSibling);
        }
      } else {
        // Original product page logic
        const result = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          function: () => {
            const title = document.title;
            const description =
              document.querySelector('meta[name="description"]')?.content ||
              "No description available";
            const isAmazonProduct =
              window.location.href.includes("amazon") &&
              window.location.href.includes("/dp/");
            const productTitle =
              document.getElementById("productTitle")?.textContent?.trim() || title;
            const price =
              document.querySelector(".a-price-whole")?.textContent ||
              "Price not found";

            return {
              title: productTitle,
              description,
              isAmazonProduct,
              price,
            };
          },
        });

        const data = result[0].result;

        document.getElementById("pageTitle").textContent = data.isAmazonProduct
          ? "Amazon Product Details"
          : "Current Page Info";
        document.getElementById("productTitle").textContent = data.title;
        document.getElementById("description").textContent = data.description;

        if (data.isAmazonProduct) {
          document.getElementById("priceSection").style.display = "block";
          document.getElementById("price").textContent = `$${data.price}`;
        }
        
        // Add a button to view the modern dashboard for product pages too
        const analyzeBtn = document.getElementById("analyzeBtn");
        if (analyzeBtn) {
          // Add a button to view the modern dashboard
          const modernDashboardBtn = document.createElement("button");
          modernDashboardBtn.className = "btn";
          modernDashboardBtn.textContent = "View Modern Dashboard";
          modernDashboardBtn.style.marginTop = "8px";
          modernDashboardBtn.style.display = "block";
          modernDashboardBtn.style.width = "100%";
          modernDashboardBtn.onclick = async () => {
            try {
              // Open the modern dashboard in a new tab
              chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
            } catch (error) {
              console.error("Error opening modern dashboard:", error);
            }
          };
          
          // Insert the button after the analyze button
          analyzeBtn.parentNode.insertBefore(modernDashboardBtn, analyzeBtn.nextSibling);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      document.getElementById("productTitle").textContent =
        "Error getting page info";
      document.getElementById("description").textContent = "Please try again";
    }
  });

  ReactDOM.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
    document.getElementById("root")
  );
}