# RapidCare Frontend

Frontend application for RapidCare ambulance service - connecting patients with ambulances in real-time.

## 🚀 Features

- Real-time ambulance booking system
- Patient dashboard for booking and tracking
- Driver dashboard for accepting rides
- Live location tracking with Socket.io
- Responsive design with Tailwind CSS
- Google Maps integration

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Socket.io Client** - Real-time communication
- **React Router** - Navigation
- **Axios** - HTTP requests
- **Google Maps API** - Location services

## 📋 Prerequisites

- Node.js 16+ and npm
- Backend API running (https://rapidcare-backend-5rut.onrender.com)

## 🔧 Installation

```bash
npm install
```

## 🌍 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SERVER_URL=https://rapidcare-backend-5rut.onrender.com
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## 💻 Development

```bash
npm run dev
```

The app will run on `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

## 📱 Application Routes

- `/` - Landing page
- `/login` - Patient login
- `/book` - Book ambulance
- `/driver` - Driver login
- `/driver/dashboard` - Driver dashboard
- `/admin` - Admin dashboard

## 🚀 Deployment

Deployed on Vercel: [Live Demo](https://mynewfrontend.vercel.app)

Backend on Render: [API](https://rapidcare-backend-5rut.onrender.com)

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Sabhyagautam/mynewfrontend)

## 📝 License

MIT

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Sabhya Gautam

