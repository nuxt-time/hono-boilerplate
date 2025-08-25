import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { BaseHttpException } from "./base-http.exception";

export class ForbiddenException extends BaseHttpException {
	constructor(details?: string) {
		super(
			"Access to this resource is forbidden.",
			ErrorCode.FORBIDDEN,
			StatusCode.FORBIDDEN,
			details,
		);
	}
}
