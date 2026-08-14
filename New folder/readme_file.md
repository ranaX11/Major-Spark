# Major Spark - AI-Powered Major Selection App

A modern web application that helps Computer Science students discover their ideal major (IT, CS, or IS) through adaptive assessments and AI-powered chatbot guidance.

## 🎯 Features

- **Smart Adaptive Assessment**: Dynamic questionnaire that adapts based on student responses
- **AI Academic Advisor**: Chatbot powered by GPT-4 for real-time guidance
- **Personalized Recommendations**: Data-driven major recommendations with detailed explanations
- **Saudi Arabia Focus**: Career opportunities and training programs specific to KSA
- **Modern UI**: Clean, responsive interface with electric blue color scheme

## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- OpenAI API key

## 🚀 Installation

### 1. Clone or Setup Directory Structure

Create the project directory at `C:\Users\maher\Desktop\MajorSpark_app` (or your preferred location):

```bash
mkdir MajorSpark_app
cd MajorSpark_app
```

### 2. Backend Setup

#### Create Backend Directory Structure

```bash
mkdir backend
cd backend
mkdir routes services
```

#### Create Files

Create the following Python files in the `backend` directory:
- `app.py`
- `config.py`
- `database.py`
- `models.py`
- `requirements.txt`

Create in `backend/routes/`:
- `__init__.py` (empty file)
- `auth.py`
- `assessment.py`
- `chatbot.py`

Create in `backend/services/`:
- `__init__.py` (empty file)
- `llm_handler.py`
- `recommendation_engine.py`

#### Install Python Dependencies

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### Configure Environment Variables

Create `.env` file in the `backend` directory:

```env
SECRET_KEY=your-secret-key-here-change-in-production
OPENAI_API_KEY=your-openai-api-key-here
DATABASE_URL=sqlite:///majorspark.db
```

**Important**: Replace `your-openai-api-key-here` with your actual OpenAI API key.

### 3. Frontend Setup

#### Create Frontend Directory

```bash
cd ..  # Back to MajorSpark_app root
npx create-react-app frontend
cd frontend
```

#### Install Dependencies

```bash
npm install react-router-dom axios
```

#### Create Directory Structure

```bash
mkdir src/pages src/api
```

#### Create Files

Replace/create the following files in the `frontend/src` directory:
- `index.js`
- `index.css`
- `App.js`
- `api/api.js`

Create in `src/pages/`:
- `LandingPage.js` and `LandingPage.css`
- `Registration.js`
- `Login.js` 
- `Auth.css`
- `Dashboard.js` and `Dashboard.css`
- `Assessment.js` and `Assessment.css`
- `ChatbotPage.js` and `ChatbotPage.css`

Update `public/index.html` with the provided content.

## 🏃‍♂️ Running the Application

### Start Backend Server

```bash
cd backend
# Activate virtual environment if not already activated
python app.py
```

Backend will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm start
```

Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
MajorSpark_app/
├── backend/
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── assessment.py
│   │   └── chatbot.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── llm_handler.py
│   │   └── recommendation_engine.py
│   ├── app.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── pages/
│   │   │   ├── LandingPage.js
│   │   │   ├── LandingPage.css
│   │   │   ├── Registration.js
│   │   │   ├── Login.js
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.js
│   │   │   ├── Dashboard.css
│   │   │   ├── Assessment.js
│   │   │   ├── Assessment.css
│   │   │   ├── ChatbotPage.js
│   │   │   └── ChatbotPage.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Assessment
- `GET /api/assessment/start` - Start new assessment
- `POST /api/assessment/next-questions` - Get dynamic follow-up questions
- `POST /api/assessment/submit` - Submit assessment for analysis
- `GET /api/assessment/history` - Get user's assessment history
- `POST /api/assessment/select-major` - Save major selection

### Chatbot
- `POST /api/chatbot/message` - Send message to chatbot

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#007AFF` - Main actions and accents
- **Secondary Blue**: `#5AC8FA` - Supporting elements
- **Dark Text**: `#1C1C1E` - Primary text
- **Light Background**: `#FFFFFF` - Cards and content
- **Subtle Background**: `#F2F2F7` - Page backgrounds

### Typography
- **Font Family**: System default (SF Pro, Roboto, etc.)
- **H1**: 36px, Bold (700)
- **H2**: 28px, Semibold (600)
- **Body**: 16px, Regular (400)

## 🧪 Testing

1. **Register a new account** at `/register`
2. **Login** and access the dashboard
3. **Take the assessment** - Answer 5-30 adaptive questions
4. **View results** - See percentage matches and recommendation
5. **Chat with advisor** - Ask questions about majors and careers

## 🔧 Configuration

### Database
The app uses SQLite by default for development. To use PostgreSQL in production:

1. Update `DATABASE_URL` in `.env`:
```env
DATABASE_URL=postgresql://username:password@localhost/majorspark
```

2. Install PostgreSQL driver:
```bash
pip install psycopg2-binary
```

### OpenAI API
The app requires a valid OpenAI API key. Get one from:
https://platform.openai.com/api-keys

## 📝 User Flow

1. **Landing Page** → Register/Login
2. **Dashboard** → Choose Assessment or Chatbot
3. **Assessment Path**:
   - Answer initial questions
   - System generates follow-up questions
   - Receive recommendation with percentages
   - Confirm major selection
4. **Chatbot Path**:
   - Ask about majors, courses, careers
   - Get information about Saudi Arabia opportunities
   - Learn about real-world applications

## 🐛 Troubleshooting

### Backend Issues

**Database not creating:**
```bash
cd backend
python
>>> from app import create_app
>>> from database import db
>>> app = create_app()
>>> with app.app_context():
...     db.create_all()
```

**Import errors:**
- Ensure virtual environment is activated
- Reinstall requirements: `pip install -r requirements.txt`

### Frontend Issues

**CORS errors:**
- Ensure backend is running on port 5000
- Check CORS configuration in `backend/app.py`

**API connection failed:**
- Verify backend URL in `frontend/src/api/api.js`
- Check if both servers are running

### OpenAI API Issues

**Rate limit errors:**
- Check API key validity
- Verify billing and usage limits

**Timeout errors:**
- Implement retry logic if needed
- Check internet connection

## 🚀 Deployment

### Backend Deployment (Example with Heroku)

```bash
# Install gunicorn
pip install gunicorn

# Create Procfile
echo "web: gunicorn app:app" > Procfile

# Deploy
heroku create majorspark-api
git push heroku main
```

### Frontend Deployment (Example with Vercel)

```bash
cd frontend
npm run build
# Deploy build folder to Vercel
```

## 📄 License

This project is created for educational purposes.

## 👥 Support

For issues or questions:
- Review the documentation files in the project
- Check the troubleshooting section
- Ensure all environment variables are set correctly

## 🎓 About

Major Spark helps FCIT (Faculty of Computer and Information Technology) students make informed decisions about their academic path by leveraging AI-powered assessments and advisory services.
