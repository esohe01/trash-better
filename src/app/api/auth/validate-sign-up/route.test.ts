import { describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/auth/validate-sign-up/route";

describe("sign-up validation response", () => {
  it("does not return or log the password", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    const response = await POST(new Request("http://localhost/api/auth/validate-sign-up", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Sample User", email: "sample@example.test", phone: "+2348000000000", password: "sample-password-123" }),
    }));
    const body = await response.text();
    expect(response.status).toBe(200);
    expect(body).not.toContain("sample-password-123");
    expect(body).not.toContain("password");
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });

  it("returns only field errors for invalid credentials", async () => {
    const response = await POST(new Request("http://localhost/api/auth/validate-sign-up", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "A", email: "invalid", phone: "bad", password: "short" }),
    }));
    const body = await response.text();
    expect(response.status).toBe(400);
    expect(body).toContain("fields");
    expect(body).not.toContain("short");
  });
});
