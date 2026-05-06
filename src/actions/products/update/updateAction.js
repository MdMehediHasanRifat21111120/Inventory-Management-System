'use server';
import { supabase } from "@/lib/supabaseClient";
import { revalidatePath } from "next/cache";

export async function updateProduct(formData) {
  const id = formData.get('id');
  const name = formData.get("name");
  const price = Number(formData.get("price"));
  const quantity = Number(formData.get("quantity"));
  const description = formData.get("description");
  const image_url = formData.get("image_url");
  const category_id = Number(formData.get("category_id"));

  if (!id || !name || !price || !quantity || !category_id || !image_url)
    throw new Error("Something missing...");
  const { data, error } = await supabase
    .from("products")
    .update({
      name,
      price,
      quantity,
      description,
      image_url,
      category_id,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/products");
}
