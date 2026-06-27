# Supabase Queries Quick Reference

## All Available Functions at a Glance

### 📸 VIRAL CONTENT (Portfolio/Media)

```typescript
// Read operations
await fetchAllViralContent()
await fetchViralContentByCategory('motion')
await fetchViralContentById('content-id')

// Write operations (Admin only)
await addViralContent({
  title: 'My Awesome Video',
  media_url: 'https://cloudinary.../video.mp4',
  external_link: 'https://dribbble.com/project',
  category: 'motion'
})

await updateViralContent('content-id', {
  title: 'Updated Title',
  external_link: 'https://new-link.com'
})

await deleteViralContent('content-id')
```

### 📊 SITE VISITS (Analytics/Tracking)

```typescript
// Read operations
await fetchAllSiteVisits()
await fetchTodayVisits()
await fetchLast7DaysVisits()
await fetchLast30DaysVisits()
await getUniqueVisitCount()

// Write operations
await addSiteVisit({
  user_agent: navigator.userAgent,
  language: navigator.language
})
```

### 💬 USER FEEDBACK (Contact Form)

```typescript
// Read operations
await fetchAllUserFeedback()
await fetchApprovedUserFeedback()
await fetchPendingUserFeedback()
await fetchUserFeedbackById('feedback-id')
await getTotalFeedbackCount()
await getPendingFeedbackCount()

// Write operations
await addUserFeedback({
  name: 'John Doe',
  email: 'john@example.com',
  message: 'Great work!'
})

await updateFeedbackApprovalStatus('feedback-id', true)
await deleteUserFeedback('feedback-id')
```

### 📈 DASHBOARD (All-in-One)

```typescript
// Get all dashboard stats at once
const data = await getDashboardData()
// Returns: {
//   contentCount, 
//   visitCount, 
//   feedbackCount, 
//   pendingFeedbackCount,
//   recentContent[], 
//   recentVisits[], 
//   pendingFeedback[]
// }
```

## Database Schema

### viral_content
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| title | VARCHAR(255) | Required |
| media_url | TEXT | Required, Cloudinary URL |
| external_link | TEXT | Optional link |
| category | VARCHAR(50) | motion, ui, design, etc. |
| created_at | TIMESTAMP | Auto-set |
| updated_at | TIMESTAMP | Auto-updated |

### site_visits
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| user_agent | TEXT | Browser info |
| language | VARCHAR(10) | Language code |
| ip_address | INET | Optional |
| visited_at | TIMESTAMP | Auto-set |

### user_feedback
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| name | VARCHAR(255) | Required |
| email | VARCHAR(255) | Required |
| message | TEXT | Required |
| is_approved | BOOLEAN | Default: false |
| created_at | TIMESTAMP | Auto-set |
| updated_at | TIMESTAMP | Auto-updated |

## Common Patterns

### Pattern 1: Load Content on Component Mount
```typescript
useEffect(() => {
  const loadData = async () => {
    const content = await fetchAllViralContent();
    setContent(content);
  };
  loadData();
}, []);
```

### Pattern 2: Handle Form Submission
```typescript
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await addUserFeedback({
      name: formData.name,
      email: formData.email,
      message: formData.message
    });
    alert('Thank you for your feedback!');
  } catch (error) {
    alert('Error submitting feedback');
  }
};
```

### Pattern 3: Track Page Visit
```typescript
useEffect(() => {
  addSiteVisit({
    user_agent: navigator.userAgent,
    language: navigator.language
  });
}, []);
```

### Pattern 4: Admin Dashboard
```typescript
useEffect(() => {
  if (isAdmin) {
    getDashboardData().then(data => {
      setStats(data);
    });
  }
}, [isAdmin]);
```

### Pattern 5: Filtering & Sorting
```typescript
// Category filter
const motionContent = await fetchViralContentByCategory('motion');

// Date range (manual filtering needed)
const recentVisits = await fetchLast7DaysVisits();
```

## Error Handling

All queries throw errors that should be caught:

```typescript
try {
  const content = await addViralContent(data);
} catch (error) {
  console.error('Error:', error.message);
  // Show error to user
}
```

## Performance Considerations

- Use specific queries (e.g., `fetchTodayVisits()` instead of `fetchAllSiteVisits()`)
- Limit results with `.limit(n)` in queries
- Cache data when possible with React state
- Use pagination for large datasets
- Add indexes for frequently queried columns

## Security Notes

✅ **Do:**
- Validate all user input
- Use RLS policies in Supabase
- Keep admin credentials secure
- Use environment variables for keys

❌ **Don't:**
- Expose admin/service keys in client code
- Skip input validation
- Store sensitive data in plaintext
- Ignore RLS policies

## Testing Queries

You can test queries directly in Supabase:
1. Go to SQL Editor in Supabase Dashboard
2. Write and run raw SQL
3. Verify results before using in app

Example:
```sql
SELECT * FROM viral_content ORDER BY created_at DESC;
SELECT COUNT(*) FROM site_visits WHERE visited_at > now() - interval '1 day';
```

## Need Help?

1. Check [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for setup instructions
2. See [supabaseQueries.ts](./src/lib/supabaseQueries.ts) for implementation
3. Review [SUPABASE_SCHEMA.sql](./SUPABASE_SCHEMA.sql) for database structure
