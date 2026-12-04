// import CheckmarkIcon from "../../assets/images/icons/checkmark.png";
import Product from "./Product";

import type { ProductsInterface } from "../../types/interface";
import type { ProductType } from "../../types/types";
import type { LoadCartType } from "../../types/functions";

interface ProductsGridProps {
  products: ProductsInterface[];
  loadCart: LoadCartType;
}

export default function ProductsGrid({
  products,
  loadCart,
}: ProductsGridProps) {
  return (
    <div className="products-grid">
      {products.map((product: ProductType) => {
        return (
          <Product key={product.id} loadCart={loadCart} product={product} />
        );
      })}
    </div>
  );
}
