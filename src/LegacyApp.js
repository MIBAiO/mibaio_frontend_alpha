import ContactUs from "./contact_us/contact_us";
import Register from "./register/register";
import Login from "./login/Login";
import { useState, useEffect } from "react";
import Checkout from "./checkout/Checkout";
import Product_details from "./product_details/Product_details";
import AboutUs from "./about_us/about_us";
import Careers from "./careers/Careers";
import "font-awesome/css/font-awesome.min.css";

import { Link, Switch, Route, Redirect } from "react-router-dom";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { store } from "./store";
import { startLegacyWidgets } from "./legacyAssets";

import Cookies from "js-cookie";

import "./index.css";
// import "./App.css";
import "./bootstrap.css";
import "./cart_details.css";
import "./cart.css";
import "./cart1.css";
import "./model.css";
import "./cart_qty.css";
import "./from_man.css";
import "./services.css";
import "./steps.css";
import "./validate.css";

import "./vission.css";
import "./video.css";
// import "./rd-navbar.css";
import "./checkout.css";
import "./fonts.css";
import "./style.css";
import "./assets/css/style.css";
import "./showcase/legacy-theme.css";

import "./assets/vendor/bootstrap-icons/bootstrap-icons.css";
import RequestResetPassword from "./resetPassword/requestresetpassword";
import PasswordReset from "./resetPassword/passwordreset";
import { Validate } from "./validate/Validate";
import Review from "./review/Review";
import { refresh } from "./http/apis";
import PreviousOrders from "./PreviousOrders/PreviousOrders";
import OrderSuccess from "./OrderSuccess/OrderSuccess";
import { googleClientId, servicesEnabled } from "./http/serviceConfig";
import PrivacyPolicy from "./PrivacyPolicy/PrivacyPolicy";
import FAQ from "./FAQ/FAQ";
import ReturnNRefund from "./ReturnNRefund/ReturnNRefund";
import RegisterWithEmail from "./register/RegisterWithEmail";
import ViewProductNew from "./viewProduct/ViewProductNew";
import CartNew from "./cart/CartNew";
import CheckoutNew from "./checkout/CheckoutNew";
import AddressPage from "./checkout/AddressPage";
import PayMethodNew from "./checkout/PayMethodNew";
import ReviewOrder from "./checkout/ReviewOrder";
import AppPrivacyPolicy from "./PrivacyPolicy/AppPrivacyPolicy";

function LegacyRoutes() {
	return (
			<Switch>
				<GuestRoute path="/about_us" exact>
					<AboutUs />
				</GuestRoute>

				<GuestRoute path="/careers" exact>
					<Careers />
				</GuestRoute>

				<ServiceRoute path="/register">
					<Register />
				</ServiceRoute>

				<ServiceRoute path="/emailreg">
					<RegisterWithEmail />
				</ServiceRoute>

				<ServiceRoute path="/login">
					<Login />
				</ServiceRoute>

				<GuestRoute path="/contact_us">
					<ContactUs />
				</GuestRoute>

				<ServiceRoute path="/request_reset_password">
					<RequestResetPassword />
				</ServiceRoute>

				<GuestRoute path="/view">
					{/* <BasicExample /> */}
					{/* <ViewProduct /> */}
					<ViewProductNew />
					{/* <Temp /> */}
				</GuestRoute>
				<GuestRoute path="/viewnew">
					{/* <BasicExample /> */}
					<ViewProductNew />
					{/* <Temp /> */}
				</GuestRoute>

				<ServiceRoute path="/passwordReset">
					<PasswordReset />
				</ServiceRoute>

				<ServiceRoute path="/validate">
					<Validate />
				</ServiceRoute>

				<ProtectedRoute path="/review">
					<Review />
				</ProtectedRoute>

				<ServiceRoute path="/success">
					<OrderSuccess />
				</ServiceRoute>

				<GuestRoute path="/privacyPolicy">
					<PrivacyPolicy />
				</GuestRoute>

				<GuestRoute path="/faq">
					<FAQ />
				</GuestRoute>
                <GuestRoute path="/privacyPolicyApp">
                    <AppPrivacyPolicy/>
                </GuestRoute>

				<GuestRoute path="/returnnrefund">
					<ReturnNRefund />
				</GuestRoute>
				<ProtectedRoute path="/cart">
					{/* <Cart /> */}
					<CartNew />
				</ProtectedRoute>
				<ProtectedRoute path="/checkout">
					<Checkout />
				</ProtectedRoute>
				{/* New Checkout FLow */}
				<ServiceRoute path="/checkoutnew">
					<CheckoutNew />
				</ServiceRoute>
				<ServiceRoute path="/address">
					<AddressPage />
				</ServiceRoute>
				<ServiceRoute path="/revieworder">
					<ReviewOrder />
				</ServiceRoute>
				<ServiceRoute path="/paynew">
					<PayMethodNew />
				</ServiceRoute>
				<ProtectedRoute path="/product_details">
					<Product_details />
				</ProtectedRoute>
				<ProtectedRoute path="/orders">
					<PreviousOrders />
				</ProtectedRoute>
				<Route>
					<RouteNotice title="Page not found" />
				</Route>
			</Switch>
	);
}

const GuestRoute = Route;

function RouteNotice({ title }) {
	return (
		<section className="showcase-container legacy-notice">
			<h1>{title}</h1>
			<Link className="showcase-button" to="/">Back to MIBAiO</Link>
		</section>
	);
}

function ServiceRoute({ children, ...route }) {
	return (
		<Route {...route}>
			{servicesEnabled ? children : <RouteNotice title="Online services are temporarily unavailable" />}
		</Route>
	);
}

function ProtectedRoute({ children, ...route }) {
	return (
		<ServiceRoute {...route}>
			<SessionGate>{children}</SessionGate>
		</ServiceRoute>
	);
}

function SessionGate({ children }) {
	const [session, setSession] = useState(() => Cookies.get("accessToken") ? "ready" : "pending");
	useEffect(() => {
		if (Cookies.get("accessToken")) return;
		let active = true;
		refresh().then(
			() => { if (active) setSession("ready"); },
			() => { if (active) setSession("unauthorized"); },
		);
		return () => { active = false; };
	}, []);
	if (session === "pending") return <p role="status">Checking your session…</p>;
	if (session === "unauthorized") {
		return <Route render={({ location }) => (
			<Redirect to={{ pathname: "/login", state: { from: location } }} />
		)} />;
	}
	return children;
}

export default function LegacyApp() {
	useEffect(() => {
		startLegacyWidgets();
	}, []);

	const routes = (
		<Provider store={store}>
			<div className="legacy-content"><LegacyRoutes /></div>
			<ToastContainer position="top-right" theme="dark" draggable />
		</Provider>
	);

	return servicesEnabled
		? <GoogleOAuthProvider clientId={googleClientId}>{routes}</GoogleOAuthProvider>
		: routes;
}
