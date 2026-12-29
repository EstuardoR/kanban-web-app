//? Lambda entry, wrappea app con serverless-http
import serverless from "serverless-http";
import {
  APIGatewayProxyEventV2,
  APIGatewayProxyResultV2,
  Context,
} from "aws-lambda";
import app from "./app";

// ? FASE INIT: Se envuelve la app una sola vez al iniciar el contenedor
const expressHandler = serverless(app);

// ? FASE INVOKE: Se ejecuta en cada petición entrante
export const handler = async (
  event: APIGatewayProxyEventV2,
  context: Context,
): Promise<APIGatewayProxyResultV2> => {
  context.callbackWaitsForEmptyEventLoop = false;

  return (await expressHandler(event, context)) as APIGatewayProxyResultV2;
};
