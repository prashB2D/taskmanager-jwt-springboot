# 🚀 FRONTEND-BACKEND INTEGRATION GUIDE

## ✅ What's Been Done

Your frontend is now **fully integrated with the Spring Boot backend**. Your Figma-generated components are connected to real backend endpoints with:

- ✅ **Real JWT token handling** - Stored in localStorage
- ✅ **401 error handling** - Auto-redirect to login on unauthorized
- ✅ **Centralized API service** - All calls through `/src/services/api.ts`
- ✅ **Proper error messages** - Backend errors displayed via toast notifications
- ✅ **Loading states** - Spinner shown while fetching

---

## 🏃 QUICK START

### 1. **Start the Backend**
Ensure your Spring Boot app runs on `http://localhost:8080`

```bash
# In your Spring Boot project
mvn spring-boot:run
# or
java -jar target/app.jar
```

### 2. **Start the Frontend**
```bash
# In this frontend project
npm install  # if you haven't already
npm run dev
```

The frontend will run on `http://localhost:5173` or `http://localhost:3000`

> **NOTE:** Make sure your Spring Boot backend has CORS enabled for `http://localhost:3000` and `http://localhost:5173`

---

## 🔐 AUTHENTICATION FLOW

### Login
1. User enters email & password in the AuthModal
2. `/api/v1/auth/login` POST request sent
3. Backend returns token + user info
4. Token stored in `localStorage`
5. User redirected to Dashboard

### Register
1. User enters name, email & password
2. `/api/v1/auth/register` POST request sent
3. Backend returns token + user info
4. User can immediately login

### Token Expiry (401)
- **Any request returns 401?** Automatic redirect to login
- **Token cleared** from localStorage
- **User notified** with error message

---

## 📚 API ENDPOINTS USED

All calls go through your **Spring Boot backend at `http://localhost:8080`**

### Authentication
```
POST /api/v1/auth/register
POST /api/v1/auth/login
```

### Tasks
```
GET    /api/v1/tasks          → Fetch all tasks
POST   /api/v1/tasks          → Create new task
PUT    /api/v1/tasks/{id}     → Update task
DELETE /api/v1/tasks/{id}     → Delete task
```

---

## 🔑 JWT HEADER RULE

**All protected requests automatically include:**

```
Authorization: Bearer {token}
```

This is handled automatically in `/src/services/api.ts`

---

## 📦 PROJECT STRUCTURE

```
src/
├── services/
│   └── api.ts              ← ALL API calls (centralized)
├── app/
│   ├── App.tsx             ← Auth state + token management
│   └── components/
│       ├── AuthModal.tsx   ← Login/Register
│       ├── Dashboard.tsx   ← Main app (uses API service)
│       ├── TaskList.tsx
│       └── TaskCard.tsx
└── styles/
```

---

## 🛠️ API SERVICE USAGE

### The `/src/services/api.ts` file provides:

**Auth API:**
```typescript
import { authAPI } from '../services/api';

// Register
const user = await authAPI.register(name, email, password);

// Login
const user = await authAPI.login(email, password);
```

**Task API:**
```typescript
import { taskAPI } from '../services/api';

// Get all tasks
const tasks = await taskAPI.getTasks();

// Create task
const newTask = await taskAPI.createTask(title, description, status);

// Update task
const updated = await taskAPI.updateTask(id, { title, status });

// Delete task
await taskAPI.deleteTask(id);
```

### Error Handling
All errors are automatically caught and displayed via toast notifications. Invalid tokens trigger automatic logout.

---

## 🚨 HTTP STATUS HANDLING

| Status | Action |
|--------|--------|
| 200, 201 | ✅ Success - UI updates |
| 400 | ⚠️ Bad request - Show error |
| 401 | 🔴 Unauthorized - Redirect to login |
| 409 | ⚠️ Conflict - Show backend message |
| 500 | 🔴 Server error - Show error |

---

## 💾 LOCAL STORAGE

The app stores:
```javascript
localStorage.setItem("token", userData.token)        // JWT token
localStorage.setItem("userId", userData.id)         // User ID
localStorage.setItem("userName", userData.name)     // User name
localStorage.setItem("userEmail", userData.email)   // User email
```

On 401 error, **all are automatically cleared**.

---

## 🔄 REQUEST/RESPONSE FORMAT

### Example: Login
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGc...",
  "id": 1,
  "name": "John Doe",
  "email": "user@example.com"
}
```

### Example: Create Task
```
POST /api/v1/tasks
Authorization: Bearer eyJhbGc...
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "status": "PENDING"
}

Response:
{
  "id": 123,
  "title": "New Task",
  "description": "Task description",
  "status": "PENDING",
  "createdAt": "2024-01-01T10:00:00Z",
  "updatedAt": "2024-01-01T10:00:00Z"
}
```

---

## 📝 COMPONENTS USE CASES

### AuthModal (`src/app/components/AuthModal.tsx`)
- Handles both login & register
- Uses `authAPI` from service
- Shows loading state
- Error handling with toasts
- Toggles between login/register modes

### Dashboard (`src/app/components/Dashboard.tsx`)
- Loads tasks on mount
- Displays statistics & filters
- Creates, updates, deletes tasks
- Uses `taskAPI` from service
- Auto-updates UI after operations

### TaskList & TaskCard
- Display tasks in grid
- Allow status changes
- Delete with confirmation animation

---

## ⚙️ CONFIGURATION

**Backend Base URL:**
```typescript
// In /src/services/api.ts
const API_BASE_URL = 'http://localhost:8080/api/v1';
```

Change this if your backend runs on a different port.

---

## 🐛 DEBUGGING

### Enable Console Logs
```typescript
// In /src/services/api.ts
console.error('Error fetching tasks:', error);  // Already included
```

### Test API Manually
```bash
# Login
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass"}'

# Get tasks (replace TOKEN with your jwt)
curl -X GET http://localhost:8080/api/v1/tasks \
  -H "Authorization: Bearer TOKEN"
```

### Check LocalStorage
Open DevTools → Application → LocalStorage → Look for `token`, `userId`, etc.

---

## 🔒 CORS REQUIREMENTS

Your Spring Boot backend must include:

```java
@Configuration
public class CorsConfig {
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000", "http://localhost:5173"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

---

## ✨ WHAT'S CLEAN NOW

- ❌ **No mock APIs** - All real backend
- ❌ **No hardcoded tasks** - Dynamic from DB
- ❌ **No fake data** - Real user data
- ✅ **Proper token management** - JWT stored securely
- ✅ **Error handling** - User-friendly messages
- ✅ **401 redirect** - Automatic logout on unauthorized

---

## 🎯 NEXT STEPS (Optional Enhancements)

### Add Refresh Token Support
```typescript
// Store refresh token when login
localStorage.setItem("refreshToken", response.refreshToken);

// On 401, refresh the token
const newToken = await authAPI.refreshToken();
```

### Add Request Interceptor for Retry
```typescript
// Retry failed requests automatically
// Handle network timeouts
```

### Add Optimistic Updates
```typescript
// Update UI immediately
// Rollback if request fails
```

### Add Offline Support
```typescript
// Cache tasks locally
// Sync when online
```

---

## 📞 TROUBLESHOOTING

| Issue | Solution |
|-------|----------|
| CORS Error | Enable CORS in Spring Boot backend |
| 401 on every request | Check token format, ensure Bearer prefix |
| Tasks not loading | Check network tab, verify backend is running |
| Login fails | Verify email/password format in backend |
| 404 errors | Check endpoint URLs match backend routes |

---

## 🎉 YOU'RE READY!

Your frontend is production-ready with:
- ✅ Real backend integration
- ✅ Proper token handling
- ✅ Error handling
- ✅ Loading states
- ✅ Clean architecture
- ✅ Ready for deployment

**Start the backend, run `npm run dev`, and test it out!** 🚀
