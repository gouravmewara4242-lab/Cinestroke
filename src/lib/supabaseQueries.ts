import { supabase } from './supabase';

// ============================================================================
// VIRAL CONTENT QUERIES
// ============================================================================

interface ViralContent {
  id?: string;
  title: string;
  media_url: string;
  external_link?: string | null;
  category: string;
  created_at?: string;
}

/**
 * Fetch all viral content ordered by newest first
 */
export const fetchAllViralContent = async () => {
  const { data, error } = await supabase
    .from('viral_content')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching viral content:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch viral content by category
 */
export const fetchViralContentByCategory = async (category: string) => {
  const { data, error } = await supabase
    .from('viral_content')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching content by category:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch a single viral content by ID
 */
export const fetchViralContentById = async (id: string) => {
  const { data, error } = await supabase
    .from('viral_content')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching content by ID:', error);
    return null;
  }
  return data;
};

/**
 * Add new viral content
 */
export const addViralContent = async (content: ViralContent) => {
  const { data, error } = await supabase
    .from('viral_content')
    .insert([
      {
        title: content.title,
        media_url: content.media_url,
        external_link: content.external_link || null,
        category: content.category,
      }
    ])
    .select();

  if (error) {
    console.error('Error adding viral content:', error);
    throw new Error(error.message);
  }
  return data?.[0] || null;
};

/**
 * Update viral content
 */
export const updateViralContent = async (id: string, updates: Partial<ViralContent>) => {
  const { data, error } = await supabase
    .from('viral_content')
    .update(updates)
    .eq('id', id)
    .select();

  if (error) {
    console.error('Error updating viral content:', error);
    throw new Error(error.message);
  }
  return data?.[0] || null;
};

/**
 * Delete viral content by ID
 */
export const deleteViralContent = async (id: string) => {
  const { error } = await supabase
    .from('viral_content')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting viral content:', error);
    throw new Error(error.message);
  }
  return true;
};

// ============================================================================
// SITE VISITS / ANALYTICS QUERIES
// ============================================================================

interface SiteVisit {
  id?: string;
  user_agent: string;
  language: string;
  visited_at?: string;
}

/**
 * Fetch all site visits ordered by newest first
 */
export const fetchAllSiteVisits = async () => {
  const { data, error } = await supabase
    .from('site_visits')
    .select('*')
    .order('visited_at', { ascending: false });

  if (error) {
    console.error('Error fetching site visits:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch site visits for today
 */
export const fetchTodayVisits = async () => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('site_visits')
    .select('*')
    .gte('visited_at', startOfDay.toISOString())
    .order('visited_at', { ascending: false });

  if (error) {
    console.error('Error fetching today visits:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch site visits for last 7 days
 */
export const fetchLast7DaysVisits = async () => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const { data, error } = await supabase
    .from('site_visits')
    .select('*')
    .gte('visited_at', sevenDaysAgo.toISOString())
    .order('visited_at', { ascending: false });

  if (error) {
    console.error('Error fetching last 7 days visits:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch site visits for last 30 days
 */
export const fetchLast30DaysVisits = async () => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data, error } = await supabase
    .from('site_visits')
    .select('*')
    .gte('visited_at', thirtyDaysAgo.toISOString())
    .order('visited_at', { ascending: false });

  if (error) {
    console.error('Error fetching last 30 days visits:', error);
    return [];
  }
  return data || [];
};

/**
 * Add new site visit
 */
export const addSiteVisit = async (visit: SiteVisit) => {
  const { data, error } = await supabase
    .from('site_visits')
    .insert([
      {
        user_agent: visit.user_agent,
        language: visit.language,
      }
    ])
    .select();

  if (error) {
    console.error('Error adding site visit:', error);
    throw new Error(error.message);
  }
  return data?.[0] || null;
};

/**
 * Get unique visit count
 */
export const getUniqueVisitCount = async () => {
  const { count, error } = await supabase
    .from('site_visits')
    .select('*', { count: 'exact', head: true });

  if (error) {
    console.error('Error getting visit count:', error);
    return 0;
  }
  return count || 0;
};

// ============================================================================
// USER FEEDBACK / CONTACT QUERIES
// ============================================================================

interface UserFeedback {
  id?: string;
  name: string;
  email: string;
  message: string;
  is_approved?: boolean;
  created_at?: string;
}

/**
 * Fetch all user feedback ordered by newest first
 */
export const fetchAllUserFeedback = async () => {
  const { data, error } = await supabase
    .from('user_feedback')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching user feedback:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch only approved user feedback
 */
export const fetchApprovedUserFeedback = async () => {
  const { data, error } = await supabase
    .from('user_feedback')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching approved feedback:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch pending (unapproved) user feedback
 */
export const fetchPendingUserFeedback = async () => {
  const { data, error } = await supabase
    .from('user_feedback')
    .select('*')
    .eq('is_approved', false)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching pending feedback:', error);
    return [];
  }
  return data || [];
};

/**
 * Fetch a single feedback by ID
 */
export const fetchUserFeedbackById = async (id: string) => {
  const { data, error } = await supabase
    .from('user_feedback')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching feedback by ID:', error);
    return null;
  }
  return data;
};

/**
 * Add new user feedback (from contact form)
 */
export const addUserFeedback = async (feedback: UserFeedback) => {
  const { data, error } = await supabase
    .from('user_feedback')
    .insert([
      {
        name: feedback.name,
        email: feedback.email,
        message: feedback.message,
        is_approved: false, // Default to unapproved
      }
    ])
    .select();

  if (error) {
    console.error('Error adding user feedback:', error);
    throw new Error(error.message);
  }
  return data?.[0] || null;
};

/**
 * Update user feedback approval status
 */
export const updateFeedbackApprovalStatus = async (id: string, isApproved: boolean) => {
  const { data, error } = await supabase
    .from('user_feedback')
    .update({ is_approved: isApproved })
    .eq('id', id)
    .select();

  if (error) {
    console.error('Error updating feedback approval:', error);
    throw new Error(error.message);
  }
  return data?.[0] || null;
};

/**
 * Delete user feedback by ID
 */
export const deleteUserFeedback = async (id: string) => {
  const { error } = await supabase
    .from('user_feedback')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting user feedback:', error);
    throw new Error(error.message);
  }
  return true;
};

/**
 * Get total feedback count
 */
export const getTotalFeedbackCount = async () => {
  const { count, error } = await supabase
    .from('user_feedback')
    .select('*', { count: 'exact', head: true });

  if (error) {
    console.error('Error getting feedback count:', error);
    return 0;
  }
  return count || 0;
};

/**
 * Get pending feedback count
 */
export const getPendingFeedbackCount = async () => {
  const { count, error } = await supabase
    .from('user_feedback')
    .select('*', { count: 'exact', head: true })
    .eq('is_approved', false);

  if (error) {
    console.error('Error getting pending feedback count:', error);
    return 0;
  }
  return count || 0;
};

// ============================================================================
// DASHBOARD ANALYTICS QUERIES
// ============================================================================

/**
 * Get complete dashboard data
 */
export const getDashboardData = async () => {
  try {
    const [
      contentCount,
      visitCount,
      feedbackCount,
      pendingFeedbackCount,
      recentContent,
      recentVisits,
      pendingFeedback
    ] = await Promise.all([
      supabase.from('viral_content').select('*', { count: 'exact', head: true }),
      supabase.from('site_visits').select('*', { count: 'exact', head: true }),
      supabase.from('user_feedback').select('*', { count: 'exact', head: true }),
      supabase.from('user_feedback').select('*', { count: 'exact', head: true }).eq('is_approved', false),
      supabase.from('viral_content').select('*').order('created_at', { ascending: false }).limit(5),
      supabase.from('site_visits').select('*').order('visited_at', { ascending: false }).limit(10),
      supabase.from('user_feedback').select('*').eq('is_approved', false).order('created_at', { ascending: false }).limit(10),
    ]);

    return {
      contentCount: contentCount.count || 0,
      visitCount: visitCount.count || 0,
      feedbackCount: feedbackCount.count || 0,
      pendingFeedbackCount: pendingFeedbackCount.count || 0,
      recentContent: recentContent.data || [],
      recentVisits: recentVisits.data || [],
      pendingFeedback: pendingFeedback.data || [],
    };
  } catch (error) {
    console.error('Error getting dashboard data:', error);
    return {
      contentCount: 0,
      visitCount: 0,
      feedbackCount: 0,
      pendingFeedbackCount: 0,
      recentContent: [],
      recentVisits: [],
      pendingFeedback: [],
    };
  }
};
