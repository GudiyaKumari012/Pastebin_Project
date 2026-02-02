# 📋 Pastebin-Lite

A simple, elegant pastebin application for sharing text snippets with optional expiry and view limits.

## ✨ Features

- 🔒 **Secure Sharing** - Generate unique URLs for text snippets
- ⏰ **Auto Expiry** - Set time-to-live (TTL) in seconds
- 👁️ **View Limits** - Control maximum number of views
- 💾 **Dual Storage** - Vercel KV for production, in-memory for local dev
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 📱 **Responsive** - Works perfectly on mobile and desktop

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Extract or clone the project**
   ```bash
   cd pastebin-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

That's it! The app will use in-memory storage for local development.

## 📦 Project Structure

```
pastebin-project/
├── public/
│   └── index.html          # Frontend UI
├── db.js                   # Database module (KV + local fallback)
├── index.js                # Express server
├── package.json            # Dependencies
├── vercel.json             # Vercel deployment config
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## 🌐 Deploy to Vercel (Production)

### Method 1: Using Vercel Dashboard (Easiest)

1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up/Login** with GitHub, GitLab, or Bitbucket
3. **Click "New Project"**
4. **Import your project:**
   - If on GitHub: Select your repository
   - If local: Use Vercel CLI (see Method 2)
5. **Vercel auto-detects settings** (no configuration needed!)
6. **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment

### Method 2: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   cd pastebin-project
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? → Yes
   - Which scope? → Select your account
   - Link to existing project? → No
   - Project name? → pastebin-lite (or your choice)
   - Directory? → ./ (press Enter)
   - Override settings? → No

5. **Your app is live!** You'll get a URL like:
   ```
   https://pastebin-lite.vercel.app
   ```

### Setting Up Vercel KV Storage (Required for Production)

For persistent storage in production, you need to set up Vercel KV:

1. **Go to your project** in Vercel Dashboard
2. **Navigate to Storage tab**
3. **Click "Create Database"**
4. **Select "KV" (Redis-compatible)**
5. **Choose a name** (e.g., "pastebin-kv")
6. **Click "Create"**
7. **Connect to your project** (Vercel will do this automatically)
8. **Redeploy** your project:
   ```bash
   vercel --prod
   ```

Done! Your pastes will now persist in Vercel KV storage.

## 🔧 Configuration

### Environment Variables (Optional)

If you want to customize the port or add other configs:

Create a `.env` file:
```env
PORT=3000
```

For Vercel KV, the environment variables are automatically set when you connect the database.

## 🎯 Usage

1. **Create a Paste:**
   - Enter your text
   - Optionally set TTL (seconds) or max views
   - Click "Create Paste"
   - Share the generated URL

2. **View a Paste:**
   - Open the shared URL
   - Content is displayed with formatting
   - Paste expires based on your settings

3. **Expiry Rules:**
   - **TTL**: Paste expires after X seconds from creation
   - **Max Views**: Paste expires after X views
   - **Both**: Whichever limit is reached first

## 📊 API Endpoints

### POST `/api/pastes`
Create a new paste

**Request Body:**
```json
{
  "content": "Your text here",
  "ttl_seconds": 3600,     // Optional: Time to live in seconds
  "max_views": 10          // Optional: Maximum number of views
}
```

**Response:**
```json
{
  "id": "abc123XY",
  "url": "https://your-domain.com/abc123XY"
}
```

### GET `/:id`
View a paste by ID

Returns HTML page with the paste content or expiry message.

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **Database**: Vercel KV (Redis) / In-memory fallback
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Deployment**: Vercel
- **ID Generation**: nanoid

## 🐛 Troubleshooting

### "Cannot GET /" error
- Make sure `index.html` is in the `public/` folder
- Restart the server after moving files

### "Vercel KV not available"
- This is normal for local development
- In production, make sure KV database is connected in Vercel dashboard

### Port already in use
- Change the port in `.env` or kill the process:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:3000 | xargs kill
  ```

## 📝 License

MIT License - Feel free to use this project however you like!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 💡 Future Enhancements

- [ ] Syntax highlighting for code
- [ ] Password protection
- [ ] Custom URLs
- [ ] Dark mode toggle
- [ ] File uploads
- [ ] API authentication

---

Made with ❤️ for sharing text snippets securely!
