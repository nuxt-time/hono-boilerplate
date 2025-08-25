import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { BaseHttpException } from "./base-http.exception";

export class UnauthorizedException extends BaseHttpException {
	constructor(details?: string) {
		super(
			"You are not authorized to access this resource.",
			ErrorCode.UNAUTHORIZED,
			StatusCode.UNAUTHORIZED,
			details,
		);
	}
}
