import { sendNotification } from "web-push";
import { db } from "./db";

export function pushEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

type Notification = { title: string; body: string; url: string };

export async function sendPush(userId: string, notification: Notification) {
  const subscriptions = await db.pushSubscription.findMany({ where: { userId } });
  await Promise.all(
    subscriptions.map(async (subscription) => {
      try {
        await sendNotification(
          {
            endpoint: subscription.endpoint,
            keys: { p256dh: subscription.p256dh, auth: subscription.auth },
          },
          JSON.stringify(notification),
          {
            vapidDetails: {
              subject: process.env.VAPID_SUBJECT || "mailto:beheer@postmaatje.local",
              publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
              privateKey: process.env.VAPID_PRIVATE_KEY!,
            },
          },
        );
      } catch (error) {
        // 404 and 410 mean the browser dropped the subscription.
        const status = (error as { statusCode?: number }).statusCode;
        if (status === 404 || status === 410) {
          await db.pushSubscription.delete({ where: { id: subscription.id } });
        } else {
          console.error("Push failed with status", status);
        }
      }
    }),
  );
}
