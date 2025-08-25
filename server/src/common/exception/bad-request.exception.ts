import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { BaseHttpException } from "./base-http.exception";

export class BadRequestException extends BaseHttpException {
	constructor(details?: string) {
		super(
			"The request was invalid or cannot be processed.",
			ErrorCode.BAD_REQUEST,
			StatusCode.BAD_REQUEST,
			details,
		);
	}
}
