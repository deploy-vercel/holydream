import "server-only";
import { createHash, randomInt } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "token";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to a random string of at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export type SessionPayload = { uid: number; v: 1 };

export async function signSession(uid: number) {
  return new SignJWT({ uid, v: 1 } satisfies SessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .setAudience("dashboard")
    .sign(secretKey());
}

export async function verifySessionToken(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify<SessionPayload>(token, secretKey(), {
      algorithms: ["HS256"],
      audience: "dashboard",
    });
    return typeof payload.uid === "number" ? payload : null;
  } catch {
    return null;
  }
}

export async function createSession(uid: number) {
  const token = await signSession(uid);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function readSession() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/* --------------------------------- Captcha -------------------------------- */

const hashAnswer = (answer: number) =>
  createHash("sha256").update(`${answer}:${process.env.AUTH_SECRET}`).digest("base64url");

/** Simple arithmetic challenge; the answer is stored hashed inside a short-lived signed token. */
export async function createCaptcha() {
  const a = randomInt(2, 10);
  const b = randomInt(2, 10);
  const token = await new SignJWT({ h: hashAnswer(a * b) })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("10m")
    .setAudience("captcha")
    .sign(secretKey());
  return { question: `${a} × ${b} = ?`, label: `What is ${a} × ${b}?`, token };
}

export async function verifyCaptcha(token: string, answer: string) {
  try {
    const { payload } = await jwtVerify<{ h: string }>(token, secretKey(), {
      algorithms: ["HS256"],
      audience: "captcha",
    });
    return payload.h === hashAnswer(Number.parseInt(answer, 10));
  } catch {
    return false;
  }
}
