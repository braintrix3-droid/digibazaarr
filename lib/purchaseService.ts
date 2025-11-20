import { supabase } from "./supabaseClient";

// Insert a new purchase
export async function addPurchase(userId: string, productName: string, price: number) {
  const { data, error } = await supabase
    .from("purchases")
    .insert([
      { user_id: userId, product_name: productName, price, status: "completed" }
    ])
    .select();

  if (error) {
    console.error("❌ Error adding purchase:", error.message);
    throw error;
  }

  console.log("✅ Purchase added:", data);
  return data;
}

// Fetch all purchases of a user
export async function getUserPurchases(userId: string) {
  const { data, error } = await supabase
    .from("purchases")
    .select("*")
    .eq("user_id", userId)
    .order("purchase_date", { ascending: false });

  if (error) {
    console.error("❌ Error fetching purchases:", error.message);
    throw error;
  }

  return data;
}
