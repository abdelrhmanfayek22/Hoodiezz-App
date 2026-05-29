import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://clmusvupqhbvcrlxwwxd.supabase.co';
const supabaseAnonKey = 'sb_publishable_Ji9Nr-0MNWuPhMewPcQyHw_4DRZcYHG';

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
);