import { ProductPath } from "../components/ProductPath.jsx";
import Sidebar from "../components/Sidebar.jsx";
import banner from "../assets/product_banner.png";
import ProductCard from "../components/ProductCard.jsx";
import products from "../Products.js";
import { useState } from "react";

const Brand = () => {
  const [liked, setLiked] = useState(products.map(() => false));
  const [isShortOpen, setIsShortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1); //use for current page and inital value 1 page
  const [productsPerPage, setProductsPerPage] = useState(12); //use for movie can be display in per page
  const [productCategory, setProductCategory] = useState("All");

  const handleLike = (index) => {
    const updated = [...liked]; //spard the state inital value
    updated[index] = !updated[index]; //like value false into true and true into false, used for like and dislike wishlist
    setLiked(updated);
  };

  // filter the product category
  const filterProducts =
    productCategory === "All"
      ? products
      : products.filter((product) => product.category === productCategory);

  //ceil function return the full number
  const totalPages = Math.ceil(filterProducts.length / productsPerPage);

  //it returns the index of page
  const startIndex = (currentPage - 1) * productsPerPage;

  //it return the products par page
  const currentProducts = filterProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const pages = [];

  // Calculate the first page number in the current group
  const startPage = Math.floor((currentPage - 1) / 3) * 3 + 1;

  for (let i = startPage; i < startPage + 3 && i <= totalPages; i++) {
    pages.push(i);
  }

  const handlePrev = () => {
    setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    setCurrentPage(currentPage + 1);
  };

  // categories array
  const categories = [
    "All",
    "protein powder",
    "Multivitamins",
    "Specialty Supplements",
    "Vitamins",
    "Minerals",
    "Antioxidants",
  ];

  return (
    <>
      <ProductPath />
      <main className="container">
        <div className="page_layout">
          <Sidebar />

          <div className="right_content">
            <div className="brand_banner">
              <img src={banner} alt="product banner image" />
            </div>

            <div className="brand_heading">
              <h2>MuscleTech</h2>
              <p>
                MuscleBlaze is one of the best selling brands in India. When it
                comes to healthy, top quality and reasonable supplements.
                <br /> From whey protein, mass gainers, BCAA's to raw whey
                protein, MuscleBlaze has everything to complement your fitness
              </p>
            </div>

            <div className="read_more_btn">
              <button type="button">Read More</button>
            </div>

            <hr className="border_line" />

            <div className="product_heading">
              <h2>
                MuscleTech <span>(35 Items)</span>
              </h2>
              <div className="short_btn">
                <button
                  type="button"
                  onClick={() => setIsShortOpen(!isShortOpen)}
                >
                  <span className="sort_label">Sort By: </span>
                  <span className="sort_value">Popularity</span>
                  <i className="fa-solid fa-chevron-down"></i>
                </button>

                {isShortOpen && (
                  <div className="short_open_dropdown">
                    <p>price: low to high</p>
                    <p>price: high to low</p>
                    <p>rating</p>
                  </div>
                )}
              </div>
            </div>

            <div className="product_category">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`category_btn ${productCategory === category ? "active" : ""}`}
                  onClick={() => setProductCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="product_grid">
              {currentProducts.map((product, localIndex) => {
                const index = startIndex + localIndex;

                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showCartButton={false}
                    liked={liked[index]}
                    onWishlistToggle={() => handleLike(index)}
                  />
                );
              })}
            </div>

            <div className="pagination">
              <button
                type="button"
                className="pagination_btn prev_btn"
                disabled={currentPage === 1}
                onClick={handlePrev}
              >
                <i className="fa-solid fa-angle-left"></i>
              </button>

              {/* Display the pages */}
              {pages.map((page) => (
                <button
                  type="button"
                  key={page}
                  className={`pagination_btn ${currentPage === page ? "active" : ""}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              {startPage + 2 < totalPages && (
                <>
                  <span>...</span>
                  <button
                    type="button"
                    className="pagination_btn"
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                className="pagination_btn next_btn"
                onClick={handleNext}
                disabled={currentPage === totalPages}
              >
                <i className="fa-solid fa-angle-right"></i>
              </button>
            </div>

            <div className="brand_description">
              <p>
                As a leading brand in the science nutrition space, MuscleTech®
                has a rich history of partnering with top-ranked researchers to
                sponsor scientific research and novel discovery. We have always
                been interested in developing scientifically-backed products and
                working with top scientists to further our understanding of key
                ingredients that benefit countless athletes, fitness
                enthusiasts, and bodybuilders.
              </p>

              <p>Study:</p>

              <p>
                Burke DG, MacLean PG, Walker RA, Dewar PJ, Smith-Palmer T.
                Analysis of creatine and creatinine in urine by capillary
                electrophoresis. J Chromatogr B Biomed Sci Appl.
                1999;732(2):479-85.
              </p>

              <p>Key Finding:</p>

              <p>
                Creatine is found in the urine of subjects ingesting creatine
                monohydrate as an ergogenic aid. Significant amount of creatine
                is excreted after ingestion. It can also be seen that with a
                higher dose, a larger absolute amount of creatine is retained,
                even though the fraction of the dose excreted is larger.
              </p>
            </div>
          </div>
        </div>
        <hr className="bottom_divider" />

        <div className="brand_content">
          <p>
            Bignlean.com is the only online & offline supplement store in India
            that can truly guarantee authenticity. Bignlean.com has been in the
            health and fitness industry for several years. We have been
            supplying nutritional products such as weight loss supplements,
            protein weight loss supplements, dietary products, and much more.
            With over a huge population of happy customers, we aim to spread the
            joy of good health among others. Our online supplement store is your
            ultimate destination for getting all the desired health and fitness
            products. From protein powder, fat burners, to organic whey protein
            we supply it all! Top quality products, great customer support,
            competitive rates, attractive offers, all under a single roof –
            Bignlean.com. We work hard to make you reach your goals our products
            along with you following proper diet and exercise. We are available
            to guide you at every step of shopping the supplements.
          </p>
          <p>
            Whether it’s your first step towards the fitness goal or you are an
            existing professional, we can help. We have a vast range of health
            supplements categorized as per their qualities in our online shop.
            Happy Shopping.
          </p>
        </div>
      </main>
    </>
  );
};

export default Brand;
