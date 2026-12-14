'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	captureWebPageWithText: { path: "/rest/web_capture_extract", method: "POST" },
	compareUrls: { path: "/rest/url_similarity", method: "POST" },
};

/** 웹페이지 캡처+텍스트 좌표 */
function captureWebPageWithText(input, options) {
	return request(OPS.captureWebPageWithText, input, options);
}

/** URL 유사도 비교 */
function compareUrls(input, options) {
	return request(OPS.compareUrls, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		captureWebPageWithText: bind(captureWebPageWithText),
		compareUrls: bind(compareUrls),
	};
}

module.exports = captureWebPageWithText;
module.exports.default = captureWebPageWithText;
Object.assign(module.exports, { captureWebPageWithText, compareUrls, createClient, ApickError });
