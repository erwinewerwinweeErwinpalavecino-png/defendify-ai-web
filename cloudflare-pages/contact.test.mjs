import assert from "node:assert/strict";
import { test } from "node:test";
import { onRequest, onRequestPost } from "./functions/api/contact.js";

const base = "https://defendify.erwinpalavecino.com";
const form = {
  name: "Nombre de prueba",
  role: "Seguridad",
  company: "Organización de prueba",
  email: "test@example.com",
  country: "Chile",
  service: "Offensive Security & PTaaS",
  website: "",
};
const configured = {
  RESEND_API_KEY: "test-key",
  CONTACT_FROM_EMAIL: "from@example.com",
  CONTACT_TO_EMAIL: "to@example.com",
};

function post(data, { origin = base, type = "application/json", env = {} } = {}) {
  const request = new Request(base + "/api/contact", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": type },
    body: JSON.stringify(data),
  });
  return onRequestPost({ request, env });
}

test("returns the correct status without transmitting rejected or unconfigured requests", async () => {
  assert.equal(onRequest().status, 405);
  assert.equal((await post(form, { origin: "https://example.net" })).status, 403);
  assert.equal((await post(form, { type: "text/plain" })).status, 415);
  assert.equal((await post({ ...form, website: "spam" })).status, 400);
  assert.equal((await post({ ...form, company: "x".repeat(4096) })).status, 400);
  assert.equal((await post(form)).status, 503);
});

test("confirms only when the provider returns a receipt", async (context) => {
  const provider = context.mock.method(globalThis, "fetch", async (_url, request) => {
    const data = JSON.parse(request.body);
    assert.equal(data.reply_to, form.email);
    assert.equal(data.to[0], configured.CONTACT_TO_EMAIL);
    return Response.json({ id: "test-id" });
  });
  const result = await post(form, { env: configured });
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { ok: true });
  assert.equal(provider.mock.callCount(), 1);

  provider.mock.mockImplementation(async () => Response.json({}));
  assert.equal((await post(form, { env: configured })).status, 502);
});
