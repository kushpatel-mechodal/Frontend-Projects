import mark1 from "../assets/mark_1.svg";
import mark2 from "../assets/mark_2.svg";
import mark3 from "../assets/mark_3.svg";
import playstore from "../assets/playstore.png";
import appstore from "../assets/appstore.png";
import paymentOptions from "../assets/payment_option.png";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer_in">
          <div className="footer_main">
            <div className="footer_left">
              <nav className="footer_nav" aria-label="Footer navigation">
                <div className="footer_col">
                  <h4 className="footer_col_title">BignLean</h4>
                  <ul className="footer_list">
                    <li className="footer_link">About Us</li>
                    <li className="footer_link">Contact us</li>
                    <li className="footer_link">Refer & Earn</li>
                    <li className="footer_link">Authenticity Guaranteed</li>
                  </ul>
                </div>

                <div className="footer_col">
                  <h4 className="footer_col_title">Brand</h4>
                  <ul className="footer_list">
                    <li className="footer_link">Muscleblaze</li>
                    <li className="footer_link">Fit Foods</li>
                    <li className="footer_link">BL Vitals</li>
                    <li className="footer_link">Gritzo</li>
                    <li className="footer_link">bGreen</li>
                  </ul>
                </div>

                <div className="footer_col">
                  <h4 className="footer_col_title">Health & Fitness</h4>
                  <ul className="footer_list">
                    <li className="footer_link">Sports Nutrition</li>
                    <li className="footer_link">Vitamins & Supplements</li>
                    <li className="footer_link">Ayurveda & Herbs</li>
                    <li className="footer_link">Health Food & Drinks</li>
                    <li className="footer_link">Fitness</li>
                  </ul>
                </div>

                <div className="footer_col">
                  <h4 className="footer_col_title">Useful Links</h4>
                  <ul className="footer_list">
                    <li className="footer_link">Terms and Conditions</li>
                    <li className="footer_link">Privacy Policy</li>
                  </ul>
                </div>
              </nav>

              <div className="footer_mid">
                <div className="footer_address">
                  <h4 className="footer_mid_title">Store Address</h4>
                  <p className="footer_address_text">
                    Bignlean Store, Ground Floor, E-Wing, Shop no.16 & 17, Lodha
                    Freshia Building, Kalyan Shil Road, Lodha Heaven, Nilje,
                    Dombivali East, Thane, Mumbai 421204
                  </p>
                </div>

                <div className="footer_email">
                  <h4 className="footer_mid_title">EMAIL</h4>
                  <p className="footer_contact_text">
                    <a
                      href="mailto:support@bignlean.com"
                      className="footer_contact_link"
                    >
                      support@bignlean.com
                    </a>
                  </p>
                </div>

                <div className="footer_toll">
                  <div className="footer_mid_title">Toll Free</div>
                  <p className="footer_contact_text">1800 266 1313</p>
                </div>
              </div>
            </div>

            <div className="footer_cards">
              <div className="footer_card">
                <h4 className="footer_card_title">Subscribe</h4>
                <form className="footer_form">
                  <input
                    type="email"
                    className="footer_input"
                    aria-label="Enter your email"
                    placeholder="Enter your email"
                  />

                  <button
                    type="button"
                    className="footer_submit_btn"
                    aria-label="Subscribe"
                  >
                    <i className="fa-solid fa-angle-right"></i>
                  </button>
                </form>

                <p className="footer_sub_note">
                  *Get newsletters and exclusive offers
                </p>

                <div className="footer_badges">
                  <img
                    src={mark1}
                    alt="mark 1 image"
                    className="footer_badge"
                  />
                  <img
                    src={mark2}
                    alt="mark 2 image"
                    className="footer_badge"
                  />
                  <img
                    src={mark3}
                    alt="mark 3 image"
                    className="footer_badge"
                  />
                </div>
              </div>

              <div className="footer_card">
                <h4 className="footer_card_title">Follow Us On</h4>

                <div className="footer_socials">
                  <a
                    href="#"
                    className="footer_social_link"
                    aria-label="Facebook"
                  >
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>

                  <a
                    href="#"
                    className="footer_social_link"
                    aria-label="Instagram"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>

                  <a
                    href="#"
                    className="footer_social_link"
                    aria-label="Linkedin"
                  >
                    <i className="fa-brands fa-linkedin"></i>
                  </a>

                  <a
                    href="#"
                    className="footer_social_link"
                    aria-label="Youtube"
                  >
                    <i className="fa-brands fa-youtube"></i>
                  </a>

                  <a
                    href="#"
                    className="footer_social_link"
                    aria-label="Twitter"
                  >
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </div>

              <div className="footer_card">
                <h4 className="footer_card_title">Download Our App</h4>

                <div className="footer_apps">
                  <a
                    href="#"
                    className="footer_app_link"
                    aria-label="PlayStore"
                  >
                    <img
                      src={playstore}
                      alt="Playstore"
                      className="footer_app_image"
                    />
                  </a>

                  <a href="#" className="footer_app_link" aria-label="AppStore">
                    <img
                      src={appstore}
                      alt="Appstore"
                      className="footer_app_image"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer_bottom">
            <p className="footer_copy">
              Copyright Protected 2017-2023 &copy; Bignlean.com. All Rights
              Reserved.
              <br />
              Powered by Digigoat
            </p>

            <div className="footer_pay_wrap">
              <img
                src={paymentOptions}
                alt="payment options"
                className="footer_pay_image"
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
