<!-- # NeighKid 🐴

A full-stack web application that provides intelligent horse blanket recommendations based on weather conditions and individual horse characteristics.

## 🌟 Features

- **Weather-Based Recommendations**: Get blanket suggestions based on current weather conditions using OpenWeather API
- **Horse Management**: Add, view, edit, and delete horse profiles
- **Clipped Status Tracking**: Track whether horses are clipped to provide more accurate recommendations
- **User Authentication**: Secure user registration and login system
- **Responsive Design**: Dark theme Material-UI interface
- **Location-Based**: Uses zip code to fetch local weather data

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **Passport.js** for authentication
- **bcrypt** for password hashing
- **OpenWeather API** for weather data

### Frontend
- **React** with hooks
- **Material-UI** with custom dark theme
- **React Router** for navigation

### Additional Tools
- **express-session** for session management
- **axios** for API requests
- **dotenv** for environment variables

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL database
- OpenWeather API key

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd neighkid
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   SERVER_SESSION_SECRET=your-secret-key-here
   DATABASE_URL=postgresql://username:password@localhost:5432/neighkid
   OPENWEATHER_API_KEY=your-openweather-api-key
   PORT=5001
   ```

4. **Set up the database**
   - Create a PostgreSQL database named `neighkid`
   - Run your database schema (you'll need to create tables for `user` and `horse`)

5. **Start the application**
   ```bash
   npm start
   ```

The server will start on port 5001 (or your specified PORT).

## 📊 Database Schema

### User Table
- `id` - Primary key
- `username` - Unique username
- `password` - Hashed password

### Horse Table
- `id` - Primary key
- `horse_name` - Name of the horse
- `owner` - Owner information
- `clipped_status` - Boolean indicating if horse is clipped
- `pic` - Picture URL/path

## 🌡️ Blanket Recommendation Logic

The application uses a sophisticated algorithm that considers:
- **Temperature** (in Fahrenheit)
- **Clipped Status** (whether the horse's coat is clipped)

### Recommendation Guidelines:
- **Below 0°F**: Horses stay inside with stable sheets
- **0-10°F**: Heavy blankets with additional layers
- **10-20°F**: Heavy blankets with varying accessories
- **20-30°F**: Medium weight blankets
- **30-40°F**: Light to medium weight depending on clipping
- **40-50°F**: Light blankets or sheets
- **Above 50°F**: No blanket needed

## 🔐 API Endpoints

### Authentication
- `GET /api/user` - Get current user info
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user
- `POST /api/user/logout` - Logout user

### Horse Management
- `GET /api/horse` - Get all horses
- `GET /api/horse/:id` - Get specific horse
- `POST /api/horse` - Add new horse
- `PUT /api/horse/:id` - Update horse
- `DELETE /api/horse/:id` - Delete horse

### Blanket Recommendations
- `GET /api/blanket-recommendation?zip=:zip&horseId=:horseId` - Get blanket recommendation

## 🎨 UI Features

- **Dark Theme**: Custom Material-UI dark theme for better user experience
- **Responsive Design**: Works on desktop and mobile devices
- **Interactive Cards**: Clean horse profile cards with edit/delete functionality
- **Form Validation**: Proper form handling and validation

## 🔧 Configuration

### Environment Variables
- `SERVER_SESSION_SECRET`: Session secret (min 8 characters)
- `DATABASE_URL`: PostgreSQL connection string
- `OPENWEATHER_API_KEY`: API key from OpenWeather
- `PORT`: Server port (default: 5001)

### Security Features
- Password hashing with bcrypt
- Session-based authentication
- Environment variable protection
- SQL injection prevention with parameterized queries

## 📱 Usage

1. **Register/Login**: Create an account or log in
2. **Add Horses**: Add your horses with their details and clipped status
3. **Get Recommendations**: Enter your zip code and select a horse to get blanket recommendations
4. **Manage Horses**: Edit or delete horse profiles as needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenWeather API for weather data
- Material-UI for the component library
- The equestrian community for blanket recommendation guidelines

## 🐛 Known Issues

- Database schema needs to be manually created (consider adding migration scripts)
- Some router code contains commented-out imports that could be cleaned up

## 🔮 Future Enhancements

- Weather forecast integration for multi-day planning
- Horse health tracking features
- Mobile app version
- Email notifications for weather alerts
- Integration with local weather stations