# Sanskrit AI Translator & Learning Hub 🕉️

A modern, full-stack web application designed to bridge the gap between ancient Sanskrit and modern languages using Google's Gemini AI.

## ✨ Features

- **AI-Powered Translation**: Translate from any major language (English, Hindi, etc.) into Sanskrit with high accuracy.
- **Transliteration & Pronunciation**: Get IAST transliteration and simplified phonetic guides for every translation.
- **AI Voice Synthesis**: Listen to correct Sanskrit pronunciations using Gemini's text-to-speech capabilities.
- **Daily Word Challenge**: Learn a new Sanskrit word every day and test your knowledge to earn points.
- **Persistent History**: Securely save your translation history to the cloud using Firebase.
- **Gamified Learning**: Track your progress with a points system and a personalized user profile.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Backend/Database**: Firebase (Firestore, Authentication)
- **AI Engine**: Google Gemini 3.0 (Flash & Pro models)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd sanskrit-translator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🔒 Security & Rules

The application uses Firebase Security Rules to ensure:
- Users can only access their own translation history.
- Only authorized administrators can manage global daily challenges.
- Data integrity is maintained through strict schema validation.

## 🚀 Deployment (Vercel)

To launch this app on the web using Vercel:

1. **Push to GitHub**: Upload your files to a new GitHub repository.
2. **Connect to Vercel**: Log in to [Vercel](https://vercel.com) and import your repository.
3. **Environment Variables**: In the Vercel dashboard, add `VITE_GEMINI_API_KEY` with your Gemini API Key.
4. **Deploy**: Click deploy!
5. **Firebase Auth**: Add your new Vercel URL to the "Authorized Domains" in your Firebase Console (Authentication -> Settings).

## 📜 License

This project is licensed under the Apache-2.0 License.

---
Developed with ❤️ for Sanskrit enthusiasts.
