import { CartPath } from "../components/ProductPath";

const Cart = () => {
  return (
    <>
      <CartPath />

      <main>
        <div className="cart_container">
          <h2 className="cart_title">Cart</h2>

          <div className="purchase_btn">
            <button type="button">You are saving ₹449 on this purchase</button>
          </div>

          <div className="cart_layout">
            <div className="cart_left">
                
            </div>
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
