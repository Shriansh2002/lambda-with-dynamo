import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { GetCommand, DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

export const handleGet = async (event) => {
	const user = event.queryStringParameters?.user;

	if (!user) {
		return {
			statusCode: 400,
			body: JSON.stringify({ message: "Missing 'user' parameter" }),
		};
	}

	try {
		const result = await ddb.send(
			new GetCommand({
				TableName: "visit-count-table",
				Key: { user },
			})
		);

		return {
			statusCode: 200,
			body: JSON.stringify({
				user,
				visits: result.Item?.count ?? 0,
			}),
		};
	} catch (err) {
		console.error("GET Error:", err);
		return {
			statusCode: 500,
			body: JSON.stringify({ error: "Failed to fetch visits" }),
		};
	}
};
