import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://ersapuytaftixfvientf.supabase.co'
const supabaseKey = 'sb_publishable_ttWAA4YvxmvhqWA7jQ246Q_-oRwUyAJ'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase