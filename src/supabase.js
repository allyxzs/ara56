import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;

// User-scoped sync helpers; the app stays fully usable in local-only mode.
export async function saveStudyProfile(userId, profile) {
  if (!supabase || !userId) return { synced: false };
  const { error } = await supabase.from('study_profiles').upsert({
    user_id: userId,
    exam_name: profile.exam,
    exam_date: profile.date,
    preferences: profile
  });
  if (error) throw error;
  return { synced: true };
}

export async function loadStudyProfile(userId) {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase.from('study_profiles')
    .select('preferences').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  return data?.preferences ?? null;
}
