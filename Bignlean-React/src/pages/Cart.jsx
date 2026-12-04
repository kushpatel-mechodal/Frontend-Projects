import { useState } from "react";
import { Link } from "react-router-dom";
import { CartPath } from "../components/ProductPath";
import product_1 from "../assets/product_1.png";

const Cart = () => {
  const suggestedProducts = [1, 2, 3];
  const [quentity, setQuentity] = useState([1, 1, 1]);

  const handleQuentity = (index, value) => {
    const updated = [...quentity];

    updated[index] += value;

    if (updated[index] < 1) {
      updated[index] = 1;
    }

    setQuentity(updated);
  };

  return (
    <>
      <CartPath />

      <main>
        <div className="container">
          <h2 className="cart_title">Cart</h2>

          <div className="purchase_btn">
            <button type="button">You are saving ₹449 on this purchase</button>
          </div>

          <div className="cart_layout">
            <div className="cart_left">
              <div className="cart_items">
                <div className="cart_item">
                  <div className="cart_product_image">
                    <img src={product_1} alt="MuscleTech NitroTech" />
                  </div>

                  <div className="cart_product_details">
                    <h3>
                      MuscleTech NitroTech 100% Whey Gold Performance Series
                    </h3>
                    <p className="cart_product_weight">3 Kg - Unflavoured</p>

                    <div className="cart_product_price">
                      <del>₹3,999.00</del>
                      <strong>₹{quentity[0] * 3449}</strong>
                      <span>Save ₹299</span>
                    </div>

                    <div className="cart_quantity">
                      <button
                        type="button"
                        onClick={() => handleQuentity(0, -1)}
                      >
                        −
                      </button>
                      <span>{quentity[0]}</span>
                      <button
                        type="button"
                        onClick={() => handleQuentity(0, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button className="cart_delete_btn" type="button">
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>

                <div className="cart_item">
                  <div className="cart_product_image">
                    <img src={product_1} alt="MuscleTech NitroTech" />
                  </div>

                  <div className="cart_product_details">
                    <h3>
                      MuscleTech NitroTech 100% Whey Gold Performance Series
                    </h3>
                    <p className="cart_product_weight">3 Kg - Unflavoured</p>

                    <div className="cart_product_price">
                      <del>₹3,999.00</del>
                      <strong>₹{quentity[1] * 3449}</strong>
                      <span>Save ₹299</span>
                    </div>

                    <div className="cart_quantity">
                      <button
                        type="button"
                        onClick={() => handleQuentity(1, -1)}
                      >
                        −
                      </button>
                      <span>{quentity[1]}</span>
                      <button
                        type="button"
                        onClick={() => handleQuentity(1, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button className="cart_delete_btn" type="button">
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>

                <div className="cart_item">
                  <div className="cart_product_image">
                    <img src={product_1} alt="MuscleTech NitroTech" />
                  </div>

                  <div className="cart_product_details">
                    <h3>
                      MuscleTech NitroTech 100% Whey Gold Performance Series
                    </h3>
                    <p className="cart_product_weight">3 Kg - Unflavoured</p>

                    <div className="cart_product_price">
                      <del>₹3,999.00</del>
                      <strong>₹{quentity[2] * 3449}</strong>
                      <span>Save ₹299</span>
                    </div>

                    <div className="cart_quantity">
                      <button
                        type="button"
                        onClick={() => handleQuentity(2, -1)}
                      >
                        −
                      </button>
                      <span>{quentity[2]}</span>
                      <button
                        type="button"
                        onClick={() => handleQuentity(2, 1)}
                      >
                        +
                      </button>
                    </div>
                    <Link to="/compare" className="compare_btn">
                      Compare
                    </Link>
                  </div>
                  <button className="cart_delete_btn" type="button">
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="cart_right">
              <div className="cart_cash">
                <label>
                  <input type="checkbox" />
                  Use 22 Bignlean cash for this order
                </label>
              </div>

              <div className="cart_coupen">
                <p>Apply coupon code </p>
                <input type="text" placeholder="Enter Code" />
              </div>

              <div className="order_details">
                <h3>Order Detail (3 items)</h3>
                <div className="order_now">
                  <span>Cart Total</span>
                  <span>₹8,597</span>
                </div>

                <div className="order_now">
                  <span>Coupon Savings</span>
                  <span>-</span>
                </div>

                <div className="order_now">
                  <span>Shipping Charges</span>
                  <span>Free</span>
                </div>

                <div className="order_now">
                  <span>Loyalty Savings</span>
                  <span>-₹57</span>
                </div>

                <div className="order_now">
                  <span>Total Discount</span>
                  <span>-₹700</span>
                </div>

                <div className="order_now">
                  <span>Amount Payable</span>
                  <span>₹7,347</span>
                </div>
              </div>

              <div className="cart_checkout">
                <div className="cashback_info">
                  You earn 🪙 22 Bignlean cash on this order
                </div>

                <button type="button">Proceed to Checkout</button>
              </div>
            </div>
          </div>

          <div className="cart_bottom_layout">
            <section className="suggested_products">
              <h2>Suggested Products</h2>

              <div className="suggested_product_grid">
                {suggestedProducts.map((item) => (
                  <div className="suggested_product_wrapper" key={item}>
                    <div className="suggested_product_card">
                      <div className="suggested_product_image">
                        <img src={product_1} alt="Rule1 Fish Oil Softgels" />
                      </div>

                      <div className="suggested_product_details">
                        <h3>Rule1 Fish Oil Softgels</h3>
                        <p>100g</p>

                        <div className="suggested_product_price">
                          <del>₹3,999.00</del>
                          <strong>₹3,449.00</strong>
                          <span>Save ₹299</span>
                        </div>

                        <button type="button">+ Add</button>
                      </div>

                      <button className="suggested_delete_btn" type="button">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>

                    <p className="suggested_product_note">
                      Assured Quality | FSSAI Approved | 100% Authenticity
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="shipping_section">
              <h3>Shipping to</h3>

              <div className="shipping_address">
                <div className="shipping_radio">
                  <input type="radio" name="shipping_address" defaultChecked />
                </div>

                <div className="shipping_address_details">
                  <h4>Home</h4>
                  <p>
                    2nd Floor Room no 8, Sai niwas C.H.S Near T.M.C. Office,
                    Majiwada, Thane W
                  </p>
                </div>

                <button className="shipping_edit_btn" type="button">
                  <i className="fa-solid fa-pen"></i>
                </button>
              </div>

              <div className="shipping_address">
                <div className="shipping_radio">
                  <input type="radio" name="shipping_address" />
                </div>

                <div className="shipping_address_details">
                  <h4>Work</h4>
                  <p>
                    2nd Floor Room no 8, Sai niwas C.H.S Near T.M.C. Office,
                    Majiwada, Thane W
                  </p>
                </div>

                <button className="shipping_edit_btn" type="button">
                  <i className="fa-solid fa-pen"></i>
                </button>
              </div>

              <button className="add_address_btn" type="button">
                + Add Address
              </button>
            </section>
          </div>

          <hr className="bottom_divider cart_divider" />

          <div className="brand_content">
            <p>
              Bignlean.com is the only online & offline supplement store in
              India that can truly guarantee authenticity. Bignlean.com has been
              in the health and fitness industry for several years. We have been
              supplying nutritional products such as weight loss supplements,
              protein weight loss supplements, dietary products, and much more.
              With over a huge population of happy customers, we aim to spread
              the joy of good health among others. Our online supplement store
              is your ultimate destination for getting all the desired health
              and fitness products. From protein powder, fat burners, to organic
              whey protein we supply it all! Top quality products, great
              customer support, competitive rates, attractive offers, all under
              a single roof – Bignlean.com. We work hard to make you reach your
              goals our products along with you following proper diet and
              exercise. We are available to guide you at every step of shopping
              the supplements.
            </p>
            <p>
              Whether it’s your first step towards the fitness goal or you are
              an existing professional, we can help. We have a vast range of
              health supplements categorized as per their qualities in our
              online shop. Happy Shopping.
            </p>
          </div>
        </div>
      </main>
    </>
  );
};
export default Cart;
