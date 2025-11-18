import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://brfufvthqfloyxlopkzr.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyZnVmdnRocWZsb3l4bG9wa3pyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyMzg5OTYsImV4cCI6MjA3NzgxNDk5Nn0.-DCm9DOwzDzBBSsFyaQu5FdKiM8hdF4FKMOVvU94aEk";

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
