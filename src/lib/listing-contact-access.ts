export async function readSellerPhoneForSignedInUser(
  isSignedIn: boolean,
  readPhone: () => Promise<string | null>,
): Promise<string | null> {
  if (!isSignedIn) return null;
  return readPhone();
}
