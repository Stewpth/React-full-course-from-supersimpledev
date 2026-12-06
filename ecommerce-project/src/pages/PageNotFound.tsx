import { Link } from "react-router";
import Header from "../components/Header";
import PageNotFoundImg from "../assets/images/page-not-found.avif";
import "./PageNotFound.css";
import type { CartType } from "../types/types";

interface PageNotFoundProps {
  cart: CartType["cart"];
}

export default function PageNotFound({ cart }: PageNotFoundProps) {
  // In exercise 7i, i need to pass the cart to this component to avoid the
  // error of undefined cart in the Header component.

  // I don't expect the 7o is adding the cart to the props of the PageNotFound.
  // i already did that so i will add comment instead.
  return (
    <>
      <title>404 Page not found</title>
      <Header cart={cart} />
      <div className="page-not-found">
        <img
          src={PageNotFoundImg}
          alt="Page not found"
          className="page-not-found-img"
        />
        <h1 className="page-not-found-title">404 Page not found</h1>
        <h4 className="page-not-found-msg">
          Sorry you reach the page does not belongs in this web
        </h4>
        <Link
          className="back-to-homepage-link"
          to="/"
          data-testid="go-back-to-homepage-link"
        >
          Go back to homepage
        </Link>
      </div>
    </>
  );
}
