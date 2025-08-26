import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://grnizeutisgjqauypbgm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdybml6ZXV0aXNnanFhdXlwYmdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMzY0NjcsImV4cCI6MjA3MTgxMjQ2N30.BBRPt8kMBYIBQnjq9n7N9rBpqhgs6BXPYOQ0teGLNkY'

export const supabase = createClient(supabaseUrl, supabaseKey)
