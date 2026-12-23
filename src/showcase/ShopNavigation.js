import { useEffect, useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { getProductsInCart, logUserOut, refresh } from "../http/apis";

export default function ShopNavigation() {
  const { pathname } = useLocation();
  const history = useHistory();
  const [signedIn, setSignedIn] = useState(() => Boolean(Cookies.get("accessToken")));
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function updateAccount() {
      try {
        if (!Cookies.get("accessToken")) await refresh();
      } catch {
        if (active) {
          setSignedIn(false);
          setCount(0);
        }
        return;
      }

      if (!active) return;
      setSignedIn(true);
      try {
        const { data } = await getProductsInCart();
        if (active) setCount(Array.isArray(data) ? data.length : 0);
      } catch {
        if (active) setCount(0);
      }
    }

    void updateAccount();
    return () => { active = false; };
  }, [pathname]);

  async function signOut() {
    setError("");
    try {
      await logUserOut();
      setSignedIn(false);
      setCount(0);
      history.replace("/");
    } catch {
      setError("Sign-out failed. Try again.");
    }
  }

  return (
    <div className="showcase-shop-nav" aria-label="Store">
      {signedIn ? (
        <details key={pathname}>
          <summary>Account</summary>
          <div className="showcase-account-menu">
            <Link to="/orders">My orders</Link>
            <button type="button" onClick={signOut}>Sign out</button>
            {error && <span role="alert">{error}</span>}
          </div>
        </details>
      ) : <Link to="/login">Sign in</Link>}
      <Link to="/cart">Cart{count > 0 ? ` (${count})` : ""}</Link>
    </div>
  );
}
