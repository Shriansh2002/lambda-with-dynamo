# Visit Counter (AWS Lambda + DynamoDB)

> A serverless API to count user visits using AWS Lambda and DynamoDB — supports GET and POST methods.

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![AWS Lambda](https://img.shields.io/badge/Amazon_LAMBDA-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white) ![DynamoDB](https://img.shields.io/badge/Amazon%20DynamoDB-4053D6?style=for-the-badge&logo=Amazon%20DynamoDB&logoColor=white)

## 🔐 IAM Configuration

In Lambda → Configuration → Permissions → click the role name -> Attach this policy

_Attach this inline policy to the Lambda execution role to allow updating visit counts in DynamoDB._

```json
{
	"Version": "2012-10-17",
	"Statement": [
		{
			"Sid": "Statement1",
			"Effect": "Allow",
			"Action": ["dynamodb:UpdateItem"],
			"Resource": [
				"arn:aws:dynamodb:<your-region>:<your-account-id>:table/VisitCounter"
			]
		}
	]
}
```

_Example: `arn:aws:dynamodb:ap-south-1:123456789012:table/VisitCounter`_

## 🧪 Testing

### GET

Get the current visit count for a user

```bash
# Replace <api-id> and <userName> accordingly
curl "https://<api-id>.execute-api.ap-south-1.amazonaws.com/?user=<userName>"
```

### POST

Increment the visit count for a user

```bash
# Replace <api-id> and <userName> accordingly
curl -X POST "https://<api-id>.execute-api.ap-south-1.amazonaws.com/" \
  -H "Content-Type: application/json" \
  -d '{"user": "userName"}'
```

## 📜 License

MIT — feel free to use and modify.
