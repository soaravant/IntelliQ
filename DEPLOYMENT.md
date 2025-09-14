# IntelliQ Vercel Deployment Guide

This guide will help you deploy the IntelliQ application to Vercel.

## Quick Start

### 1. Database Setup

You'll need a MySQL database. Here are some recommended providers:

**Option A: PlanetScale (Recommended)**
1. Sign up at [planetscale.com](https://planetscale.com)
2. Create a new database named `intelliq`
3. Import the schema from `database-schema.sql`
4. Get your connection details from the dashboard

**Option B: Railway**
1. Sign up at [railway.app](https://railway.app)
2. Create a new MySQL database
3. Import the schema from `database-schema.sql`
4. Get your connection details from the dashboard

**Option C: Local MySQL (for testing)**
1. Install MySQL locally
2. Create database: `CREATE DATABASE intelliq;`
3. Import schema: `mysql -u root -p intelliq < database-schema.sql`

### 2. Vercel Deployment

1. **Fork this repository** to your GitHub account

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your forked repository

3. **Configure Environment Variables**
   In your Vercel project settings, add these environment variables:
   ```
   DB_HOST=your-database-host
   DB_USER=your-database-username
   DB_PASSWORD=your-database-password
   DB_NAME=intelliq
   NODE_ENV=production
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be available at `https://your-project.vercel.app`

### 3. Testing the Deployment

1. Visit your deployed URL
2. You should see the IntelliQ homepage
3. Click on a questionnaire to test the functionality
4. Check the browser console for any errors

## Troubleshooting

### Common Issues

**Database Connection Errors**
- Verify your environment variables are correct
- Check that your database allows external connections
- Ensure the database name matches exactly

**Build Failures**
- Check the build logs in Vercel dashboard
- Ensure all dependencies are properly installed
- Verify the Node.js version compatibility

**API Endpoints Not Working**
- Check the Vercel function logs
- Verify the API routes are correctly structured
- Test individual endpoints using curl or Postman

### Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | Database host URL | `mysql://user:pass@host:port` |
| `DB_USER` | Database username | `root` |
| `DB_PASSWORD` | Database password | `your-password` |
| `DB_NAME` | Database name | `intelliq` |
| `NODE_ENV` | Environment mode | `production` |

### Database Schema

The application expects the following tables:
- `questionnaires` - Stores questionnaire metadata
- `questions` - Stores individual questions
- `options` - Stores answer options for questions
- `keywords` - Stores questionnaire keywords
- `sessions` - Tracks user sessions
- `answers` - Stores user answers

Import the `database-schema.sql` file to set up these tables.

## Local Development

To run the application locally:

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd IntelliQ
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your-password
   DB_NAME=intelliq
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## Support

If you encounter any issues:
1. Check the Vercel deployment logs
2. Verify your database connection
3. Test the API endpoints individually
4. Check the browser console for frontend errors

For additional help, please refer to the main README.md file.
