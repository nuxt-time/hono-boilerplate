import type { ErrorCode } from "@constant/error-code.constant";
import type { StatusCode } from "@constant/status-code.constant";
import { HTTPException } from "hono/http-exception";

export class BaseHttpException extends HTTPException {
	public readonly details?: string;
	public readonly errorCode: ErrorCode;
	public readonly statusCode: StatusCode;
	public readonly isOperational: boolean;

	constructor(
		message: string,
		errorCode: ErrorCode,
		statusCode: StatusCode,
		details?: string,
		isOperational: boolean = true,
	) {
		super(statusCode, {
			message: message,
			cause: details,
		});

		this.name = new.target.name;
		this.details = details;
		this.errorCode = errorCode;
		this.statusCode = statusCode;
		this.isOperational = isOperational;

		if (this.name === "ServerException") {
			this.isOperational = false;
		}

		Error.captureStackTrace(this, this.constructor);
	}
}
