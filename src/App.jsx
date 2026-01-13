import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import Cart from "./components/Cart";
import "./App.css";

export default function App() {
  return (
    <>
      <div className="app-layout">
        <Navbar />

        <main className="app-main">
          <Cart />
        </main>
        <Footer />
      </div>

      {/* <Home />*/}
      {/* <RegisterPage />*/}
      {/*  <LoginPage />*/}
    </>
  );
}
