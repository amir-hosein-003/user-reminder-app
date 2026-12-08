# User Reminder 📱

A Persian-first mobile application built with **React Native and Expo** for managing users and creating scheduled reminder messages. The app provides a simple interface for registering users, scheduling reminders, tracking message delivery statuses, and receiving real-time updates.

## ✨ Features

### User Management
- Register users with first name, last name, birth date, phone number, and email.
- View the list of registered users.
- Display user information in expandable cards.
- View reminders associated with each user.

### Reminder Management
- Create scheduled reminders for individual users.
- Enter reminder dates using the Jalali (Persian) calendar.
- Specify the scheduled time and message content.
- Cancel reminders that are still pending.

### Real-Time Message Tracking
- Receive message status updates through Socket.IO.
- Automatically synchronize message statuses with the application state.
- Display the following message statuses:

| Status | Description |
|---|---|
| `PENDING` | Waiting to be sent |
| `PROCESSING` | Currently being processed |
| `SENT` | Successfully sent |
| `FAILED` | Sending failed |
| `CANCELLED` | Cancelled before sending |

### User Interface
- Persian language support.
- Right-to-left (RTL) layout.
- Peyda Persian font family.
- Native bottom tab navigation.
- Expandable user cards.
- Bottom sheet for creating reminders.
- Support for Persian and Arabic numerals in date and time inputs.

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile development |
| Expo SDK 57 | Development and native app tooling |
| TypeScript | Static typing |
| Expo Router | File-based navigation |
| TanStack Query | Server-state management and caching |
| Axios | HTTP requests |
| Socket.IO Client | Real-time communication |
| React Hook Form | Form management |
| Zod | Form validation |
| Gorhom Bottom Sheet | Bottom sheet interactions |
| React Native Reanimated | Animations |
| Moment Jalaali | Jalali date handling |
| Moment Timezone | Timezone handling |

## 📁 Project Structure

```text
user-reminder-app/
│
├── assets/
│   ├── fonts/
│   │   └── Peyda/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── users.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Input.tsx
│   │   │   ├── bottom-sheet.tsx
│   │   │   └── collapsible.tsx
│   │   ├── query-provider.tsx
│   │   ├── socket-provider.tsx
│   │   └── userCard.tsx
│   │
│   ├── hooks/
│   │   ├── useCancelMessage.tsx
│   │   ├── useCreateMessage.tsx
│   │   ├── useCreateUser.tsx
│   │   ├── useGetUsers.tsx
│   │   └── useMessageStatusSocket.ts
│   │
│   └── lib/
│       ├── services/
│       │   ├── messages-service.ts
│       │   └── users-service.ts
│       ├── axios.ts
│       ├── socket.ts
│       ├── types.ts
│       ├── utils.ts
│       ├── formValidation.ts
│       └── reminderFormValidation.ts
│
├── app.json
├── eas.json
├── theme.ts
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Expo CLI (available through `npx`)
- Android Studio (for Android emulator development)
- Xcode (for local iOS development on macOS)

### 1. Clone the Repository

```bash
git clone git@github.com:amir-hosein-003/user-reminder-app.git

cd user-reminder-app
```

Alternatively, use the HTTPS repository URL:

```bash
git clone https://github.com/amir-hosein-003/user-reminder-app.git
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_API_URL=YOUR_API_BASE_URL
```

Replace `YOUR_API_BASE_URL` with the URL of your backend API.

For example:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

**Important:**
- The API URL is used by both Axios and Socket.IO.
- When testing on a physical device, use an IP address accessible from that device instead of `localhost`.
- Make sure your backend server is running and accessible.
- The `EXPO_PUBLIC_` prefix means this value is bundled into the client application. Never store secrets or private credentials in it.

### 4. Start the Development Server

```bash
npx expo start
```

Run on Android:

```bash
npx expo start --android
```

Run on iOS:

```bash
npx expo start --ios
```

Run on Web:

```bash
npx expo start --web
```

## 🔌 Backend API Integration

The mobile application communicates with a backend through HTTP requests and Socket.IO.

### User Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | Retrieve users and their associated messages |
| `POST` | `/users` | Register a new user |

Example user creation payload:

```json
{
  "firstName": "Amir Hossein",
  "lastName": "Kanani",
  "birthDate": "1382-01-20",
  "phone": "09123456789",
  "email": "example@gmail.com"
}
```

### Message Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/messages` | Create a scheduled reminder |
| `GET` | `/messages/:userId` | Retrieve messages for a user |
| `DELETE` | `/messages/:messageId` | Cancel a scheduled message |

Example reminder creation payload:

```json
{
  "userId": "USER_ID",
  "scheduledAt": "2026-10-11T12:00:00.000Z",
  "message": "Your scheduled reminder message"
}
```

The `scheduledAt` value is an ISO 8601 timestamp.

### Real-Time Events

The application listens for the following Socket.IO event:

```text
messages:status-updated
```

Expected event payload:

```json
{
  "messageId": "MESSAGE_ID",
  "status": "SENT"
}
```

Supported statuses:

```text
PENDING
PROCESSING
SENT
FAILED
CANCELLED
```

The backend is responsible for processing scheduled messages and publishing status updates.

## 📱 Application Navigation

The application currently contains two main tabs:

**Home (خانه)**
- Register new users.
- Validate user information.
- Submit user data to the backend.

**Users (کاربران)**
- View registered users.
- Expand user cards to see their reminders.
- Create new reminders using a bottom sheet.
- Cancel pending reminders.
- Track message delivery statuses in real time.

## 🧪 Development & Quality Checks

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run Expo lint:

```bash
npx expo lint
```

Check Expo project compatibility:

```bash
npx expo-doctor
```

## 📦 Production Builds

This project includes EAS Build configuration.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Authenticate:

```bash
eas login
```

Build for Android:

```bash
eas build --platform android --profile production
```

Build for iOS:

```bash
eas build --platform ios --profile production
```

Build for both platforms:

```bash
eas build --platform all --profile production
```

## 🌐 Back-End

GitHub: [amir-hosein-003/user-reminder-api](https://github.com/amir-hosein-003/user-reminder-api)

## 📄 License

This project is distributed under the license specified in the `LICENSE` file.
