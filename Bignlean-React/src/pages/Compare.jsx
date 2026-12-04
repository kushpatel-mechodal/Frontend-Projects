import { ComparePath } from "../components/ProductPath.jsx";
import product_1 from "../assets/product_1.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import search from "../assets/search.svg";
import star from "../assets/star.svg";
const Compare = () => {
  return (
    <>
      <ComparePath />

      <main>
        <div className="container">
          <h2 className="compare_title">Comparison</h2>

          <div className="compare_products">
            <div className="compare_product">
              <div className="compare_product_image">
                <button type="button" className="compare_remove_btn">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
                <img src={product_1} alt="product 1 image" />
              </div>

              <div className="compare_content">
                <h3>Muscletech NitroTech 100% Whey Gold Performance Series</h3>
                <p>2kg Cafe Mocha</p>
              </div>
            </div>

            <div className="compare_product">
              <div className="compare_product_image">
                <button type="button" className="compare_remove_btn">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
                <img src={product_1} alt="Product 2" />
              </div>

              <div className="compare_content">
                <h3>Muscletech NitroTech 100% Whey Gold Performance Series</h3>
                <p>2kg Cafe Mocha</p>
              </div>
            </div>
          </div>

          <hr className="bottom_divider cart_divider" />

          <div className="compare_table">
            <table>
              <tbody>
                <tr>
                  <td>Protein</td>
                  <td>24g</td>
                  <td>24g</td>
                </tr>
                <tr>
                  <td>BCAA</td>
                  <td>5.5g</td>
                  <td>5.5g</td>
                </tr>
                <tr>
                  <td>Glutamic Acid</td>
                  <td>5g</td>
                  <td>5g</td>
                </tr>
                <tr>
                  <td>Kcal</td>
                  <td>117</td>
                  <td>117</td>
                </tr>
                <tr>
                  <td>Protein % per serving </td>
                  <td>79.0</td>
                  <td>79.0</td>
                </tr>
                <tr>
                  <td>Brand</td>
                  <td>Muscletech</td>
                  <td>Muscletech</td>
                </tr>
                <tr>
                  <td>Size</td>
                  <td>2kg</td>
                  <td>2kg</td>
                </tr>
                <tr>
                  <td>Ratings</td>
                  <td>
                    <i class="fa-solid fa-star"></i>
                    <strong> 4.4</strong>
                    <span> (1,235 Reviews)</span>
                  </td>
                  <td>
                    <i class="fa-solid fa-star"></i>
                    <strong> 4.4</strong>
                    <span> (1,235 Reviews)</span>
                  </td>
                </tr>
                <tr>
                  <td>Veg/Non Veg</td>
                  <td>Veg</td>
                  <td>Veg</td>
                </tr>
                <tr>
                  <td>Price</td>
                  <td className="compare_price">₹3,449.00</td>
                  <td className="compare_price">₹3,449.00</td>
                </tr>
                <tr>
                  <td></td>
                  <td>
                    <button
                      type="button"
                      className="add_to_cart_btn second_cart_btn"
                    >
                      Add to Cart
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="add_to_cart_btn second_cart_btn"
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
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
export default Compare;
