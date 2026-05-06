import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

export default async function Product({ params }) {
  const { productId } = await params;


  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (error) {
    console.log(error);
    return <p>{error.message}</p>;
  }

  if (!product) {
    return <p>No product found</p>;
  }

  console.log(product);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}
