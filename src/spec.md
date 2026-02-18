# Specification

## Summary
**Goal:** Secure admin authentication by storing only salted password hashes in the backend, issuing session tokens for admin/CMS actions, and adding a CMS UI to reset the admin password using the current password.

**Planned changes:**
- Update the Motoko backend to store a salted one-way hash of the admin password (with system-generated random salt and needed verification parameters) and never persist or return plaintext passwords.
- Add/upgrade backend admin login to verify passwords server-side and return an opaque session token; require a valid session token for all admin/CMS operations and reject unauthorized requests.
- Add logout/session invalidation behavior so tokens can no longer be used after logout.
- Add a CMS password reset UI (current password, new password, confirm new password) with English validation and error messages, calling a backend method that verifies the old password before changing it with a new salt + hash.
- Invalidate existing sessions after a successful password change (or force re-login) to prevent continued use of previously issued session tokens.

**User-visible outcome:** Admins can log in securely without storing plaintext passwords, access CMS features only while authenticated via a session token, and change the admin password from the CMS by entering the current password and a new password.
