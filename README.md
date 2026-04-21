# BlogCraft - Modern Blogging Platform

![React](https://img.shields.io/badge/React-18.0%2B-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.0%2B-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0%2B-green)
![MDX](https://img.shields.io/badge/MDX-Supported-purple)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Stars](https://img.shields.io/github/stars/nandinimahi04/Blog-app?style=social)
![Forks](https://img.shields.io/github/forks/nandinimahi04/Blog-app?style=social)

## Overview

BlogCraft is a modern, feature-rich blogging platform that empowers content creators with powerful writing tools, seamless publishing workflows, and engaging reader experiences. Built with cutting-edge web technologies, it provides everything needed to create, manage, and monetize professional blogs.

## Features

### For Writers & Content Creators
- **Rich Text Editor**: Advanced WYSIWYG editor with markdown support
- **MDX Support**: Write interactive posts with React components
- **Draft Management**: Save drafts and schedule posts for publishing
- **Media Library**: Organize and manage images, videos, and documents
- **SEO Tools**: Built-in SEO optimization and meta tag management
- **Analytics Dashboard**: Track readership, engagement, and performance
- **Collaboration**: Multi-author blogs with role-based permissions
- **Comment Management**: Moderate and respond to reader comments

### For Readers
- **Responsive Design**: Perfect reading experience on any device
- **Dark Mode**: Comfortable reading in low-light conditions
- **Search Functionality**: Full-text search across all posts
- **Category Filtering**: Browse posts by categories and tags
- **Bookmark System**: Save favorite posts for later reading
- **Comment System**: Engage with authors and other readers
- **Social Sharing**: Share posts on popular social media platforms
- **Email Notifications**: Subscribe to newsletters and updates

### For Administrators
- **User Management**: Manage authors, editors, and readers
- **Content Moderation**: Review and approve user-generated content
- **Monetization Tools**: Ad management, subscription plans, and donations
- **Customization**: Themes, layouts, and branding options
- **Performance Monitoring**: Site speed, uptime, and error tracking
- **Backup & Recovery**: Automated backups and disaster recovery
- **Multi-language Support**: Internationalization and localization
- **API Access**: RESTful API for third-party integrations

## Tech Stack

### Frontend
- **React 18**: Modern UI framework with hooks and concurrent features
- **TypeScript 5.0**: Type-safe JavaScript development
- **Next.js 13**: Full-stack React framework with App Router
- **TailwindCSS**: Utility-first CSS framework for rapid UI development
- **MDX**: Markdown with JSX support for interactive content
- **Prisma Client**: Type-safe database access
- **React Query**: Server state management and caching
- **Framer Motion**: Smooth animations and transitions

### Backend
- **Node.js 18**: JavaScript runtime for server-side development
- **Next.js API Routes**: Serverless API endpoints
- **TypeScript**: Type-safe backend development
- **MongoDB**: NoSQL database for flexible content storage
- **Prisma**: Modern ORM with type-safe database operations
- **NextAuth.js**: Authentication and session management
- **Cloudinary**: Image and media optimization
- **Resend**: Email delivery service

### Content & Publishing
- **MDX**: Interactive markdown with React components
- **Remark/Rehype**: Markdown processing and transformation
- **Prisma**: Content management and relationships
- **Cloudinary**: Media hosting and optimization
- **Vercel**: Edge caching and global CDN

### DevOps & Deployment
- **Vercel**: Full-stack deployment platform
- **GitHub Actions**: CI/CD pipeline automation
- **Docker**: Containerization for development
- **Environment Variables**: Secure configuration management
- **SSL/TLS**: Secure HTTPS connections

## Project Structure

```
blogcraft/
|-- app/                        # Next.js app directory
|   |-- (auth)/                # Authentication pages
|   |-- (blog)/                # Blog post pages
|   |-- (dashboard)/           # Admin dashboard
|   |-- api/                   # API routes
|   |   |-- auth/             # Authentication endpoints
|   |   |-- posts/            # Blog post CRUD
|   |   |-- users/            # User management
|   |   |-- comments/         # Comment system
|   |-- components/            # React components
|   |   |-- ui/               # Reusable UI components
|   |   |-- forms/            # Form components
|   |   |-- editor/           # Rich text editor
|   |   |-- layout/           # Layout components
|   |-- lib/                   # Utility libraries
|   |   |-- prisma.ts         # Prisma client
|   |   |-- auth.ts           # NextAuth configuration
|   |   |-- utils.ts          # Helper functions
|   |-- styles/                # Global styles
|   |-- types/                 # TypeScript types
|   |-- hooks/                 # Custom React hooks
|   |-- content/               # Static content and docs
|-- prisma/                    # Database schema
|   |-- schema.prisma         # Database model
|   |-- migrations/           # Database migrations
|   |-- seed.ts              # Database seeding
|-- public/                    # Public assets
|   |-- images/              # Static images
|   |-- icons/               # Favicon and icons
|-- components.json            # Shadcn/ui configuration
|-- tailwind.config.ts         # TailwindCSS configuration
|-- next.config.js             # Next.js configuration
|-- docker-compose.yml         # Docker configuration
|-- .github/workflows/         # GitHub Actions
|-- .gitignore
|-- README.md
|-- LICENSE
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB 6+ (or MongoDB Atlas)
- GitHub account for OAuth

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nandinimahi04/Blog-app.git
   cd Blog-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   # Database
   DATABASE_URL="mongodb://localhost:27017/blogcraft"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   
   # OAuth Providers
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
   CLOUDINARY_API_KEY="your-cloudinary-api-key"
   CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
   
   # Email
   RESEND_API_KEY="your-resend-api-key"
   ```

4. **Set up database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run database migrations
   npx prisma migrate dev --name init
   
   # Seed database with sample data
   npx prisma db seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Setup

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Environment Variables

### Required Variables
```env
# Database
DATABASE_URL="mongodb://localhost:27017/blogcraft"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OAuth Providers (at least one required)
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Media Storage
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

# Email Service
RESEND_API_KEY="your-resend-api-key"
```

### Optional Variables
```env
# Analytics
GOOGLE_ANALYTICS_ID="your-ga-tracking-id"

# Social Media
TWITTER_HANDLE="your-twitter-handle"
FACEBOOK_URL="https://facebook.com/your-page"

# Monetization
STRIPE_PUBLIC_KEY="your-stripe-publishable-key"
STRIPE_SECRET_KEY="your-stripe-secret-key"

# Performance
REDIS_URL="redis://localhost:6379"
```

## API Documentation

### Authentication Endpoints
```http
GET /api/auth/signin
POST /api/auth/signout
GET /api/auth/session
```

### Blog Posts Endpoints
```http
GET /api/posts
GET /api/posts/[id]
POST /api/posts
PUT /api/posts/[id]
DELETE /api/posts/[id]
GET /api/posts/slug/[slug]
```

### Comments Endpoints
```http
GET /api/posts/[postId]/comments
POST /api/posts/[postId]/comments
PUT /api/comments/[id]
DELETE /api/comments/[id]
```

### Users Endpoints
```http
GET /api/users
GET /api/users/[id]
PUT /api/users/[id]
GET /api/users/[id]/posts
```

## Features in Detail

### Rich Text Editor
- **Markdown Support**: Write in markdown with live preview
- **MDX Integration**: Use React components in your posts
- **Syntax Highlighting**: Code blocks with language-specific highlighting
- **Image Upload**: Drag-and-drop image uploads with optimization
- **Table of Contents**: Auto-generated navigation for long posts
- **Word Count**: Real-time word and character counting
- **Auto-save**: Prevent data loss with automatic saving

### SEO Optimization
- **Meta Tags**: Automatic generation of meta descriptions and titles
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD for search engines
- **Sitemap Generation**: Automatic sitemap creation
- **Robots.txt**: Search engine crawling instructions
- **Canonical URLs**: Prevent duplicate content issues
- **Image Alt Text**: SEO-friendly image descriptions

### Analytics & Insights
- **Page Views**: Track post popularity and readership
- **Engagement Metrics**: Comments, shares, and time on page
- **Traffic Sources**: Understand where readers come from
- **Popular Content**: Identify top-performing posts
- **Reader Demographics**: Geographic and device analytics
- **Search Analytics**: Track search terms and keywords
- **Conversion Tracking**: Newsletter signups and conversions

### Comment System
- **Threaded Comments**: Nested replies and discussions
- **Moderation Tools**: Approve, edit, or delete comments
- **Spam Protection**: Automatic spam filtering
- **Email Notifications**: Notify authors of new comments
- **Rich Text**: Allow formatting in comments
- **User Profiles**: Display author information
- **Social Login**: Comment with social media accounts

## Testing

```bash
# Run unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run linting
npm run lint

# Type checking
npm run type-check
```

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod

# Add environment variables in Vercel dashboard
```

### Docker Deployment
```bash
# Build production image
docker build -t blogcraft .

# Run with environment variables
docker run -p 3000:3000 --env-file .env.local blogcraft
```

### Manual Deployment
```bash
# Build for production
npm run build

# Start production server
npm start
```

## Performance Optimization

### Frontend Optimization
- **Code Splitting**: Automatic route-based code splitting
- **Image Optimization**: Next.js Image component with lazy loading
- **Font Optimization**: Self-hosted fonts with preload
- **Bundle Analysis**: Webpack Bundle Analyzer integration
- **Cache Strategy**: Effective caching headers and strategies

### Backend Optimization
- **Database Indexing**: Optimized database queries
- **Caching**: Redis caching for frequently accessed data
- **CDN Integration**: Global content delivery network
- **Compression**: Gzip compression for all responses
- **Rate Limiting**: Prevent abuse and ensure stability

## Security Features

### Authentication & Authorization
- **OAuth Integration**: Secure social media authentication
- **Session Management**: Secure session handling
- **Role-based Access**: Granular permissions for different user types
- **Password Security**: Strong password policies and hashing
- **Two-Factor Auth**: Optional 2FA for enhanced security

### Data Protection
- **Input Validation**: Comprehensive input sanitization
- **XSS Protection**: Cross-site scripting prevention
- **CSRF Protection**: Cross-site request forgery prevention
- **SQL Injection Prevention**: Parameterized queries
- **Data Encryption**: Sensitive data encryption at rest

### API Security
- **Rate Limiting**: Prevent API abuse
- **CORS Configuration**: Proper cross-origin resource sharing
- **Environment Variables**: Secure configuration management
- **Security Headers**: HTTP security headers implementation
- **Dependency Updates**: Regular security patch updates

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests for new functionality
5. Run tests: `npm test`
6. Commit changes: `git commit -m 'feat: Add amazing feature'`
7. Push to branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

### Code Quality
- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write meaningful commit messages following conventional commits
- Add comprehensive tests with Jest and React Testing Library
- Update documentation for new features

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Authors

- **Nandini Maheshwaram** - *Initial work* - [nandinimahi04](https://github.com/nandinimahi04)

## Acknowledgments

- Vercel team for excellent Next.js framework
- Prisma team for modern database toolkit
- TailwindCSS team for amazing CSS framework
- MDX team for interactive markdown support
- React community for excellent documentation and tools

## Contact

- **Email**: nandini.mahi@example.com
- **LinkedIn**: [Your LinkedIn Profile]
- **Portfolio**: [Your Portfolio Website]
- **Twitter**: [@your-twitter]

## Live Demo

[Live Demo Link](https://blogcraft-demo.vercel.app)

## Roadmap

### Version 2.0 (Planned)
- **Mobile Apps**: Native iOS and Android applications
- **Podcast Support**: Audio content management and streaming
- **Video Blogging**: Video upload and hosting integration
- **Advanced Analytics**: Machine learning for content recommendations
- **Multi-tenant**: Support for multiple blogs from single installation

### Version 1.5 (In Progress)
- **Newsletter System**: Email newsletter management
- **Guest Blogging**: Guest author management and contributions
- **Content Calendar**: Editorial calendar and scheduling
- **Advanced Search**: Full-text search with filters and facets
- **Theme System**: Customizable themes and templates

## FAQ

### Common Questions

**Q: Can I use my own domain?**
A: Yes! BlogCraft supports custom domains with automatic SSL certificates.

**Q: Is there a limit on the number of posts?**
A: No, you can publish unlimited posts. Storage limits depend on your hosting provider.

**Q: Can I monetize my blog?**
A: Yes, BlogCraft includes built-in monetization tools including ads, subscriptions, and donations.

**Q: Does it support multiple authors?**
A: Yes, you can have multiple authors with different roles and permissions.

---

## Support

If you encounter any issues or have questions:

1. Check our [FAQ](#faq) section
2. Search existing [Issues](https://github.com/nandinimahi04/Blog-app/issues)
3. Create a new issue with detailed information
4. Contact our support team at support@blogcraft.com

---

**BlogCraft - Where Stories Come to Life**

If you find this project helpful, please give it a star!
