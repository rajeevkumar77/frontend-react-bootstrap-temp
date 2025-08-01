import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addProductToCart, removeProductFromCart } from '../../redux/reducers/cartSlice';
import { userGetProductByIdApi } from '../../utils/apiEndPoints';
import { toast } from 'react-toastify';
import Loader from '../../components/common/Loader';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items: cartItems } = useSelector((state) => state.cart);
  const cartProduct = cartItems.find((item) => item?.productId == id);
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState(null);
  const [allImg, setAllImg] = useState([]);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await userGetProductByIdApi(id);
        const data = response.data?.data;
        setProduct(data);
        setMainImage(data?.image);
        setAllImg([data?.image, ...data?.images]);
        setLoading(false);
      } catch (err) {
        toast.error(err?.response?.message);
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleAddToCart = () => {
    if (auth?.token && auth?.role === 'admin') {
      toast.error('Please login with user account');
      return;
    }
    if (!auth?.token) {
      navigate('/user/login');
      return;
    }
    if (product) {
      dispatch(
        addProductToCart({
          userId: auth?.id,
          date: new Date(),
          products: [
            {
              id: product?.id,
              price: product?.price,
              title: product?.title,
              image: product?.image,
              quantity: 1,
            },
          ],
        })
      );
    }
  };

  const handleIncreaseQuantity = () => {
    if (!auth?.token) {
      navigate('/user/login');
      return;
    }

    dispatch(
      addProductToCart({
        userId: auth?.id,
        date: new Date(),
        products: [
          {
            id: product?.id,
            price: product?.price,
            title: product?.title,
            image: product?.image,
            quantity: cartProduct?.quantity + 1,
          },
        ],
      })
    );
  };

  const handleDecreaseQuantity = () => {
    if (!auth?.token) {
      navigate('/user/login');
      return;
    }
    if (cartProduct.quantity > 1) {
      dispatch(
        addProductToCart({
          userId: auth?.id,
          date: new Date(),
          products: [
            {
              id: product?.id,
              title: product?.title,
              image: product?.image,
              price: product?.price,
              quantity: cartProduct?.quantity - 1,
            },
          ],
        })
      );
    }
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeProductFromCart(itemId));
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center w-100 vh-100">
        <Loader />
      </div>
    );

  if (!product)
    return (
      <div className="d-flex justify-content-center align-items-center w-100 vh-100">
        Product is unavailable
      </div>
    );

  return (
    <div className="p-4 bg-light">
      <div className="container">
        <div className="row g-4">
          {/* Product Images */}
          <div className="col-lg-6">
            <div className="mb-3">
              <img
                src={mainImage}
                alt={product.name}
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
            </div>
            <div className="d-flex flex-wrap gap-2">
              {allImg?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="rounded border"
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                  }}
                  onClick={() => setMainImage(image)}
                />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="col-lg-6">
            <h1 className="fs-3 fw-bold text-dark">{product.title}</h1>
            <p className="text-muted">{product.description}</p>
            <p className="fs-4 fw-bold text-primary">${product.price}</p>

            {cartProduct ? (
              <div>
                <div className="d-flex align-items-center mb-3">
                  <button
                    onClick={handleDecreaseQuantity}
                    className="btn btn-danger me-2"
                    disabled={cartProduct.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="fs-5">{cartProduct.quantity}</span>
                  <button
                    onClick={handleIncreaseQuantity}
                    className="btn btn-success ms-2"
                    disabled={cartProduct?.quantity === product?.quantity}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleRemoveItem(cartProduct.id)}
                  className="btn btn-danger"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-lg mt-3"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
