# 🚀 Careers - Job Application Platform

A modern, full-featured job application management system built with Laravel, Inertia.js, React, and TypeScript. This platform provides a comprehensive solution for companies to post jobs and manage applications, while offering job seekers an intuitive interface to browse and apply for positions.

![Laravel](https://img.shields.io/badge/Laravel-11.x-FF2D20?style=flat&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript&logoColor=white)
![Inertia.js](https://img.shields.io/badge/Inertia.js-1.x-9553E9?style=flat&logo=inertia&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## ✨ Features

### For Administrators
- 👥 **User Management** - Complete admin panel for managing users and permissions
- 🏢 **Company Management** - Add, edit, and manage company profiles
- 📋 **Job Category & Type Management** - Organize jobs with customizable categories and types
- 💼 **Job Posting** - Create and publish job listings with rich details
- 📝 **Custom Form Builder** - Design dynamic application forms with drag-and-drop
- 📊 **Application Tracking** - Review and evaluate applications with internal notes
- ✅ **Application Status Management** - Accept or reject applications with feedback

### For Job Seekers
- 🔍 **Advanced Job Search** - Filter jobs by category, type, location, and company
- 💼 **Job Listings** - Browse available positions with detailed information
- 📱 **Responsive Dashboard** - Track application status and history
- 📄 **Easy Application** - Submit applications through intuitive forms
- 🔔 **Application Feedback** - View evaluation notes for accepted/rejected applications
- 👤 **Profile Management** - Update personal information and credentials

### Technical Highlights
- 🎨 **Modern UI/UX** - Premium design with card-based layouts and smooth animations
- 🌐 **SPA Experience** - Fast, seamless navigation powered by Inertia.js
- 🔐 **Authentication & Authorization** - Secure user authentication with role-based access
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎯 **Type Safety** - TypeScript for robust frontend development
- 🚄 **Fast Development** - Hot module replacement with Vite

## 🛠️ Technology Stack

### Backend
- **Laravel 11.x** - PHP framework for web artisans
- **MySQL/SQLite** - Relational database
- **Inertia.js** - Modern monolith approach

### Frontend
- **React 18.x** - UI library
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **Headless UI** - Accessible UI components
- **Vite** - Next-generation frontend tooling

### Development Tools
- **Composer** - PHP dependency management
- **NPM** - Node package manager
- **Git** - Version control

## 📦 Installation

### Prerequisites
- PHP >= 8.2
- Composer
- Node.js >= 18.x
- NPM or Yarn
- MySQL or SQLite

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd Careers
```

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node dependencies**
```bash
npm install
```

4. **Environment Configuration**
```bash
cp .env.example .env
php artisan key:generate
```

5. **Configure Database**
Edit `.env` file and set your database credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=careers
DB_USERNAME=root
DB_PASSWORD=
```

6. **Run Migrations**
```bash
php artisan migrate
```

7. **Seed Database (Optional)**
```bash
php artisan db:seed
```

8. **Build Frontend Assets**
```bash
npm run build
```

For development with hot reload:
```bash
npm run dev
```

9. **Start Development Server**
```bash
php artisan serve
```

Visit `http://localhost:8000` in your browser.

## 🗂️ Project Structure

```
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       ├── Admin/          # Admin panel controllers
│   │       └── Public/         # Public-facing controllers
│   └── Models/                 # Eloquent models
├── database/
│   ├── migrations/             # Database migrations (Git ignored)
│   └── seeders/                # Database seeders (Git ignored)
├── resources/
│   └── js/
│       ├── Components/         # Reusable React components
│       ├── Layouts/            # Layout components
│       └── Pages/              # Inertia pages
│           ├── Admin/          # Admin pages
│           ├── Auth/           # Authentication pages
│           └── Public/         # Public pages
├── routes/
│   └── web.php                 # Application routes
└── public/
    └── build/                  # Compiled assets (Git ignored)
```

## 🎯 Key Models

- **User** - Application users (admins, applicants)
- **Company** - Companies posting jobs
- **JobCategory** - Job categories (e.g., IT, Marketing)
- **JobType** - Employment types (e.g., Full-time, Part-time)
- **Job** - Job listings
- **JobApplication** - Submitted applications
- **Applicant** - Applicant profiles
- **FormTemplate** - Custom application form templates

## 🚀 Deployment

### Building for Production

1. **Optimize Composer autoload**
```bash
composer install --optimize-autoloader --no-dev
```

2. **Build frontend assets**
```bash
npm run build
```

3. **Cache configuration**
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

4. **Set proper permissions**
```bash
chmod -R 775 storage bootstrap/cache
```

### Environment Variables

Important environment variables for production:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com
```

## 👨‍💻 Development

### Code Standards
- Follow PSR-12 for PHP code
- Use TypeScript for all new React components
- Maintain consistent component structure
- Write meaningful commit messages

### Running Tests
```bash
php artisan test
```

## 📝 License

This project is proprietary software. All rights reserved.

## 🤝 Contributing

This is a private project. Contact the repository owner for contribution guidelines.

## 📧 Contact

For questions or support, please contact the development team.

---

Built with ❤️ using Laravel, React, and Inertia.js
