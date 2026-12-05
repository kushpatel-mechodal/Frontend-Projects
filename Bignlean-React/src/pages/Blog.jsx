import { BlogPath } from "../components/ProductPath";
import BlogImg from "../assets/blog_banner.png";
import blog_1 from "../assets/blog_1.png";
import blog_2 from "../assets/blog_2.png";
import blog_3 from "../assets/blog_3.png";

const Blog = () => {
  return (
    <>
      <BlogPath />

      <div className="container">
        <h2 className="blog_title">Blogs</h2>

        <div className="blog_banner_image">
          <img src={BlogImg} alt="Blog Banner image" />

          <div className="blog_banner_content">
            <div className="blog_meta">
              <span>Food</span>
              <strong>2 days ago</strong>
              <span>6 mins read</span>
            </div>

            <h2>Here’s what you need to know about diet plans</h2>

            <div className="blog_banner_dots">
              <span className="active"></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <div className="latest_blog_content">
          <h2 className="latest_blog_title">Latest Blogs</h2>

          <div className="latest_blog_list">
            <div className="latest_blog_item">
              <img src={blog_1} alt="Fitness Blog" />

              <div className="blog_info">
                <span>Fitness</span>
                <h3>Benefits of working out daily for your health</h3>
                <p>
                  2 days go <span>•</span> 6 mins read
                </p>
              </div>
            </div>

            

            <div className="latest_blog_item">
              <img src={blog_2} alt="Yoga blog" />

              <div className="blog_info">
                <span>Fitness</span>
                <h3>Benefits of yoga daily for your health</h3>
                <p>
                  2 days go <span>•</span> 6 mins read{" "}
                </p>
              </div>
            </div>

            <div className="latest_blog_item">
              <img src={blog_3} alt="Fitness Blog" />

              <div className="blog_info">
                <span>Fitness</span>
                <h3>Benefits of yoga daily for your health</h3>
                <p>
                  2 days go <span>•</span> 6 mins read{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
        <hr className="bottom_divider cart_divider" />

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
      </div>
    </>
  );
};

export default Blog;
