# Kodikara Enterprises - Bathware Catalogue

A full-stack e-commerce application for Kodikara Enterprises bathware products, built with React frontend and Java Spring Boot backend.

## 🏗️ Architecture

### Frontend
- **React 18** with functional components and hooks
- **Tailwind CSS** for modern, responsive styling
- **Lucide React** for beautiful icons
- **Responsive design** for mobile, tablet, and desktop

### Backend
- **Java 17** with Spring Boot 3.2.0
- **Spring Data JPA** for database operations
- **MySQL 8.0** database
- **RESTful API** with comprehensive endpoints
- **CORS configuration** for frontend integration

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Database Setup

1. **Install MySQL** and create a database:
```sql
CREATE DATABASE kodikara_enterprises;
```

2. **Run the schema script**:
```bash
mysql -u root -p kodikara_enterprises < database/schema.sql
```

3. **Update database credentials** in `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Backend Setup

1. **Navigate to project root**:
```bash
cd "C:/Users/randu/Desktop/OOAD PROJECT - GROUP 20"
```

2. **Install dependencies**:
```bash
mvn clean install
```

3. **Run the Spring Boot application**:
```bash
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080/api`

### Frontend Setup

1. **Install dependencies** (if not already done):
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## 📊 Database Schema

### Tables
- **categories** - Product categories (Showers, Taps, Tiles, etc.)
- **products** - Product information with pricing and inventory
- **users** - User accounts and profiles
- **cart** - Shopping cart items
- **favorites** - User favorite products
- **orders** - Order information
- **order_items** - Individual order line items

### Sample Data
The database includes 22+ sample bathware products across 6 categories with realistic pricing in Sri Lankan Rupees (LKR).

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{categoryId}` - Get products by category
- `GET /api/products/search?q={query}` - Search products
- `GET /api/products/top-rated` - Get top-rated products
- `GET /api/products/discounted` - Get discounted products
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

### Cart
- `GET /api/cart/user/{userId}` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/user/{userId}/clear` - Clear user's cart

### Favorites
- `GET /api/favorites/user/{userId}` - Get user's favorites
- `POST /api/favorites/add` - Add to favorites
- `DELETE /api/favorites/remove` - Remove from favorites
- `POST /api/favorites/toggle` - Toggle favorite status

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

## 🎨 Features

### Frontend Features
- **Product Catalogue** with beautiful grid layout
- **Search & Filter** by category and keywords
- **Shopping Cart** with add/remove functionality
- **Favorites System** with heart icons
- **Responsive Design** for all devices
- **Modern UI** with gradients and animations
- **Sri Lankan Currency** formatting (LKR)

### Backend Features
- **RESTful API** with comprehensive endpoints
- **JPA/Hibernate** for database operations
- **Data Validation** with Bean Validation
- **CORS Support** for frontend integration
- **Error Handling** with proper HTTP status codes
- **Transaction Management** for data consistency

## 🛠️ Development

### Project Structure
```
├── src/
│   ├── main/
│   │   ├── java/com/kodikara/enterprises/
│   │   │   ├── controller/     # REST controllers
│   │   │   ├── service/        # Business logic
│   │   │   ├── repository/     # Data access
│   │   │   ├── entity/         # JPA entities
│   │   │   └── config/         # Configuration
│   │   └── resources/
│   │       └── application.properties
│   └── test/                   # Unit tests
├── public/                     # Static files
├── src/                        # React components
├── database/                   # SQL scripts
├── pom.xml                     # Maven configuration
└── package.json               # Node.js dependencies
```

### Key Technologies
- **Spring Boot** - Application framework
- **Spring Data JPA** - Data persistence
- **MySQL** - Database
- **React** - Frontend framework
- **Tailwind CSS** - Styling
- **Maven** - Build tool
- **npm** - Package manager

## 📱 Screenshots

The application features a modern, responsive design with:
- Hero section with call-to-action
- Product grid with hover effects
- Category filtering
- Search functionality
- Shopping cart with item count
- Mobile-responsive navigation

## 🔧 Configuration

### Database Configuration
Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/kodikara_enterprises
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### CORS Configuration
The application is configured to allow requests from `http://localhost:3000` (React development server).

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
```bash
mvn clean package
```

2. Run the JAR:
```bash
java -jar target/enterprises-backend-1.0.0.jar
```

### Frontend Deployment
1. Build for production:
```bash
npm run build
```

2. Serve the build folder with any static file server.

## 📄 License

This project is created for educational purposes as part of the OOAD Project - Group 20.

## 👥 Team

Group 20 - Object-Oriented Analysis and Design Project

