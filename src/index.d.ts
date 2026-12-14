export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CaptureWebPageWithTextInput {
	/** 캡처할 페이지 주소 (http·https) */
	url: string;
}
/** 웹페이지 캡처+텍스트 좌표 */
export function captureWebPageWithText(input: CaptureWebPageWithTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CompareUrlsInput {
	/** 비교할 첫 번째 페이지 URL */
	url1: string;
	/** 비교할 두 번째 페이지 URL */
	url2: string;
}
/** URL 유사도 비교 */
export function compareUrls(input: CompareUrlsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	captureWebPageWithText(input: CaptureWebPageWithTextInput, options?: ApickOptions): Promise<ApickResponse>;
	compareUrls(input: CompareUrlsInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof captureWebPageWithText;
export default main;
