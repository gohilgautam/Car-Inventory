# Car Inventory Management System - Front-End

## Project Overview
This is the front-end component of a comprehensive Car Inventory Management System. It provides a modern, responsive user interface for managing car inventory, built with React and TypeScript. The front-end seamlessly integrates with a Node.js back-end API to perform CRUD operations on car data, including image uploads and storage.

## Features
- **Dashboard Overview**: Animated home page with key statistics and quick access to main functions
- **Inventory Management**: View, add, edit, and delete cars from the inventory
- **Image Upload**: Support for uploading car images with Cloudinary integration
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Smooth Animations**: Enhanced user experience with Framer Motion animations
- **Real-time Updates**: Instant feedback and notifications using React Hot Toast
- **Routing**: Client-side routing with React Router for seamless navigation

## Tech Stack

### Front-End
- **React** 19.2.0 - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Axios** - HTTP client for API calls
- **React Router DOM** - Declarative routing
- **Lucide React** - Icon library
- **React Hot Toast** - Notification system

### Back-End
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database and ODM
- **Cloudinary** - Image storage and management
- **Multer** - Middleware for handling file uploads

## Installation

1. Navigate to the Front-End directory:
   ```
   cd Front-End
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Ensure the back-end server is running on port 8000 (configured in vite.config.ts proxy settings).

## Usage
- **Home**: Overview dashboard with navigation to key features
- **View Cars**: Browse the complete inventory with car details
- **Add Car**: Form to add new vehicles with image upload
- **Edit Car**: Modify existing car information
- **Services**: Information about available services
- **Contact**: Contact information and form

## API Integration
The front-end communicates with the back-end through RESTful API endpoints:

- `POST /addcar` - Add a new car (with image upload)
- `GET /fetchallcars` - Retrieve all cars
- `PATCH /updatecar/:id` - Update car details (with optional image update)
- `DELETE /deletecar/:id` - Remove a car from inventory

## Screenshots

| Home Page | Inventory Page |
|-----------|----------------|
| ![Home Page](public/Images/Home-Page.png) | ![Inventory Page](public/Images/Inventory-Page.png) |

| Add Car Page | Edit Car Page |
|--------------|---------------|
| ![Add Car Page](public/Images/Add-Page.png) | ![Edit Car Page](public/Images/Edit-Car.png) |

| Car Details | Services Page |
|-------------|---------------|
| ![Car Details](public/Images/Details-Car.png) | ![Services Page](public/Images/Services-Page.png) |

| Contact Page |
|--------------|
| ![Contact Page](public/Images/Contact-Page.png) |

## Project Structure
```
Front-End/
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── Layout.tsx
│   │       ├── Navbar.tsx
│   │       └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── ViewCars.tsx
│   │   ├── AddCar.tsx
│   │   ├── EditCar.tsx
│   │   ├── Services.tsx
│   │   └── Contact.tsx
│   ├── services/
│   │   └── api.ts
│   ├── Types/
│   │   └── types.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── Images/ (screenshots)
├── package.json
├── vite.config.ts
└── README.md
```

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is licensed under the ISC License.
