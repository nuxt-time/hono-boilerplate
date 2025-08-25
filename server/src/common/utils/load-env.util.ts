import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

export const loadEnv = () => {
	const currentEnv = process.env.NODE_ENV || "development";
	const envFile = `.env.${currentEnv}`;
	const envPath = path.resolve(process.cwd(), envFile);

	if (fs.existsSync(envPath)) {
		console.warn(`Load Env: Loaded environment variables from .env.${envFile}`);
		dotenv.config({ path: envPath });
	} else {
		console.warn("Load Env: Loaded environment variables from default .env");
		dotenv.config();
	}
};
