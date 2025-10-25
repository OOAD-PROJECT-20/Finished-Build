# Backend Testing Guide

## Prerequisites
1. **MySQL Database**: Ensure MySQL is running and create the database
2. **Java 17+**: Verify Java is installed
3. **Maven**: Install Maven or use the wrapper

## Database Setup

### 1. Create Database
```sql
CREATE DATABASE kodikara_enterprises;
```

### 2. Run Schema Script
```bash
mysql -u root -p kodikara_enterprises < database/schema.sql
```

### 3. Update Configuration
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Running the Backend

### Option 1: Using Maven Wrapper (Windows)
```bash
./mvnw.cmd spring-boot:run
```

### Option 2: Using Maven (if installed)
```bash
mvn spring-boot:run
```

### Option 3: Using IDE
1. Open the project in IntelliJ IDEA or Eclipse
2. Run `KodikaraEnterprisesApplication.java`

## Testing API Endpoints

Once the backend is running on `http://localhost:8080/api`, test these endpoints:

### 1. Get All Products
```bash
curl http://localhost:8080/api/products
```

### 2. Get All Categories
```bash
curl http://localhost:8080/api/categories
```

### 3. Search Products
```bash
curl "http://localhost:8080/api/products/search?q=shower"
```

### 4. Get Products by Category
```bash
curl http://localhost:8080/api/products/category/1
```

### 5. Get Top Rated Products
```bash
curl http://localhost:8080/api/products/top-rated?limit=5
```

## Expected Response Format

### Product Response
```json
{
  "id": 1,
  "name": "Premium Shower Head Set",
  "description": "High-quality shower head with multiple spray patterns",
  "category": {
    "id": 1,
    "name": "Showers",
    "description": "Premium shower systems and accessories"
  },
  "price": 15750.00,
  "originalPrice": 18500.00,
  "discountPercentage": 15,
  "imageUrl": "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=300&h=300&fit=crop",
  "rating": 4.8,
  "reviewCount": 124,
  "stockQuantity": 50,
  "isActive": true,
  "createdAt": "2025-01-27T10:00:00",
  "updatedAt": "2025-01-27T10:00:00"
}
```

### Category Response
```json
{
  "id": 1,
  "name": "Showers",
  "description": "Premium shower systems and accessories",
  "createdAt": "2025-01-27T10:00:00",
  "updatedAt": "2025-01-27T10:00:00"
}
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in application.properties
   - Ensure database exists

2. **Port Already in Use**
   - Change port in application.properties: `server.port=8081`
   - Kill process using port 8080

3. **CORS Issues**
   - Backend is configured for `http://localhost:3000`
   - Ensure frontend is running on correct port

4. **Maven Issues**
   - Use Maven wrapper: `./mvnw.cmd` (Windows) or `./mvnw` (Unix)
   - Check Java version: `java -version`

## Frontend Integration

The backend is configured to work with the React frontend:
- CORS enabled for `http://localhost:3000`
- API base URL: `http://localhost:8080/api`
- All endpoints return JSON responses

## Next Steps

1. Start the backend server
2. Verify API endpoints work
3. Connect frontend to backend
4. Test full application functionality

