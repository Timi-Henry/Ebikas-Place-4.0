import {
  EnvironmentConfigurationError,
  getClerkEnvironment,
  getClerkWebhookEnvironment,
  getCloudinaryEnvironment,
  getCronSecret,
  getOrderNotificationEnvironment,
  getSiteUrl,
  getTransactionalEmailEnvironment,
} from "@/lib/server/env";
import { getDb } from "@/lib/server/mongodb";
import { createRequestContext, withRequestId } from "@/lib/server/request-security";
import { logServerError } from "@/lib/server/safe-errors";

export const dynamic = "force-dynamic";

const configurationChecks = [
  ["site-origin", getSiteUrl],
  ["clerk", getClerkEnvironment],
  ["clerk-webhook", getClerkWebhookEnvironment],
  ["cloudinary", getCloudinaryEnvironment],
  ["cron", getCronSecret],
  ["order-email", getOrderNotificationEnvironment],
  ["transactional-email", getTransactionalEmailEnvironment]
] as const;

export async function GET(request: Request) {
  const context = createRequestContext(request);
  let failedCheck: string = "database";

  try {
    for (const [name, check] of configurationChecks) {
      failedCheck = name;
      check();
    }
    failedCheck = "database";
    const db = await getDb();
    await db.command({ ping: 1 });
    return withRequestId(
      Response.json(
        { status: "ready", requestId: context.requestId },
        { headers: { "cache-control": "no-store" } }
      ),
      context.requestId
    );
  } catch (error) {
    logServerError(error, {
      ...context,
      event: "readiness_check_failed",
      metadata: {
        failedCheck,
        configurationFields: error instanceof EnvironmentConfigurationError ? error.variables.join(",") : undefined
      }
    });
    return withRequestId(
      Response.json(
        { status: "unavailable", requestId: context.requestId },
        { status: 503, headers: { "cache-control": "no-store", "retry-after": "10" } }
      ),
      context.requestId
    );
  }
}

export function HEAD(request: Request) {
  return GET(request).then((response) => new Response(null, { status: response.status, headers: response.headers }));
}
