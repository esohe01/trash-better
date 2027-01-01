import { describe, expect, it, vi } from "vitest";
import { readSellerPhoneForSignedInUser } from "@/lib/listing-contact-access";

describe("listing contact access", () => {
  it("does not read or return a seller phone for a signed-out visitor", async () => {
    const readPhone = vi.fn(async () => "+2348000000000");
    await expect(readSellerPhoneForSignedInUser(false, readPhone)).resolves.toBeNull();
    expect(readPhone).not.toHaveBeenCalled();
  });

  it("returns the seller phone only when the caller is signed in", async () => {
    const readPhone = vi.fn(async () => "+2348000000000");
    await expect(readSellerPhoneForSignedInUser(true, readPhone)).resolves.toBe("+2348000000000");
    expect(readPhone).toHaveBeenCalledOnce();
  });
});
