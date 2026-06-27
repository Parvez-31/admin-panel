import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Signup from "../pages/auth/Signup";
import Login from "../pages/auth/Login";
import AdminWrapper from "../layout/AdminWrapper";
import ErrorBoundry from "../components/ErrorBoundry";
import Dashboard from "../pages/admin/Dashboard";
import NotFound from "../pages/NotFound";
import Loading from "../components/Loading";
const Category = lazy(() => import("../pages/admin/Category"));
const News = lazy(() => import("../pages/admin/News"));
const Users = lazy(() => import("../pages/admin/Users"));

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    errorElement: <ErrorBoundry />,
  },
  {
    path: "/signup",
    element: <Signup />,
    errorElement: <ErrorBoundry />,
  },

  {
    path: "/admin",
    element: <AdminWrapper />,
    children: [
      // {
      //   index: true,
      //   element: <Dashboard />,
      // },
      {
        path: "category",
        // element: <Category />,
        errorElement: <ErrorBoundry />,
        element: (
          <Suspense fallback={<Loading />}>
            <Category />
          </Suspense>
        ),
      },
      {
        path: "dashboard",
        element: <Dashboard />,
        errorElement: <ErrorBoundry />,
      },
      {
        path: "users",
        // element: <Users />,
        errorElement: <ErrorBoundry />,
        element: (
          <Suspense fallback={<Loading />}>
            <Users />
          </Suspense>
        ),
      },
      {
        path: "news",
        // element: <News />,
        errorElement: <ErrorBoundry />,
        element: (
          <Suspense fallback={<Loading />}>
            <News />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default Routes;
