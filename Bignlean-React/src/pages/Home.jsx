import { ProductPath } from "../components/ProductPath.jsx";
import Sidebar from "../components/Sidebar.jsx";
import banner from "../assets/product_banner.png";
import ProductCard from "../components/ProductCard.jsx";
import products from "../Products.js";
import { useState } from "react";

const Home = () => {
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
                <button type="button">
                  <span className="sort_label">Sort By: </span>
                  <span className="sort_value">Popularity</span>
                </button>
              </div>
            </div>

            <div className="product_category">
              <button className="category_btn">All</button>
              <button className="category_btn active">Protein Powder</button>
              <button className="category_btn">Multivitamins</button>
              <button className="category_btn">Specialty Supplements </button>
              <button className="category_btn">Vitamins</button>
              <button className="category_btn">Minerals</button>
              <button className="category_btn">Antioxidants</button>
            </div>

            <div className="product_grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showCartButton={false}
                />
              ))}
            </div>

            <div className="pagination">
              <button
                type="button"
                className="pagination_btn prev_btn"
                disabled
              >
                <i className="fa-solid fa-angle-left"></i>
              </button>

              <button type="button" className="pagination_btn active">
                1
              </button>
              <button type="button" className="pagination_btn">
                2
              </button>
              <button type="button" className="pagination_btn">
                3
              </button>
              <button type="button" className="pagination_btn">
                ...
              </button>
              <button type="button" className="pagination_btn">
                10
              </button>

              <button className="pagination_btn next_btn">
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

export default Home;
