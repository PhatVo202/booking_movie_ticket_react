import "./App.css";
import { lazy, Suspense, useContext } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import { PageNotFound } from "./pages/PageNotFound";
import { HomeLayout } from "./layouts/home/HomeLayout";
import { AppContext } from "./contexts/app.context";
import { HomePage } from "./pages/home/HomePage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = lazy(() => import("./pages/register/Register"));
const Login = lazy(() => import("./pages/login/Login"));
const MovieDetail = lazy(() => import("./pages/MovieDetail"));

const AuthGuard = () => {
  const { isAuthenticated } = useContext(AppContext);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

const NoAuthGuard = () => {
  const { isAuthenticated } = useContext(AppContext);
  return !isAuthenticated ? <Outlet /> : <Navigate to="/" />;
};

function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: (
            <Suspense>
              <HomePage />
            </Suspense>
          ),
          // loader: async () => {
          //   const response = await fetchMovieList();
          //   return response;
          // },
        },
        {
          path: "movie-detail/:id",
          element: (
            <Suspense>
              <MovieDetail />,
            </Suspense>
          ),
        },
        {
          path: "",
          element: <NoAuthGuard />,
          children: [
            {
              path: "login",
              element: (
                <Suspense>
                  <Login />
                </Suspense>
              ),
            },
            {
              path: "register",
              element: (
                <Suspense>
                  <Register />
                </Suspense>
              ),
            },
          ],
        },
      ],
    },
    {
      path: "*",
      element: <PageNotFound />,
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}

export default App;
