import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { BaseHttpException } from "./base-http.exception";

export class ServerException extends BaseHttpException {
	constructor(details?: string) {
		super(
			"An unexpected error occured on our server. Please try again later.",
			ErrorCode.INTERNAL_SERVER_ERROR,
			StatusCode.INTERNAL_SERVER_ERROR,
			details,
		);
	}
}
