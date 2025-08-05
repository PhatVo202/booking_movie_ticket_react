import { Outlet } from "react-router";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";

export const HomeLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
