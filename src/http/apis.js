import axios from "axios";
import { apiBaseUrl, servicesEnabled } from "./serviceConfig";

const api = axios.create({
	baseURL: apiBaseUrl,
	withCredentials: true,
	headers: {
		"Content-type": "application/json",
		Accept: "application/json",
	},
});

api.interceptors.request.use((config) => {
	if (!servicesEnabled) {
		throw new Error("Online services are temporarily unavailable.");
	}
	return config;
});

//List of all endpoints

export {
	register,
	login,
	requestResetPassword,
	passwordReset,
	logUserOut,
	refresh,
	loginGoogleOAuth
} from "./authCalls";
export {
	updateCartItem,
	deleteCartItem,
	addProductToCart,
	getProductsInCart,
} from "./cartCalls";
export { getCouponData } from "./couponCalls";

export {
	getShippingDetails,
	getAllShippingDetails,
	getBillingDetails,
	uploadShippingDetails,
	uploadBillingDetails,
	updateBillingDetails,
	updateShippingDetails,
	createOrder,
	updateBillingAndShippingAsSame,
	uploadBillingAndShippingAsSame,
	CODPaymentCall,
} from "./checkoutCalls";

export { getAllOrders } from "./ordersCalls";

export { saveContactData, subscribeToNewsletter } from "./miscellaneousCalls";

let sessionRefresh;

api.interceptors.response.use(undefined, async (error) => {
	const request = error.config;
	if (error.response?.status !== 401 || !request || request.skipSessionRefresh) {
		throw error;
	}

	request.skipSessionRefresh = true;
	sessionRefresh ??= api.get("/api/refresh", { skipSessionRefresh: true })
		.finally(() => { sessionRefresh = undefined; });
	try {
		await sessionRefresh;
	} catch {
		throw error;
	}
	return api.request(request);
});

export default api;
