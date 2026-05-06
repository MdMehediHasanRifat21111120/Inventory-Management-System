import { createNewProduct } from "@/actions/products/create/createAction";

export function CreateProduct() {
  return (
    <div>
      <form action={createNewProduct}>
        <input name="name" placeholder="Enter product name" type="text" 
        required/>
        <br />
        <input type="text" name="price" placeholder="Enter price" 
        required/>
        <br />
        <input type="text" name="quantity" placeholder="Enter Quantity" 
        required/>
        <br />
        <input
          type="text"
          name="description"
          placeholder="Enter product description"
          required
        />
        <br />
        <input type="text" name="image_url" placeholder="Enter image url" 
        required/>
        <br />
        <input type="text" name="category_id" placeholder="Enter Category" 
        required/>
        <br />
        <button type="submit">
            Save product
        </button>
      </form>
    </div>
  );
}
