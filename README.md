# CrowdFunding Project

A crowdfunding platform that allows users to create campaigns, donate to existing campaigns, and manage their accounts.

## Live Site

Visit the live site here: [https://www.example.com](https://www.example.com) *(replace with your actual live site link)*.

## Technologies Used

### Frontend
- **React**: For building the user interface.
- **Firebase Authentication**: For user authentication (email/password and Google login).
- **React Router**: For routing between pages.
- **React Toastify**: For displaying notifications.
- **React Awesome Reveal**: For adding animation effects to components.
- **React Tooltip**: For displaying tooltips on elements.
- **DaisyUI**: For responsive and styled UI components.
- **Tailwind CSS**: For utility-first CSS framework to style the app.
- **React Helmet**: For managing the document head, meta tags, and titles.

### Backend
- **Node.js**: JavaScript runtime used to build the server.
- **Express.js**: Web framework for building APIs.
- **MongoDB**: NoSQL database for storing campaigns and donations data.
- **MongoDB Atlas**: Cloud service for MongoDB hosting.
- **CORS**: Middleware for handling cross-origin requests.
- **ObjectId**: MongoDB’s unique identifier used in queries.

### Utilities
- **dotenv**: For managing environment variables in the backend.
- **bcryptjs**: For hashing passwords (if needed for user creation).
- **JWT**: JSON Web Tokens for securing API requests (if needed for authentication).
- **nodemon**: For auto-reloading the server during development.
- **react-toastify**: For displaying toast notifications in the frontend.
- **react-awesome-reveal**: For adding animations to elements on scroll or load.
- **react-tooltip**: For displaying tooltips on hover for additional information.

## Features

- **User Authentication**: Create an account, login with email/password or Google account, logout, and update profile information.
- **Campaign Management**: Create, view, update, and delete campaigns.
- **Donations**: Make donations to campaigns and view donation history.
- **Admin Panel**: Only authorized users (admin) can manage campaigns.