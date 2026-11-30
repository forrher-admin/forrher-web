type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
};

export async function sendResendEmail(input: SendEmailInput) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();

  if (!apiKey || !from) {
    return { sent: false as const, reason: "missing_env" as const };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: input.subject,
        text: input.text,
      }),
    });

    if (!response.ok) {
      console.error("[resend]", response.status, await response.text());
      return { sent: false as const, reason: "api_error" as const };
    }

    return { sent: true as const };
  } catch (error) {
    console.error("[resend]", error);
    return { sent: false as const, reason: "network_error" as const };
  }
}
