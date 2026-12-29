//? Lambda entry, wrappea app con serverless-http
import serverless from "serverless-http";
import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from "aws-lambda";
import app from "./app";

// ? FASE INIT: Se envuelve la app una sola vez al iniciar el contenedor
const expressHandler = serverless(app);

// ? FASE INVOKE: Se ejecuta en cada petición entrante
export const handler = async (
  event: APIGatewayProxyEvent,
  context: Context,
): Promise<APIGatewayProxyResult> => {
  context.callbackWaitsForEmptyEventLoop = false;

  return (await expressHandler(event, context)) as APIGatewayProxyResult;
};
