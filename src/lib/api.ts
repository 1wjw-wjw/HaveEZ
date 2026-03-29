import { supabase } from './supabase';

export interface Meal {
  id: string;
  user_id: string;
  name: string;
  category: 'breakfast' | 'lunch' | 'dinner';
  description?: string;
  image_url?: string;
  created_at: string;
}

export const fetchMeals = async (category?: string) => {
  let query = supabase.from('meals').select('*').order('created_at', { ascending: false });
  
  if (category) {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as Meal[];
};

export const addMeal = async (meal: Omit<Meal, 'id' | 'created_at' | 'user_id'>) => {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error('User not logged in');

  const { data, error } = await supabase
    .from('meals')
    .insert([{ ...meal, user_id: userData.user.id }])
    .select()
    .single();

  if (error) throw error;
  return data as Meal;
};

export const deleteMeal = async (id: string) => {
  const { error } = await supabase.from('meals').delete().eq('id', id);
  if (error) throw error;
};
