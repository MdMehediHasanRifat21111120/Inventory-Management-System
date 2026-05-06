'use client'
import { supabase } from "@/lib/supabaseClient";

export default function CreateProduct() {
  const handleCreateProduct = async () => {
    const { data, error } = await supabase.from("products").insert({
      name: "Iphone 17",
      price: 150000,
      quantity: 5,
      category_id: 2,
      description: "Latest version phone",
    });
  };

  return (
    <section>
      <div>
        <p>This is create product page.</p>
        <button onClick={handleCreateProduct}>Create New Product</button>
      </div>
    </section>
  );
}
