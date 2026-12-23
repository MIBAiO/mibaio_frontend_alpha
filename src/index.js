import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

const { hash, pathname, search } = window.location;
const canonicalPath = pathname.replace(/\/+$/, "") || "/";
if (pathname === "/" && /^#\/(?:[A-Za-z0-9_]|[?#]|$)/.test(hash)) {
	const legacyUrl = new URL(hash.slice(1), window.location.origin);
	const query = legacyUrl.search || search;
	const legacyPath = legacyUrl.pathname.replace(/\/+$/, "") || "/";
	window.history.replaceState(window.history.state, "", legacyPath + query + legacyUrl.hash);
} else if (canonicalPath !== pathname) {
	window.history.replaceState(window.history.state, "", window.location.origin + canonicalPath + search + hash);
}

ReactDOM.render(
	<React.StrictMode><App /></React.StrictMode>,
	document.getElementById("root")
);
