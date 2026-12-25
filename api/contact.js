import { env } from "node:process";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
      return new Response(null, { status: 415 });
    }

    const body = await request.json().catch(() => null);
    const { fullName, email, companyName = "", service = "", projectDetails } = body ?? {};
    const fields = [fullName, email, companyName, service, projectDetails];
    if (
      fields.some((value) => typeof value !== "string") ||
      !fullName.trim() || fullName.length > 100 ||
      !projectDetails.trim() || projectDetails.length > 5000 ||
      companyName.length > 150 || service.length > 100 ||
      email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
    ) {
      return new Response(null, { status: 400 });
    }

    if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
      return new Response(null, { status: 503 });
    }

    try {
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.RESEND_FROM_EMAIL,
          to: ["dhilabs82@gmail.com"],
          reply_to: email,
          subject: "New project inquiry from the Dhilabs website",
          text: [
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Company: ${companyName || "Not provided"}`,
            `Service: ${service || "Not specified"}`,
            "",
            projectDetails,
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (result.ok && (await result.json()).id) {
        return Response.json({ success: true });
      }
      console.error("Resend rejected contact submission", result.status);
    } catch (error) {
      console.error("Resend request failed", error.name);
    }
    return new Response(null, { status: 502 });
  },
};
