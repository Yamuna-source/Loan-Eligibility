import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../redux/store';

import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { loginUser } from '../features/userSlice';
//import type { RootState } from '../redux/store'; // adjust path if needed
 // adjust path if needed

const Login = () => {
   const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const userState = useSelector((state: RootState) => state.user);
  const loading=userState.loading;
  const error=userState.error;
  const initialValues = {
    email: '',
    password: '',
  };

  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email format').required('Email is required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
  });

  const handleSubmit = async (values: { email: string; password: string }, { setSubmitting, setErrors }:any) => {
    try {
      const resultAction = await dispatch(loginUser(values));

      if (loginUser.fulfilled.match(resultAction)) {
        const user = resultAction.payload;

        toast.success('Logged in successfully!', {
          position: 'top-right',
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        navigate('/navbar');

        // if (user.role === 'admin') {
        //   navigate('/dashboard/admin');
        // } else {
        //   navigate('/dashboard');
        // }
      } else {
        setErrors({ email: 'Invalid credentials' });
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrors({ email: 'Server error. Try again later.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 w-full">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div>
                <label htmlFor="email" className="block font-medium">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="w-full p-2 border border-gray-300 rounded"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
              </div>

              <div>
                <label htmlFor="password" className="block font-medium">Password</label>
                <Field
                  type="password"
                  name="password"
                  className="w-full p-2 border border-gray-300 rounded"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || loading}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                {isSubmitting || loading ? 'Logging in...' : 'Login'}
              </button>

              {error && <div className="text-red-500 text-sm text-center mt-2">{error}</div>}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
