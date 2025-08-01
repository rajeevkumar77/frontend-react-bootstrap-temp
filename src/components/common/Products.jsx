import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/reducers/productSlice";
import { Link } from "react-router-dom";
import Loader from "./Loader";

const Products = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Loader />
      </div>
    );
  if (error)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        Products are unavailable
      </div>
    );

  return (
    <div className="row g-4 p-3">
      {items.map((product) => (
        <div key={product.id} className="col-12 col-sm-6 col-md-4">
          <Link
            to={`/product/${product.id}`}
            className="card h-100 shadow-sm text-decoration-none text-dark"
          >
            <img
              src={product?.image}
              alt={product?.title}
              className="card-img-top"
              style={{ height: "200px", objectFit: "contain" }}
            />
            <div className="card-body">
              <h5 className="card-title">
                {product?.title?.slice(0, 40)}...
              </h5>
              <p className="card-text mb-1">
                <strong>Category:</strong> {product?.category}
              </p>
              <p className="fw-bold">${product?.price}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Products;
