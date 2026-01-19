# Shopify Developer Portfolio

A modern, responsive portfolio website built with React and Node.js, showcasing 1.5 years of Shopify development experience.

## Features

- 🎨 Modern, beautiful UI with smooth animations
- 📱 Fully responsive design
- ⚡ Fast and optimized performance
- 🛍️ Shopify-focused content and branding
- 📧 Contact form with backend API
- 🎯 Sections: Hero, About, Experience, Skills, Projects, Contact

## Tech Stack

### Frontend
- React 18
- CSS3 with modern animations
- Axios for API calls

### Backend
- Node.js
- Express.js
- CORS enabled

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm start
   # or for development with auto-reload:
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the frontend development server:**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

3. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
project/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── Header.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Experience.js
│   │   │   ├── Skills.js
│   │   │   ├── Projects.js
│   │   │   └── Contact.js
│   │   ├── App.js        # Main App component
│   │   ├── App.css       # App styles
│   │   ├── index.js      # Entry point
│   │   └── index.css     # Global styles
│   └── package.json      # Frontend dependencies
└── README.md
```

## Customization

### Update Personal Information

Edit the portfolio data in `backend/server.js` under the `/api/portfolio` endpoint:

- Personal info (name, title, email, location, bio)
- Experience details
- Skills and technologies
- Projects

### Styling

All component styles are in their respective `.css` files in the `frontend/src/components/` directory. The color scheme uses:
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Background: `#0a0a0a` (Dark)

### Environment Variables

Create a `.env` file in the `backend` directory:
```
PORT=5000
```

For the frontend, create a `.env` file in the `frontend` directory if you need to change the API URL:
```
REACT_APP_API_URL=http://localhost:5000
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```
This creates an optimized production build in the `frontend/build` directory.

### Backend
The backend can be run directly with Node.js or deployed to platforms like Heroku, Railway, or Vercel.

## License

This project is open source and available for personal use.

## Contact

Update the contact information in the backend API and Contact component to reflect your details.


