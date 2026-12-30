import { NextResponse } from "next/server";
import { contactValidation } from "../../validations/contact";

const MAX_BODY_LENGTH = 20000;

const fail = (message, status) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(req) {
  let values;
  try {
    const body = await req.text();
    if (body.length > MAX_BODY_LENGTH) {
      return fail("Your message is too long", 413);
    }
    values = await contactValidation.validate(JSON.parse(body), {
      stripUnknown: true,
    });
  } catch (error) {
    return fail(
      error.name === "ValidationError" ? error.message : "Invalid request",
      400
    );
  }

  const domain = process.env.NEXT_PUBLIC_DOMAIN;
  const auth = process.env.CONTACT_BASIC_AUTH;
  if (!domain || !auth) {
    console.error("NEXT_PUBLIC_DOMAIN or CONTACT_BASIC_AUTH is not set");
    return fail("Something went wrong, please try again later", 500);
  }

  try {
    const res = await fetch(`${domain}/api/contact-us/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(15000),
    });

    if (res.status === 401 || res.status === 403) {
      throw new Error(`backend rejected the login (${res.status})`);
    }

    const data = await res.json();
    return NextResponse.json(
      { success: Boolean(data.success), message: data.message },
      { status: res.status }
    );
  } catch (error) {
    console.error("Contact form could not reach the backend:", error.message);
    return fail("Server error, please try again", 502);
  }
}
