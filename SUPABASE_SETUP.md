# Supabase Setup Guide for Cinestroke

This guide explains how to set up Supabase for the Cinestroke project and use the provided queries.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project" and fill in the details:
   - **Project Name**: Cinestroke (or your preferred name)
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your location
4. Click "Create new project" and wait for it to initialize

## Step 2: Create Database Tables

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the entire contents of `SUPABASE_SCHEMA.sql`
4. Click "Run" to execute all queries
5. Verify that all tables were created successfully

### Tables Created:
- **viral_content** - Portfolio and media content
- **site_visits** - Analytics and visitor tracking
- **user_feedback** - Contact form submissions

## Step 3: Get Your Credentials

1. Go to **Settings** → **API**
2. Copy your:
   - **Project URL**: Used as `VITE_SUPABASE_URL`
   - **Anon Public Key**: Used as `VITE_SUPABASE_ANON_KEY`
3. Add these to your `.env` file

## Step 4: Using the Queries

All queries are in `/src/lib/supabaseQueries.ts`

### Import Queries in Components:

```typescript
import { 
  fetchAllViralContent,
  addUserFeedback,
  fetchTodayVisits,
  // ... other queries
} from '../lib/supabaseQueries';
```

## Available Query Functions

### Viral Content Queries
- `fetchAllViralContent()` - Get all content
- `fetchViralContentByCategory(category)` - Filter by category
- `fetchViralContentById(id)` - Get single content item
- `addViralContent(content)` - Add new content (admin only)
- `updateViralContent(id, updates)` - Update content (admin only)
- `deleteViralContent(id)` - Delete content (admin only)

### Analytics Queries (Site Visits)
- `fetchAllSiteVisits()` - Get all visits
- `fetchTodayVisits()` - Get today's visits
- `fetchLast7DaysVisits()` - Last week's data
- `fetchLast30DaysVisits()` - Last month's data
- `addSiteVisit(visit)` - Record new visit
- `getUniqueVisitCount()` - Total unique visits

### Feedback Queries
- `fetchAllUserFeedback()` - Get all feedback
- `fetchApprovedUserFeedback()` - Only approved feedback
- `fetchPendingUserFeedback()` - Unapproved feedback (admin)
- `fetchUserFeedbackById(id)` - Get single feedback
- `addUserFeedback(feedback)` - Submit contact form
- `updateFeedbackApprovalStatus(id, isApproved)` - Approve/reject (admin)
- `deleteUserFeedback(id)` - Delete feedback (admin)
- `getTotalFeedbackCount()` - Total submissions
- `getPendingFeedbackCount()` - Pending approvals

### Dashboard Query
- `getDashboardData()` - Get all dashboard stats at once

## Usage Examples

### 1. Fetch All Portfolio Content
```typescript
import { fetchAllViralContent } from '../lib/supabaseQueries';

useEffect(() => {
  const loadContent = async () => {
    const content = await fetchAllViralContent();
    setContent(content);
  };
  loadContent();
}, []);
```

### 2. Add Contact Form Feedback
```typescript
import { addUserFeedback } from '../lib/supabaseQueries';

const handleSubmit = async (formData) => {
  try {
    const result = await addUserFeedback({
      name: formData.name,
      email: formData.email,
      message: formData.message
    });
    console.log('Feedback submitted:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### 3. Track Site Visit
```typescript
import { addSiteVisit } from '../lib/supabaseQueries';

useEffect(() => {
  const recordVisit = async () => {
    await addSiteVisit({
      user_agent: navigator.userAgent,
      language: navigator.language
    });
  };
  recordVisit();
}, []);
```

### 4. Admin Panel Analytics
```typescript
import { getDashboardData } from '../lib/supabaseQueries';

const loadDashboard = async () => {
  const data = await getDashboardData();
  console.log('Total visits:', data.visitCount);
  console.log('Pending feedback:', data.pendingFeedbackCount);
  console.log('Recent content:', data.recentContent);
};
```

## Setting Up Admin Authentication

The project uses Firebase for authentication. Admins are controlled via a custom claims system:

1. Set up Firebase project (if not done already)
2. Add admin users in Firebase Console
3. Implement custom claims for admin privileges

See `src/context/AuthContext.tsx` for authentication setup.

## RLS (Row Level Security) Policies

By default, the schema enables RLS with these policies:

- **viral_content**: Everyone can read, only admins can create/update/delete
- **site_visits**: Everyone can read/insert
- **user_feedback**: Everyone can see approved feedback, admins see all

Adjust policies in `SUPABASE_SCHEMA.sql` if needed.

## Database Backups

To back up your data:
1. Go to **Settings** → **Backups**
2. Create manual backup or enable automatic backups
3. Download backups from the dashboard

## Troubleshooting

### "Missing Supabase Environment Variables"
- Ensure `.env` file has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after adding environment variables

### Queries returning empty arrays
- Check that tables exist in Supabase SQL Editor
- Verify data was inserted correctly
- Check RLS policies aren't blocking queries

### CORS errors
- Verify domain is allowed in Supabase Settings → API
- Add your domain to the CORS whitelist

## Performance Tips

1. Use specific queries instead of fetching all data
2. Add filters and limits to large queries
3. Use `.limit(n)` for pagination
4. Monitor query performance in Supabase dashboard

## Security Best Practices

1. Never expose your admin/service role key in client-side code
2. Use RLS policies to control data access
3. Validate all user input on the backend
4. Keep sensitive data (like admin status) in Supabase profiles
5. Use Supabase Auth for proper authentication

## Next Steps

1. Run `npm run dev` to start the app
2. Open the admin panel and test content upload
3. Submit test feedback from contact form
4. Check analytics in admin dashboard
5. Deploy to production when ready

## Support

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Community](https://supabase.com/community)
- Project repository for additional help
