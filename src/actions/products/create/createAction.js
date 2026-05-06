"use server";

import { supabase } from "@/lib/supabaseClient";

export async function createNewProduct(formData) {
  const name = formData.get("name");
  const price = Number(formData.get("price"));
  const quantity = Number(formData.get("quantity"));
  const description = formData.get("description");
  const image_url = formData.get("image_url");
  const category_id = Number(formData.get("category_id"));

  // validation
  if (!name || !price || !quantity) {
    throw new Error("Name, price, and quantity are required");
  }

  const { data, error } = await supabase
    .from("products")
    .insert([
      {
        name,
        price,
        quantity,
        description,
        image_url,
        category_id,
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}