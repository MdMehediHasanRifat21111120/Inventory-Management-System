import { CreateProduct } from "@/components/products/create/CreateProduct";
import { ProductCard } from "@/components/products/ProductCard";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";

export default async function Products() {
  const { data, error } = await supabase.from("products").select(`
    id,
    name,
    price,
    quantity,
    description,
    image_url,
    categories (
      category
    )
  `);

  if (error) {
    console.error("Join Error:", error.message);
  } else {
    console.log("Products with Categories:", data);
  }

  return (
    <div>
      <p>This is product page.</p>
      <CreateProduct />
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <Link href={`/products/${item.id}`}>
              <ProductCard
                id={item.id}
                title={item.name}
                description={item.description}
                price={item.price}
                quantity={item.quantity}
                image_url={item.image_url}
                category={item.categories?.category}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
