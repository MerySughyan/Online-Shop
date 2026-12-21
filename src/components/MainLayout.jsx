import { Outlet } from "react-router";
import { useState } from "react";

import Header from "./Header";
import Footer from "./Footer";
import ShoppingBag from "../pages/ShoppingBag";

function MainLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null);

  function loginUser(email, password) {
    if (!email || !password) {
      return "Please fill in all fields.";
    }

    setUser({ email });
    return null;
  }

  function registerUser(fullName, email, password) {
    if (!fullName || !email || !password) {
      return "Please fill in all fields.";
    }

    setUser({ fullName, email });
    return null;
  }

  function logoutUser() {
    setUser(null);
  }

  function openCart() {
    setIsCartOpen(true);
  }

  function closeCart() {
    setIsCartOpen(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white">
      <Header onOpenCart={openCart} />

      <main className="flex-1 bg-[#090909]">
        <Outlet
          context={{
            loginUser,
            registerUser,
            openCart,
            currentUser: user,
            logoutUser,
          }}
        />
      </main>

      <Footer onOpenCart={openCart} />

      {isCartOpen && (
        <div
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeCart();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-dialog-title"
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d7c1a5]/20 bg-[#0b0a0a] shadow-[0_25px_100px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <div>
                <h2
                  id="cart-dialog-title"
                  className="mt-1 font-serif text-2xl text-[#eadbc7]"
                >
                  Shopping bag
                </h2>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-xl text-white/60 transition hover:border-[#c8ae8d]/40 hover:text-white"
              >
                ×
              </button>
            </div>

            <ShoppingBag onClose={closeCart} />
          </div>
        </div>
      )}
    </div>
  );
}

export default MainLayout;