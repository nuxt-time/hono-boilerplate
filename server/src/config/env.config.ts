import { ServerException } from "@exception/server.exception";
import { loadEnv } from "@utils/load-env.util";
import { z } from "zod";

loadEnv();
const configSchema = z.object({
	PORT: z.coerce.number().default(3000),
	NODE_ENV: z
		.enum(["test", "provision", "production", "development"])
		.default("development"),
	LOG_LEVEL: z
		.enum(["info", "warn", "debug", "error", "silly", "verbose"])
		.default("debug"),

	CLIENT_URL: z.url(),
	CORS_ORIGIN: z.url(),
	REDIS_URL: z.string().min(1),
	DATABASE_URL: z.string().min(1),

	ACCESS_TOKEN_SECRET: z.string().min(64),
	REFRESH_TOKEN_SECRET: z.string().min(64),
});

const config = configSchema.safeParse(process.env);

if (!config.success) {
	console.warn(
		"Failed to load environment variables:",
		z.prettifyError(config.error),
	);
	throw new ServerException("Failed to load environment variables");
}

export const env = {
	port: config.data.PORT,
	nodeEnv: config.data.NODE_ENV,
	logLevel: config.data.LOG_LEVEL,

	redis: config.data.REDIS_URL,
	client: config.data.CLIENT_URL,
	origin: config.data.CORS_ORIGIN,
	database: config.data.DATABASE_URL,

	accessKey: config.data.ACCESS_TOKEN_SECRET,
	refreshKey: config.data.REFRESH_TOKEN_SECRET,
};
