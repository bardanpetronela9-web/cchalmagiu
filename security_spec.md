# Security Specification — Centru Creștin Hălmagiu Backstage

## 1. Data Invariants
- `/messages/{messageId}`:
  - Public visitors may **only create** valid messages (`type` in `['prayer', 'contact']`, `consent == true`, `status == 'unread'`, `createdAt == request.time`, no extra keys, all string lengths strictly bounded).
  - For `contact` messages, `name` must be non-empty (`>= 1`). For `prayer` messages, `name` and `contact` may be empty (anonymous prayer allowed).
  - Only a verified administrator (`bardan.robert1982@yahoo.com` with `email_verified == true`, or a document in `/admins/{uid}`) may **read, list, update status, or delete** messages.
  - Admins updating a message may only modify `['status', 'updatedAt']`, preserving `createdAt`, `type`, `name`, `contact`, `subject`, `message`, and `consent`, with `updatedAt == request.time`.
- `/admins/{adminUid}`:
  - Never writable from client SDKs.
  - Readable only by the matching authenticated user (`request.auth.uid == adminUid`) or an existing admin.
- Default-deny catch-all (`match /{document=**} { allow read, write: if false; }`).

## 2. The "Dirty Dozen" Adversarial Payloads (all MUST return `PERMISSION_DENIED`)
1. **Unauthenticated read/list** on `/messages` or `/messages/abc123`.
2. **Non-admin Google user read/list** (`other@gmail.com`, `email_verified: true`) on `/messages`.
3. **Spoofed unverified admin read** (`bardan.robert1982@yahoo.com`, `email_verified: false`) on `/messages`.
4. **Ghost field injection** on create (`isAdmin: true` or `extra: "x"`).
5. **Pre-approved / skipped status** on create (`status: "read"` or `status: "archived"`).
6. **Missing GDPR consent** on create (`consent: false`).
7. **Forged client timestamp** on create (`createdAt` != `request.time`).
8. **Oversized message payload** on create (`message.size() > 4000`).
9. **Invalid document ID poisoning** on create (`messageId = "bad id/with spaces$"` or `size() > 128`).
10. **Non-admin update** of message `status`.
11. **Admin immutable field overwrite** on update (changing `message` or `createdAt`).
12. **Client self-escalation** attempting to create `/admins/{uid}`.

## 3. Red Team Audit Verification
- **Shadow Update Test**: Blocked by `keys().hasOnly(...)` on create and `affectedKeys().hasOnly(['status', 'updatedAt'])` on update.
- **Email Spoofing Test**: Blocked by `request.auth.token.email_verified == true`.
- **PII Blanket Test**: Public and non-admin authenticated `get` / `list` are strictly denied.
- **Query Trust Test**: `allow list: if isAdmin();` enforces role directly in Firestore rules.
- **Value Poisoning Test**: `isValidMessage(incoming())` wraps `update` and validates `status` allowlist and `updatedAt == request.time`.
