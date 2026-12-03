import thunder from "../assets/Thunder.svg";
import star from "../assets/star.svg";
import bestseller from "../assets/bestseller_badge.svg";

const ProductCard = ({product, showCartButton = true, liked, onWishlistToggle}) => {
  return (
    <>
      <div className="product_card" key={product.id}>
        <div className="product_card_top">
          <span className="product_discount">{product.discount}% off</span>

          <div className="product_actions">
            <button
              type="button"
              className="product_action_btn"
              aria-label="product wishlist"
              onClick={onWishlistToggle}
            >
              <i className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            </button>

            {product.isExpress && (
              <button
                type="button"
                className="product_action_btn"
                aria-label="express delivery"
              >
                <img
                  src={thunder}
                  alt="Express delivery"
                  className="action_icon_thunder"
                />
              </button>
            )}
          </div>
        </div>

        <div className="product_image_box">
          <img
            src={product.image}
            alt={product.name}
            className="product_image"
          />
        </div>

        <div className="product_details">
          <h3 className="product_title">{product.name}</h3>
          <p className="product_weight">{product.weight}</p>

          <div className="product_rating_row">
            <div className="product_rating">
              <img src={star} alt="Rating" />
              <span>{product.rating}</span>

              <span className="rating_count">
                ({product.ratingCount} ratings)
              </span>
            </div>

            {product.showUnitLeft && (
              <span  className="product_units">
                {product.unitsLeft} units Left
              </span>
            )}
          </div>

          <div className="product_pricing">
            <div className="product_prices">
              <del className="product_mrp">{product.mrp}</del>

              <div className="product_price_row">
                <span className="product_current_price">{product.price}</span>

                <span className="product_savings">Save {product.savings}</span>
              </div>
            </div>
          </div>

          <div className="product_bestseller">
            <img src={bestseller} alt="Bestseller badge" />
            <span>Bestseller</span>
          </div>

          {showCartButton && (

            <a href="/cart" className="add_to_cart_btn">
              Add To Cart
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductCard;
