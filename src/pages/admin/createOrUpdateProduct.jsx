import React, { useEffect, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { getToken } from '../../utils/helperFunction';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { adminAddOrCreateProductApi, adminGetProductByIdApi } from '../../utils/apiEndPoints';
import Loader from '../../components/common/Loader';
import { baseUrl } from '../../utils/baseUrl';

const CreateOrUpdateProduct = () => {
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const params = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    image: '',
    images: [],
  });

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
    price: Yup.number().positive().required('Price is required'),
    stock: Yup.number().min(0).required('Stock is required'),
    category: Yup.string().required('Category is required'),
    image: Yup.string().required('Main image is required'),
    images: Yup.array().of(Yup.string()),
  });

  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const { data } = await axios.post(`${baseUrl}/api/admin/upload-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${getToken()}` },
      });
      toast.success(data?.message || 'Successfully uploaded');
      return data.url;
    } catch (err) {
      console.error('Upload failed:', err);
      toast.error('Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (values) => {
    setSaving(true);
    try {
      const res = await adminAddOrCreateProductApi(values);
      if (res?.status === 200) {
        toast.success(res?.data?.message);
        navigate('/admin/all-product');
      }
    } catch (error) {
      toast.error(error?.response?.message || 'Something went wrong');
    }
    setSaving(false);
  };

  const getProductDetails = async () => {
    setLoading(true);
    try {
      const res = await adminGetProductByIdApi(params?.id);
      const data = res?.data?.data;
      if (data) {
        setInitialValues({
          id: data.id || '',
          title: data.title || '',
          description: data.description || '',
          price: data.price || '',
          stock: data.stock || '',
          category: data.category || '',
          image: data.image || '',
          images: data.images || [],
        });
      } else {
        navigate('/admin/all-product');
      }
    } catch (error) {
      toast.error(error?.response?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params?.id) {
      getProductDetails();
    }
  }, [params?.id]);

  return (
    <div className="min-vh-100 bg-light py-5 px-3">
      {loading ? (
        <div className="d-flex justify-content-center align-items-center w-100 vh-100">
          <Loader />
        </div>
      ) : (
        <div className="container bg-white shadow rounded p-4 p-md-5" style={{ maxWidth: '800px' }}>
          <h2 className="text-center mb-4 fw-bold">
            {params?.id ? 'Update' : 'Add New'} Product
          </h2>
          <Formik
            initialValues={initialValues}
            enableReinitialize={true}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form>
                <FieldGroup name="title" label="Title" />
                <FieldGroup name="description" label="Description" as="textarea" rows={3} />

                <div className="row">
                  <div className="col-md-6">
                    <FieldGroup name="price" label="Price" type="number" />
                  </div>
                  <div className="col-md-6">
                    <FieldGroup name="stock" label="Stock" type="number" />
                  </div>
                </div>

                <FieldGroup name="category" label="Category" />

                {/* Main Image Upload */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Main Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control mb-2"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const url = await handleImageUpload(file);
                        if (url) setFieldValue('image', url);
                      }
                    }}
                  />
                  {uploading && <p className="text-primary small">Uploading...</p>}
                  {values.image && (
                    <img
                      src={values.image}
                      alt="Main"
                      className="img-thumbnail mt-2"
                      style={{ height: '130px' }}
                    />
                  )}
                  <ErrorMessage name="image" component="div" className="text-danger small mt-1" />
                </div>

                {/* Additional Images Upload */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Additional Images</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="form-control mb-2"
                    onChange={async (e) => {
                      const files = Array.from(e.target.files);
                      const uploadedUrls = [];
                      for (let file of files) {
                        const url = await handleImageUpload(file);
                        if (url) uploadedUrls.push(url);
                      }
                      setFieldValue('images', [...values.images, ...uploadedUrls]);
                    }}
                  />
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {values.images.map((url, index) => (
                      <div key={index} className="position-relative">
                        <img
                          src={url}
                          alt={`img-${index}`}
                          className="img-thumbnail"
                          style={{ height: '100px' }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFieldValue(
                              'images',
                              values.images.filter((_, i) => i !== index)
                            )
                          }
                          className="btn btn-danger btn-sm position-absolute top-0 end-0 p-0"
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            fontSize: '12px',
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={uploading || saving}
                    className="btn btn-primary px-4"
                  >
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      )}
    </div>
  );
};

// Field Group Component (Bootstrap Version)
const FieldGroup = ({ name, label, as = 'input', ...props }) => (
  <div className="mb-3">
    <label htmlFor={name} className="form-label fw-semibold">
      {label}
    </label>
    <Field
      name={name}
      as={as}
      id={name}
      {...props}
      className="form-control"
    />
    <ErrorMessage name={name} component="div" className="text-danger small mt-1" />
  </div>
);

export default CreateOrUpdateProduct;
