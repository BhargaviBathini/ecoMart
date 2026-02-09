# Firebase Setup Guide for EcoMart

This guide will help you set up Firebase for the EcoMart project. The application uses **Firebase Firestore** and **Firebase Storage**.

## 📋 Prerequisites

- A Google account
- Node.js installed (already done ✅)

## 🔥 Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter your project name (e.g., "EcoMart")
4. (Optional) Enable Google Analytics if you want tracking
5. Click **"Create project"**
6. Wait for the project to be created

## 🔧 Step 2: Enable Required Services

### A. Enable Firestore Database

1. In your Firebase project, go to **"Build" → "Firestore Database"** (left sidebar)
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development) or **"Start in production mode"** (for production)
4. Select a **location** for your database (choose closest to your users)
5. Click **"Enable"**

### B. Enable Firebase Storage

1. Go to **"Build" → "Storage"** (left sidebar)
2. Click **"Get started"**
3. Review the security rules (default is fine for testing)
4. Choose a **location** (should match your Firestore location)
5. Click **"Done"**

## 🔑 Step 3: Get Your Firebase Configuration

1. In Firebase Console, click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** (`</>`) to add a web app
5. Register your app:
   - App nickname: "EcoMart Marketplace" (or any name)
   - Firebase Hosting: Skip for now (optional)
6. Click **"Register app"**
7. **Copy the Firebase configuration object** - it will look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456789"
};
```

## 📝 Step 4: Set Up Environment Variables

1. In the `ecomart_marketplace_website` folder, create a file named `.env.local`
2. Add the following environment variables using your Firebase config values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

3. Save the file

## 🔒 Step 5: Configure Firestore Security Rules (Important!)

1. Go to **"Build" → "Firestore Database" → "Rules"** tab
2. Update the rules to allow read/write access (for development):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all eco-products
    match /eco-products/{document=**} {
      allow read: if true;
      allow write: if true; // For production, add proper authentication rules
    }
  }
}
```

**⚠️ Note:** For production, you should add proper authentication rules. The above rules are for development only!

## 📦 Step 6: Configure Storage Rules

1. Go to **"Build" → "Storage" → "Rules"** tab
2. Update the rules (for development):

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true; // For production, add proper authentication rules
    }
  }
}
```

**⚠️ Note:** Again, these are development rules. For production, implement proper authentication.

## 🧪 Step 7: Test Your Setup

1. Make sure your `.env.local` file is in the `ecomart_marketplace_website` folder
2. Restart your development server:
   ```bash
   cd ecomart_marketplace_website
   npm run dev
   ```
3. Visit `http://localhost:3000`
4. Try registering a product to test if Firebase connection works

## 📊 Firestore Collections Used

The application uses the following Firestore collection:

- **`eco-products`**: Stores product submissions with the following structure:
  - `company-head`: Company information (name, owner-email, owner-name, phone-no)
  - `certification`: Product certifications
  - `product`: Product details (name, category, description, brand, price, product_link, image_url)
  - `tags`: Product tags
  - `status`: Product status (e.g., "disapproved", "approved")
  - `createdAt`: Timestamp

## 🔐 Production Security Recommendations

For production, update your Firestore rules to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /eco-products/{document=**} {
      allow read: if request.auth != null || resource.data.status == "approved";
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

And Storage rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🆘 Troubleshooting

- **"Firebase: Error (auth/configuration-not-found)"**: Check that all environment variables are set correctly in `.env.local`
- **"Permission denied"**: Check your Firestore and Storage security rules
- **Database not found**: Make sure Firestore is enabled and initialized
- **Storage errors**: Ensure Storage is enabled in your Firebase project

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Setup Guide](https://firebase.google.com/docs/firestore/quickstart)
- [Storage Setup Guide](https://firebase.google.com/docs/storage/web/start)

---

**Next Steps:** After setting up Firebase, you may also want to configure the Gemini API key for AI functionality (check `config.js` files).


