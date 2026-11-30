import ProductCard from "../components/ProductCard.jsx";
import products from "../Products.js";
import { WishlistPath } from "../components/ProductPath.jsx";

const WishList = () => {
  return (
    <>
      <WishlistPath />

      <main>
        <div className="wishlist_container">

          <h2 className="wishlist_title">Wishlist</h2>
          <div className="product_grid">
            {products.slice(4, 8).map((product) => (
              <ProductCard key={product.id} product={product} showCartButton={true} />
            ))}
          </div>          
        </div>
      </main>
    </>
  );
};

export default WishList;
