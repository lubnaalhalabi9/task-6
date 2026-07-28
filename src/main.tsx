import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { store } from './store';
import './index.css';
import HomePage from './pages/HomePage';
import BlogPostPage from './pages/BlogPostPage';
import Layout from './components/Layout';
import Newsletter from './pages/Newsletter';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/blog/:id',
        element: <BlogPostPage />,
      },
      {
        path: '/newsletter',
        element: <Newsletter />,
      },
    ],
  },
],
{
  basename:"/task-6"
}
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
