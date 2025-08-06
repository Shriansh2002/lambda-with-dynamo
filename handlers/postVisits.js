import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { UpdateCommand, DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

export const handlePost = async (event) => {
	const body = JSON.parse(event.body || "{}");
	const user = body.user;

	if (!user) {
		return {
			statusCode: 400,
			body: JSON.stringify({ message: "Missing 'user' in request body" }),
		};
	}

	try {
		const result = await ddb.send(
			new UpdateCommand({
				TableName: "VisitCounter",
				Key: { user },
				UpdateExpression: "SET #c = if_not_exists(#c, :zero) + :inc",
				ExpressionAttributeNames: { "#c": "count" },
				ExpressionAttributeValues: {
					":inc": 1,
					":zero": 0,
				},
				ReturnValues: "UPDATED_NEW",
			})
		);

		return {
			statusCode: 200,
			body: JSON.stringify({
				message: `Visit counted for ${user}`,
				visits: result.Attributes.count,
			}),
		};
	} catch (err) {
		console.error("POST Error:", err);
		return {
			statusCode: 500,
			body: JSON.stringify({ error: "Failed to update visit count" }),
		};
	}
};
