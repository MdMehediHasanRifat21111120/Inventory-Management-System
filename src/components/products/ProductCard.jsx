'use client'
import Image from "next/image";
import Link from "next/link";
export function ProductCard({
  id,
  title,
  description,
  quantity,
  price,
  category,
  image_url,
}) {

  const handleUpdate = async()=>{

  }
  return (
    <div className="w-full max-w-sm">
      <div className="shadow-md rounded-xl overflow-hidden flex flex-col h-full">
        {/* Image Section */}
        <div className="w-full h-[220px] flex items-center justify-center p-4">
          <div className="relative w-full h-full">
            <Image
              src={image_url}
              alt={title}
              fill
              quality={[100,75]}
              sizes="(max-width: 640px) 100vw, 200px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex flex-col justify-between grow space-y-3">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">{title}</h2>

            {/* Category */}
            <p className="text-sm">Category: {category}</p>

            {/* Description */}
            <p className="text-sm leading-relaxed">{description}</p>

            {/* Quantity */}
            <p className="text-sm">In stock: {quantity}</p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-sm">Price</p>
              <p className="text-base font-medium">{price}</p>
            </div>
            <Link href={`/products/update/${id}`}>
              <button
                className="px-4 py-2 text-sm border rounded-md"
                onClick={handleUpdate}
              >
                Update
              </button>
            </Link>
            <button className="px-4 py-2 text-sm border rounded-md">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
