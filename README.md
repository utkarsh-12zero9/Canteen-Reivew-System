# Campus Canteens & Cafes Review Platform

A full-stack web application for students to browse and review campus canteens/cafes, built with Next.js, MongoDB, and NextAuth.

## Features

- **Multi-College Support**: Scalable architecture supporting multiple colleges
- **Role-Based Access**: Student, Canteen, and Admin roles with distinct permissions
- **Google OAuth**: Secure authentication with `.edu` email validation
- **Review System**: Students can review items with mandatory images
- **Canteen Management**: Canteens manage items, timings, and reply to reviews
- **Admin Dashboard**: College and canteen approval management

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB Atlas with Mongoose
- **Authentication**: NextAuth with Google OAuth
- **Image Storage**: Cloudinary
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Google OAuth credentials
- Cloudinary account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env.local`:
   ```env
   MONGODB_URI=your_mongodb_uri
   NEXTAUTH_SECRET=your_secret_key
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (student)/         # Student module (M1)
│   ├── (canteen)/         # Canteen module (M2)
│   ├── (admin)/           # Admin module (M3)
│   └── api/               # API routes
├── components/            # React components
│   ├── shared/           # Reusable components
│   ├── student/          # Student-specific components
│   ├── canteen/          # Canteen-specific components
│   └── admin/            # Admin-specific components
├── lib/                  # Utilities and configurations
├── models/               # MongoDB/Mongoose models
├── schemas/              # Zod validation schemas
└── types/                # TypeScript type definitions
```

## Modules

### M1 - Student Module
- Browse canteens and menu items
- View item details with reviews
- Submit reviews with images
- Manage profile and contact visibility
- Receive notifications for replies

### M2 - Canteen Module
- Manage canteen profile and timings
- CRUD operations for menu items
- View and reply to reviews
- Track review notifications

### M3 - Admin Module
- Manage multiple colleges
- Approve canteen accounts
- Moderate content

## License

Private - Educational Project
