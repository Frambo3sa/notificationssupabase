// src/services/userService.js
import { supabase } from "../../supabase";
import { registerForPushNotificationsAsync } from "./notifications";

// -------------------------------------------------------------------
// REGISTRO
// -------------------------------------------------------------------
export async function registerUser({ name, email, pass }) {
  // obtém token expo do dispositivo
  const expo_token = await registerForPushNotificationsAsync();

  const { data, error } = await supabase
    .from("users")
    .insert([{ name, email, pass, expo_token }])
    .select()
    .single();

  if (error) {
    console.log("Erro supabase register:", error);
    throw error;
  }

  return data;
}

// -------------------------------------------------------------------
// LOGIN
// -------------------------------------------------------------------
export async function loginUser(email, pass) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .eq("pass", pass)
    .maybeSingle();

  if (error) {
    console.log("Erro supabase login:", error);
    throw error;
  }

  return data;
}

// -------------------------------------------------------------------
// Lista de usuários
// -------------------------------------------------------------------
export async function getAllUsers() {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.log("Erro supabase getAllUsers:", error);
    throw error;
  }

  return data;
}
