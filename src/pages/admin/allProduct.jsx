import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminDeleteProductByIdApi, adminGetAllProductApi } from "../../utils/apiEndPoints";
import debounce from "lodash.debounce";
import Loader from "../../components/common/Loader";
import { toast } from "react-toastify";

const AdminAllProduct = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleteProduct, setDeleteProduct] = useState({ id: null, loading: false });
  const limit = 10;
  const navigate = useNavigate();

  const fetchProducts = async (query = "", page = 1) => {
    if (query && query.length < 3) return;
    setLoading(true);
    try {
      const res = await adminGetAllProductApi(page, limit, query);
      const data = res?.data?.data || [];
      const total = res?.data?.total || data.length;
      setProducts(data);
      setTotalPages(Math.ceil(total / limit));
    } catch (err) {
      toast.error(err?.response?.message || "Something went wrong");
    }
    setLoading(false);
  };

  const debouncedFetch = useCallback(
    debounce((q) => {
      fetchProducts(q, 1);
      setCurrentPage(1);
    }, 500),
    []
  );

  useEffect(() => {
    debouncedFetch(search);
  }, [search]);

  useEffect(() => {
    fetchProducts(search, currentPage);
  }, [currentPage]);

  const deleteProductById = async (id) => {
    setDeleteProduct({ id, loading: true });
    try {
      const res = await adminDeleteProductByIdApi(id);
      if (res?.status === 200 && res?.data?.status === 1) {
        toast.success(res?.data?.message);
        fetchProducts();
      }
    } catch (err) {
      toast.error(err?.response?.message || "Something went wrong");
    }
    setDeleteProduct({ id: null, loading: false });
  };

  return (
    <div className="container py-4">
      <h2 className="fs-3 fw-bold mb-4">Admin – All Products</h2>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <Loader />
        </div>
      ) : (
        <>
          {/* Search & Add Button */}
          <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
            <input
              type="text"
              placeholder="Search products..."
              className="form-control w-100 w-sm-50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/add-product")}
            >
              + Add New
            </button>
          </div>

          {/* Product Table */}
          <div className="table-responsive bg-white shadow rounded p-2">
            <table className="table table-bordered table-hover text-center align-middle">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.title}</td>
                      <td>${product.price}</td>
                      <td>{product.category}</td>
                      <td>{product.stock}</td>
                      <td>
                        <Link
                          to={`/admin/edit-product/${product.id}`}
                          className="btn btn-sm btn-outline-primary me-2"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteProductById(product.id)}
                          disabled={deleteProduct.loading && deleteProduct.id === product.id}
                          className="btn btn-sm btn-outline-danger"
                        >
                          {deleteProduct.loading && deleteProduct.id === product.id ? (
                            <Loader size={20} />
                          ) : (
                            "Delete"
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-center align-items-center mt-4 gap-2 flex-wrap">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`btn btn-sm ${
                  currentPage === i + 1 ? "btn-primary" : "btn-outline-secondary"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminAllProduct;
