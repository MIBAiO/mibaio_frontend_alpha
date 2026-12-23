import { lazy, Suspense } from "react";
import { BrowserRouter, Redirect, Route, Switch, useLocation } from "react-router-dom";
import LoadingSignal from "./components/LoadingSignal";
import PageMetadata from "./components/PageMetadata";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./showcase/Home";
import ProductPage from "./showcase/ProductPage";
import SiteFrame from "./showcase/SiteFrame";
import { products } from "./showcase/products";

const LegacyApp = lazy(async () => {
  const { loadLegacyAssets } = await import("./legacyAssets");
  await loadLegacyAssets();
  return import("./LegacyApp");
});

function Pages() {
  const { pathname } = useLocation();

  return (
    <Suspense fallback={<LoadingSignal />}>
      <div className="site-route-enter" key={pathname} data-landing={pathname === "/"}>
        <Switch>
          <Route exact path="/" component={Home} />
          {products.map((product) => (
            <Route key={product.path} exact path={product.path}>
              <ProductPage product={product} />
            </Route>
          ))}
          <Redirect exact from={["/our_team", "/our-team"]} to="/about_us" />
          <Route component={LegacyApp} />
        </Switch>
      </div>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMetadata />
      <SiteFrame><Pages /></SiteFrame>
    </BrowserRouter>
  );
}
