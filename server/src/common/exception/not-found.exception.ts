import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { BaseHttpException } from "./base-http.exception";

export class NotFoundException extends BaseHttpException {
	constructor(details?: string) {
		super(
			"The requested resource could not be found.",
			ErrorCode.NOT_FOUND,
			StatusCode.NOT_FOUND,
			details,
		);
	}
}
