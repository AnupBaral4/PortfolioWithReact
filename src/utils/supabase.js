import { createClient } from '@supabase/supabase-js'

// ⚠️ IMPORTANT: Replace these with your actual Supabase credentials
// You can find these in your Supabase project settings
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper functions for database operations
export const db = {
  // ═══ PRODUCTS ═══
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('display_order', { ascending: true })
    
    if (error) throw error
    return data
  },

  async getProductBySlug(slug) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single()
    
    if (error) throw error
    return data
  },

  // ═══ POSTS ═══
  async getPosts(limit = null) {
    let query = supabase
      .from('posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
    
    if (limit) {
      query = query.limit(limit)
    }
    
    const { data, error } = await query
    
    if (error) throw error
    return data
  },

  async getPostBySlug(slug) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()
    
    if (error) throw error
    return data
  },

  // ═══ ABOUT ═══
  async getAbout() {
    const { data, error } = await supabase
      .from('about')
      .select('*')
      .single()
    
    if (error) throw error
    return data
  },

  // ═══ MESSAGES ═══
  async submitMessage(name, email, message) {
    const { data, error } = await supabase
      .from('messages')
      .insert([
        { name, email, message, read: false }
      ])
      .select()
    
    if (error) throw error
    return data
  }
}
