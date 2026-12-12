<div align="center">

# 🌾 FarmHive

### Agricultural Land Leasing Platform

Connecting farmers and landowners through a digital platform for agricultural land discovery, property listings and site visit management.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_FarmHive-228B22?style=for-the-badge&logo=vercel&logoColor=white)](https://farmhive-opal.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AjayPranav7/FarmHive)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![Auth0](https://img.shields.io/badge/Auth0-EB5424?style=flat-square&logo=auth0&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[Overview](#overview) • [Features](#key-features) • [Tech Stack](#technology-stack) • [Architecture](#system-architecture) • [Installation](#installation-and-setup) • [API Documentation](#api-documentation)

</div>

---

## Overview

FarmHive is a full-stack web application designed to simplify agricultural land discovery and leasing by connecting landowners with farmers seeking suitable farmland.

The platform enables landowners to publish agricultural properties with detailed information about land characteristics, available facilities and proposed leasing conditions. Farmers can explore listings, evaluate properties, view geographical locations, save favourites and schedule site visits.

Built using the MERN stack, Prisma ORM and Auth0, FarmHive demonstrates full-stack application development, RESTful API design, database modelling, authentication and third-party service integration.

## Problem Statement

Finding suitable agricultural land for leasing can be challenging due to fragmented property information, limited visibility of available farmland and difficulty coordinating property visits.

FarmHive addresses these challenges by providing a centralised platform where farmers and landowners can discover opportunities and manage property-related interactions.

## Live Demo

**[Visit FarmHive →](https://farmhive-opal.vercel.app/)**

Explore the application by browsing available farmland, viewing property details and interacting with geographical maps.

Authentication is required to access personalised features such as property creation, favourites and site visit management.

---

## Key Features

### Property Listing Management

- Publish agricultural land listings with detailed descriptions.
- Upload property images.
- Specify land size, land type and available facilities.
- Configure contract duration and proposed profit-sharing percentage.
- Associate properties with their respective landowners.

### Property Discovery

- Browse available agricultural properties.
- Search for suitable farmland.
- View individual property details.
- Compare land characteristics and leasing conditions.
- Explore featured property listings.

### Interactive Maps

- Visualise property locations using Leaflet maps.
- Explore the geographical surroundings of listed properties.
- Evaluate property locations before scheduling visits.

### Authentication and Authorisation

- User authentication through Auth0.
- JWT-based validation for protected API endpoints.
- Authenticated access to personalised features.
- User-specific property and booking management.

### Site Visit Management

- Schedule property visits using a date selection interface.
- Retrieve upcoming site visits.
- Cancel existing bookings.
- Maintain user-specific booking information.

### Favourites Management

- Save preferred agricultural properties.
- Retrieve previously saved properties.
- Add or remove properties from favourites.
- Persist favourite selections in the database.

---

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ORM | Prisma |
| Authentication | Auth0, JWT |
| API Communication | REST APIs, Axios |
| Maps and Geolocation | Leaflet, Esri Leaflet Geocoder |
| UI Components | Mantine UI |
| Animations | Framer Motion |
| Build Tool | Vite |
| Version Control | Git, GitHub |
| Deployment | Vercel |

---

## System Architecture

FarmHive follows a client-server architecture with separate frontend, backend and database layers.

```mermaid
flowchart TD
    A[Farmer / Landowner] --> B[React Frontend]

    B -->|Authentication| C[Auth0]
    C -->|Access Token| B

    B -->|REST API Requests| D[Node.js and Express.js]

    D -->|Protected Routes| E[JWT Verification]
    E --> F[Controllers]
    D -->|Public Routes| F

    F --> G[Prisma ORM]
    G --> H[(MongoDB)]

    B --> I[Leaflet Maps]
```

### Architecture Components

| Component | Responsibility |
|----------|----------------|
| React Frontend | User interface, navigation and user interactions |
| Express Backend | API routing, request processing and business logic |
| Auth0 | User authentication and access token generation |
| JWT Middleware | Access token validation for protected endpoints |
| Prisma ORM | Database queries and data relationships |
| MongoDB | Persistent storage of users and property information |
| Leaflet | Interactive geographical map visualisation |

---

## Application Workflow

### Landowner Workflow

1. Authenticate through Auth0.
2. Navigate to the **Add Property** section.
3. Enter property information and location details.
4. Provide property images and available facilities.
5. Specify agricultural land characteristics and leasing conditions.
6. Submit the property listing.
7. Make the property available for discovery.

### Farmer Workflow

1. Browse available agricultural properties.
2. Search for a suitable property.
3. Review land details, facilities and leasing conditions.
4. Explore the property location on the map.
5. Authenticate to access personalised features.
6. Save preferred properties or schedule a site visit.
7. Manage favourites and upcoming bookings.

> A site visit booking represents a property viewing appointment. Lease agreements and financial transactions are outside the current application scope.

---

## Project Structure

```text
FarmHive/
│
├── api/                     # Vercel API entry point
│
├── client/                  # Frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Application context
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Application pages
│   │   ├── utils/           # API services and utilities
│   │   ├── App.jsx          # Main application component
│   │   └── main.jsx         # Application entry point
│   ├── package.json
│   └── vite.config.js
│
├── server/                  # Backend application
│   ├── config/              # Database and Auth0 configuration
│   ├── controllers/         # Application business logic
│   ├── data/                # Supporting data
│   ├── prisma/              # Database schema
│   │   └── schema.prisma
│   ├── routes/              # API route definitions
│   ├── index.js             # Express server entry point
│   └── package.json
│
├── .gitignore
├── .vercelignore
├── package.json
├── vercel.json              # Deployment configuration
└── README.md
```

---

## Database Design

FarmHive uses MongoDB with Prisma ORM to manage database operations and relationships between users and agricultural properties.

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ SITES : owns

    USER {
        ObjectId id PK
        String name
        String email UK
        String image
        Json bookedSites
        ObjectId favSites
    }

    SITES {
        ObjectId id PK
        String title
        String description
        String country
        String city
        String address
        String image
        String landtype
        Int landsize
        Int contracttime
        Int profitpercentage
        Json facilities
        String userEmail FK
        DateTime createdAt
        DateTime updatedAt
    }
```

### User Model

Stores user-related information, including:

- Unique user identification
- Name and email address
- Profile image
- Favourite property IDs
- Site visit bookings
- Owned agricultural properties

### Sites Model

Stores agricultural property information, including:

- Property title and description
- Geographical address
- Property image
- Land size and type
- Available facilities
- Contract duration
- Proposed profit-sharing percentage
- Property ownership
- Creation and modification timestamps

### Database Relationships

- One user can own multiple agricultural properties.
- Each property is associated with a landowner through their email address.
- Users can maintain multiple favourite properties.
- Users can store multiple site visit bookings.

---

## Installation and Setup

### Prerequisites

Ensure the following tools and services are available.

- Node.js 22
- npm
- Git
- MongoDB Atlas or a MongoDB replica set
- Auth0 account and application

### 1. Clone the Repository

```bash
git clone https://github.com/AjayPranav7/FarmHive.git

cd FarmHive
```

### 2. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

```env
DATABASE_URL=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/farmhive

PORT=8000

AUTH0_ISSUER_BASE_URL=https://YOUR_TENANT.auth0.com

AUTH0_AUDIENCE=http://localhost:8000
```

### 3. Configure Frontend Environment Variables

Create a `.env.local` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:8000/api

VITE_AUTH0_DOMAIN=YOUR_TENANT.auth0.com

VITE_AUTH0_CLIENT_ID=YOUR_CLIENT_ID

VITE_AUTH0_AUDIENCE=http://localhost:8000
```

Replace the example values with your own configuration.

Configure the following URLs in your Auth0 application settings.

| Configuration | URL |
|--------------|-----|
| Allowed Callback URLs | http://localhost:5173 |
| Allowed Logout URLs | http://localhost:5173 |
| Allowed Web Origins | http://localhost:5173 |

Ensure that the frontend and backend audience values match your Auth0 API identifier.

> Never commit database credentials, private keys or client secrets to version control.

### 4. Install Backend Dependencies

```bash
cd server

npm install
```

### 5. Configure Prisma

Generate Prisma Client and synchronise the schema with a development database.

```bash
npx prisma generate

npx prisma db push
```

### 6. Start the Backend Server

```bash
node --env-file=.env index.js
```

The backend server runs at:

```text
http://localhost:8000
```

Verify server availability using the health endpoint.

```http
GET http://localhost:8000/api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

### 7. Start the Frontend

Open a new terminal from the project root.

```bash
cd client

npm install

npm run dev
```

The frontend application runs at:

```text
http://localhost:5173
```

---

## API Documentation

FarmHive exposes REST API endpoints for property management, user registration, favourites and site visit bookings.

### Base URL

```text
http://localhost:8000/api
```

### Property APIs

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| GET | `/sites/allsites` | Retrieve all properties | Public |
| GET | `/sites/:id` | Retrieve a specific property | Public |
| POST | `/sites/create` | Create a property listing | Required |

### User APIs

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | `/user/register` | Register a user | Required |
| POST | `/user/toFav/:rid` | Add or remove a favourite | Required |
| POST | `/user/allFav/` | Retrieve favourite properties | Required |
| POST | `/user/connectsite/:id` | Schedule a site visit | Required |
| POST | `/user/allBookings` | Retrieve user bookings | Required |
| POST | `/user/cancelBookings/:id` | Cancel a site visit | Required |

### System APIs

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| GET | `/health` | Check server availability | Public |

### Authentication Header

Protected endpoints require a valid Auth0 access token.

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

---

## Testing and Verification

The following scenarios can be used to manually verify the application's core functionality.

| Test Scenario | Expected Behaviour |
|--------------|--------------------|
| User authentication | Users can successfully sign in |
| Property creation | Submitted properties are stored and displayed |
| Property retrieval | Available properties are displayed correctly |
| Property details | Selected property information is retrieved |
| Map integration | Property location is displayed on the map |
| Add to favourites | Selected property is saved |
| Remove from favourites | Property is removed from saved properties |
| Site visit booking | Selected visit date is recorded |
| Booking cancellation | Existing booking is removed |
| Protected API access | Requests without valid authentication are rejected |
| Data persistence | Saved information remains available after refresh |

---

## Deployment

FarmHive is deployed on Vercel using a React frontend and an Express API with MongoDB integration.

### Production Build

Run the following command from the project root.

```bash
npm run build
```

The build process installs dependencies, generates Prisma Client and creates the frontend production build.

For production deployment, configure the required environment variables in Vercel and update the Auth0 application settings with the deployed domain.

**Production URL:** [https://farmhive-opal.vercel.app](https://farmhive-opal.vercel.app/)

---

## Engineering Highlights

- Developed a full-stack application using the MERN stack.
- Designed REST APIs for property listings, user management and site visit scheduling.
- Modelled property ownership and user relationships using Prisma ORM and MongoDB.
- Integrated Auth0 authentication and JWT-based API protection.
- Implemented geographical property visualisation using Leaflet.
- Organised backend logic into separate routes, controllers and configuration modules.
- Developed reusable React components and custom hooks.
- Configured environment-based application settings and cloud deployment.

---

## Future Enhancements

- Advanced property filtering and search.
- Real-time communication between farmers and landowners.
- Digital lease agreement management.
- Property verification and approval workflows.
- Email notifications and booking reminders.
- Farmer and landowner dashboards.
- Property reviews and ratings.
- Automated API and end-to-end testing.
- CI/CD pipeline integration.

---

## Author

### Ajay Pranav C S

[![GitHub](https://img.shields.io/badge/GitHub-AjayPranav7-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AjayPranav7)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ajay_Pranav-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ajaypranav/)
[![Email](https://img.shields.io/badge/Email-Contact_Me-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ajaypranavcs@gmail.com)

---

<div align="center">

**FarmHive — Connecting Landowners and Farmers**

Built with React, Node.js, Express.js, MongoDB and Prisma.

</div>
