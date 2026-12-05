import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Layout from "../layout/Layout.jsx";
import Brand from "../pages/Brand.jsx";
import WishList from "../pages/WishList.jsx";
import Cart from "../pages/Cart.jsx";
import Compare from "../pages/Compare.jsx";
import Blog from "../pages/Blog.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index path="/brand" element={<Brand />} />
      <Route path="/wishlist" element={<WishList />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/blog" element={<Blog />} />
    </Route>,
  ),
);

export default router;
