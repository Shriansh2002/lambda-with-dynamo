import { handleGet } from "./handlers/getVisits.js";
import { handlePost } from "./handlers/postVisits.js";

export const handler = async (event) => {
	const method = event.httpMethod;

	if (method === "GET") {
		return handleGet(event);
	}

	if (method === "POST") {
		return handlePost(event);
	}

	return {
		statusCode: 405,
		body: JSON.stringify({ message: "Method Not Allowed" }),
	};
};
