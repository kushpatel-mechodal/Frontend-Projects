import ProductCard from "../components/ProductCard.jsx";
import products from "../Products.js";
import { WishlistPath } from "../components/ProductPath.jsx";
import { useState } from "react";

const WishList = () => {
  const [liked, setLiked] = useState(products.slice(4, 8).map(() => true));

  const handleLike = (index) => {
    const updated = [...liked]; //spard the state inital valued;
    updated[index] = !updated[index]; //like value true into false and false into true, used for like and dislike wishlist;
    setLiked(updated);
  };

  return (
    <>
      <WishlistPath />

      <main>
        <div className="wishlist_container">
          <h2 className="wishlist_title">Wishlist</h2>
          <div className="product_grid">
            {products.slice(4, 8).map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                showCartButton={true}
                liked={liked[index]}
                onWishlistToggle={() => handleLike(index)}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default WishList;
