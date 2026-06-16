import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://dyldqzoshdzuilplfhqm.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImJlMGY2MTI4LTI5YzMtNGUwYy1hZGYwLTFiNDE2YTI5N2I1NiJ9.eyJwcm9qZWN0SWQiOiJkeWxkcXpvc2hkenVpbHBsZmhxbSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgxNjQxNzgyLCJleHAiOjIwOTcwMDE3ODIsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.Cb4AmHnHIUjF-iJA31SdhE1cpTXNyfQxrcEwK-jFAkg';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };