"use client";

import { useActionState } from "react";
import { subscribeToForecast } from "../actions/subscribeToForecast";

const initialState = { message: "" };

export default function SubscribeForm() {
  const [state, action] = useActionState(subscribeToForecast, initialState);

  return (
    <form action={action}>
      <p className="text-heading-6 text-text-muted mb-3">
        Want to get a daily forecast?
      </p>

      <div className="flex gap-3">
        <label htmlFor="email" className="sr-only">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your e-mailaddress"
          required
          className="flex-1 border border-line px-3 py-2 text-description text-text"
          aria-describedby={state.message ? "subscribe-status" : undefined}
        />
        <button
          type="submit"
          className="bg-brand text-text-inverted px-4 py-2 text-description font-medium"
        >
          Submit
        </button>
      </div>

      <p id="subscribe-status" role="status" className="mt-2 text-description text-text-muted min-h-5">
        {state.message}
      </p>
    </form>
  );
}
