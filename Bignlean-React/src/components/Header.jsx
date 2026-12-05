import { useState } from "react";
import logo from "../assets/logo.svg";
import location from "../assets/location.svg";
import search from "../assets/search.svg";
import wishlist from "../assets/love.svg";
import notification from "../assets/notification.svg";
import shopping from "../assets/shopping.svg";
import profile from "../assets/profile.svg";
import brand from "../assets/brand.svg";
import offer from "../assets/offer.svg";
import blog from "../assets/blog.svg";
import support from "../assets/support.svg";
import shop from "../assets/shop.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Blog from "../pages/Blog.jsx";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header_container">
          {/* header left */}
          <div className="header_left">
            <a href="/brand" className="header_logo">
              <img src={logo} alt="Bignlean" />
            </a>

            <div className="header_delivery">
              <img src={location} alt="location image" />
              <span>
                Deliver to - <strong>THANE 400601</strong>
              </span>
            </div>
          </div>

          {/* product search */}
          <form className="header_search">
            <button type="button" aria-label="search">
              <img src={search} alt="" />
            </button>

            <input
              type="search"
              placeholder="Search for Products"
              aria-label="Search for Products"
              onClick={() => setShowSearchDropdown(!showSearchDropdown)}
            />

            {showSearchDropdown && (
              <div className="show_dropdown">
                <h4>History</h4>
                <p>No recent searches</p>
                <hr />
                <h4>Recommanded Categories</h4>
                <p>Sports Nutrition</p>
                <p>Vitamins & Supplements</p>
                <p>Health & Wellness</p>
                <p>Fitness Shopping</p>
                <hr />
                <h4>Trending Products</h4>
                <p>Unmatched Longevity Test</p>
              </div>
            )}
          </form>

          {/* header right */}
          <div className={`header_right ${menuOpen ? "menu_open" : ""} `}>
            <div className="header_actions">
              <Link
                to="/wishlist"
                className="header_action"
                aria-label="Whishlist"
              >
                <img src={wishlist} alt="wishlist" />
              </Link>

              <button
                type="button"
                className="header_action"
                aria-label="notification"
              >
                <img src={notification} alt="notification" />
              </button>

              <button
                type="button"
                className="header_action"
                aria-label="shopping"
              >
                <img src={shopping} alt="shopping" />
              </button>
            </div>

            <div className="header_profile">
              <img
                src={profile}
                alt="User Profile"
                className="header_profile-image"
              />

              <span className="header_profile-name">Pravin D.</span>
            </div>
          </div>

          <button
            type="button"
            className="menu_toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </header>

      {/* category nevigation */}

      <div className={`category_nav ${menuOpen ? "category_nav_open" : ""}`}>
        <nav className="category_name_inner">
          <div className="category_nav_item">
            <button type="button" className="category_nav_item active">
              <img src={shop} alt="shop by category" />
              <span>Shop By Category</span>
            </button>

            <a href="#" className="category_nav_item">
              <img src={brand} alt="brand" />
              <span>Brands</span>
            </a>

            <a href="#" className="category_nav_item">
              <img src={offer} alt="offer" />
              <span>Offer</span>
            </a>

            <Link to="/blog" className="category_nav_item">
              <img src={blog} alt="blog" />
              <span>Blog</span>
            </Link>

            <a href="#" className="category_nav_item">
              <img src={support} alt="support" />
              <span>Customer Support</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
