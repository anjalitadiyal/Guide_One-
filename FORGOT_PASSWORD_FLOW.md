# 🔐 Forgot Password Flow - Complete Step-by-Step Guide

## 📋 Overview
When a user clicks "Send Verification Code" on the Forgot Password page, here's the complete flow:

---

## 🔄 Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER ENTERS EMAIL                             │
│                    Clicks "Send" Button                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND: ForgotPassword.jsx (handleSubmit function)           │
│  ─────────────────────────────────────────────────────────────  │
│  1. Validates email format                                       │
│  2. Sets loading state (button shows "Sending...")               │
│  3. Makes API call to backend                                    │
│                                                                   │
│  📤 POST /api/auth/forgotPassword                                │
│     Body: { identifier: "user@example.com" }                     │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  BACKEND: loginController.js (forgotPassword function)           │
│  ─────────────────────────────────────────────────────────────  │
│  Step 1: Validate identifier exists                              │
│          if (!identifier) → return 400 error                     │
│                                                                   │
│  Step 2: Find user in database                                   │
│          User.findOne({ email: identifier })                     │
│          if (!user) → return 404 "User not registered"           │
│                                                                   │
│  Step 3: Generate OTP                                            │
│          const otp = generateOtp()                               │
│          → Generates 6-digit random number (e.g., "123456")      │
│                                                                   │
│  Step 4: Calculate expiry time                                   │
│          const otpExpiry = getOtpExpiry()                        │
│          → Current time + 10 minutes                             │
│                                                                   │
│  Step 5: Save OTP to database                                    │
│          user.resetOtp = "123456"                                │
│          user.resetOtpExpiry = timestamp                         │
│          await user.save()                                       │
│                                                                   │
│  Step 6: Return OTP data to frontend                             │
│  📥 Response:                                                    │
│     {                                                             │
│       message: "OTP generated successfully",                     │
│       email: "user@example.com",                                 │
│       otp: "123456",                                             │
│       expiryTime: "10 minutes"                                   │
│     }                                                             │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND: ForgotPassword.jsx (receives response)                │
│  ─────────────────────────────────────────────────────────────  │
│  Step 1: Check if response has email and OTP                     │
│          if (response.data.email && response.data.otp)           │
│                                                                   │
│  Step 2: Call EmailJS to send email                              │
│          await sendOtpEmail({                                    │
│            email: "user@example.com",                            │
│            otp: "123456",                                        │
│            time: "10 minutes"                                    │
│          })                                                       │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND: utils/email.js (sendOtpEmail function)                │
│  ─────────────────────────────────────────────────────────────  │
│  Step 1: Call EmailJS API                                        │
│          emailjs.send(                                           │
│            SERVICE_ID,      ← from .env                          │
│            TEMPLATE_ID,     ← from .env                          │
│            {                                                      │
│              to_email: "user@example.com",                       │
│              otp_code: "123456",                                 │
│              expiry_time: "10 minutes"                           │
│            },                                                     │
│            PUBLIC_KEY       ← from .env                          │
│          )                                                        │
│                                                                   │
│  Step 2: EmailJS sends email to user's inbox                     │
│          ✉️  Email sent via EmailJS service                      │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  USER'S EMAIL INBOX                                              │
│  ─────────────────────────────────────────────────────────────  │
│  📧 Subject: Your OTP Code - GuideMyTrip                         │
│                                                                   │
│  Password Reset Request                                          │
│  Your OTP code is:                                               │
│                                                                   │
│  ╔═══════════╗                                                   │
│  ║  123456   ║                                                   │
│  ╚═══════════╝                                                   │
│                                                                   │
│  This code will expire in 10 minutes.                            │
│  If you didn't request this, please ignore this email.           │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND: ForgotPassword.jsx (after email sent)                 │
│  ─────────────────────────────────────────────────────────────  │
│  Step 1: Show success alert                                      │
│          alert("OTP sent successfully to your email!")           │
│                                                                   │
│  Step 2: Navigate to OTP verification page                       │
│          navigate("/otp-verification", {                         │
│            state: { identifier: "user@example.com" }             │
│          })                                                       │
│                                                                   │
│  Step 3: Stop loading state                                      │
│          setIsLoading(false)                                     │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  OTP VERIFICATION PAGE                                           │
│  ─────────────────────────────────────────────────────────────  │
│  User enters the OTP received in email                           │
│  Clicks "Verify OTP"                                             │
│                                                                   │
│  → Calls /api/auth/verify-otp                                    │
│  → Backend validates OTP and expiry                              │
│  → If valid, allows password reset                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Files Involved

### Frontend Files:
1. **`ForgotPassword.jsx`** (Lines 33-89)
   - Handles form submission
   - Calls backend API
   - Calls EmailJS
   - Navigates to verification page

2. **`utils/email.js`**
   - Contains `sendOtpEmail()` function
   - Integrates with EmailJS API

3. **`api/endpoints.js`**
   - Defines API endpoint: `/auth/forgotPassword`

4. **`.env`** (needs to be created)
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

### Backend Files:
1. **`controller/loginController.js`** (Lines 58-111)
   - `forgotPassword()` function
   - Validates user
   - Generates OTP
   - Saves to database
   - Returns OTP to frontend

2. **`utils/otp.js`**
   - `generateOtp()` - Creates 6-digit random number
   - `getOtpExpiry()` - Sets 10-minute expiry

3. **`models/User.js`**
   - User schema with fields:
     - `resetOtp` (String)
     - `resetOtpExpiry` (Date)

---

## 🔍 Detailed Code Flow

### 1️⃣ User Clicks "Send" Button
```javascript
// ForgotPassword.jsx - Line 33
const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate email format
    if (!validateForm()) return;
    
    // Show loading spinner
    setIsLoading(true);
```

### 2️⃣ Frontend Calls Backend API
```javascript
// ForgotPassword.jsx - Lines 44-47
const response = await axiosInstance.post(
    ENDPOINTS.FORGOT_PASSWORD,  // "/auth/forgotPassword"
    { identifier: "user@example.com" }
);
```

### 3️⃣ Backend Generates OTP
```javascript
// loginController.js - Lines 78-83
const otp = generateOtp();              // "123456"
const otpExpiry = getOtpExpiry();       // timestamp + 10 min

user.resetOtp = otp;
user.resetOtpExpiry = otpExpiry;
await user.save();
```

### 4️⃣ Backend Returns OTP to Frontend
```javascript
// loginController.js - Lines 90-95
return res.json({
    message: "OTP generated successfully",
    email: "user@example.com",
    otp: "123456",
    expiryTime: "10 minutes"
});
```

### 5️⃣ Frontend Sends Email via EmailJS
```javascript
// ForgotPassword.jsx - Lines 52-56
await sendOtpEmail({
    email: response.data.email,      // "user@example.com"
    otp: response.data.otp,          // "123456"
    time: response.data.expiryTime   // "10 minutes"
});
```

### 6️⃣ EmailJS Sends Email
```javascript
// utils/email.js - Lines 5-14
const response = await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
        to_email: "user@example.com",
        otp_code: "123456",
        expiry_time: "10 minutes"
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
);
```

### 7️⃣ Navigate to Verification Page
```javascript
// ForgotPassword.jsx - Lines 61-63
navigate("/otp-verification", {
    state: { identifier: "user@example.com" }
});
```

---

## ⚠️ Error Handling

### If User Not Found:
```
Backend returns: 404 "User not registered"
Frontend shows: Error message under email field
```

### If EmailJS Fails:
```
Frontend catches error
Shows: "Failed to send email. Please check your EmailJS configuration"
User stays on Forgot Password page
```

### If Backend Error:
```
Backend returns: 500 "Server error"
Frontend shows: "Something went wrong. Please try again later"
```

---

## ✅ Success Criteria

1. ✅ User receives email with OTP
2. ✅ OTP is saved in database with expiry
3. ✅ User is redirected to verification page
4. ✅ Loading state shows during process

---

## 🎯 Next Steps After This Flow

1. User checks email inbox
2. User copies the 6-digit OTP
3. User enters OTP on verification page
4. System validates OTP (calls `/api/auth/verify-otp`)
5. If valid, user can reset password

---

## 📝 Important Notes

- **OTP Validity**: 10 minutes only
- **OTP Storage**: Stored in MongoDB User collection
- **Email Sending**: Done by EmailJS (frontend)
- **Security**: OTP generated on backend (secure)
