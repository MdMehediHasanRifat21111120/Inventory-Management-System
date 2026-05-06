import { supabase } from "@/lib/supabaseClient";
import { updateProduct } from "@/actions/products/update/updateAction";

export default async function UpdateProduct({ params }) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id",id)
    .single();

  if (error) {
    return <p>Error loading product</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Edit Product</h1>

      <form action={updateProduct} className="space-y-3">
        <input type="hidden" name="id" defaultValue={data.id} />

        <input
          name="name"
          defaultValue={data.name}
          className="border p-2 w-full"
        />

        <input
          name="price"
          defaultValue={data.price}
          type="number"
          className="border p-2 w-full"
        />

        <input
          name="quantity"
          defaultValue={data.quantity}
          type="number"
          className="border p-2 w-full"
        />

        <input
          name="description"
          defaultValue={data.description}
          className="border p-2 w-full"
        />

        <input
          name="image_url"
          defaultValue={data.image_url}
          className="border p-2 w-full"
        />

        <input
          name="category_id"
          defaultValue={data.category_id}
          className="border p-2 w-full"
        />

        <button type="submit" className="border px-4 py-2">
          Update Product
        </button>
      </form>
    </div>
  );
}
