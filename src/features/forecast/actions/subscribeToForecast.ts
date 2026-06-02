"use server";

import { SubscribeResponseSchema } from "../schema/forecast.scheme";

type SubscribeActionState = {
  message: string;
};

export async function subscribeToForecast(
  _previousState: SubscribeActionState,
  formData: FormData,
): Promise<SubscribeActionState> {
  const result = SubscribeResponseSchema.safeParse({
    email: formData.get("email"),
  });

  if (!result.success) {
    return {
      message: result.error.issues[0]?.message ?? "Email is required",
    };
  }

  const { email } = result.data;

  const res = await fetch("https://dept-frontend-case.deptagency.com/api/post-subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  if (res.ok) {
    return {
      message: "E-mail subscribed successfully",
    };
  }

  if (res.status === 400) {
    return {
      message: "E-mail not valid",
    };
  }

  return {
    message: "Failed to subscribe to forecast",
  };
}