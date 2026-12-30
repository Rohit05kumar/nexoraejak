# NEXORA Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Any path not explicitly matched is denied for both read and write.
2. **Public Content Visibility**: Public visitors (`unauthenticated` or non-admin signed-in users) may only read `projects` where `isPublished == true`, `templates` where `isActive == true`, and the single document `/siteSettings/global`.
3. **Strict PII Isolation**: Documents in `enquiries` contain client PII (`email`, `whatsappNumber`, `fullName`). Public visitors may ONLY `create` a new enquiry (strictly validated with `status == 'New'` and `request.time` timestamps). Public and non-admin signed-in users can NEVER `get`, `list`, `update`, or `delete` enquiries.
4. **Zero Privilege Escalation**: Only verified administrators (`request.auth.token.email_verified == true` and either matching the bootstrapped owner email or existing in `/adminUsers/{uid}`) can mutate `projects`, `templates`, `siteSettings`, `adminUsers`, or read/manage `enquiries`.
5. **Immutable Timestamps & Keys**: `createdAt` must equal `request.time` on creation and cannot change on update. `updatedAt` must equal `request.time` on create and update. Unexpected "ghost" fields are rejected by `hasAll` + `hasOnly` on create and `affectedKeys().hasOnly(...)` on update.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Shadow Field Injection on Enquiry**: `{ ...validEnquiry, isAdmin: true, priority: 'vip' }` → Rejected by `hasOnly`.
2. **Status Shortcutting on Enquiry Create**: `{ ...validEnquiry, status: 'Closed' }` → Rejected by `status == 'New'`.
3. **Client Timestamp Forgery on Project**: `{ ...validProject, createdAt: Timestamp('2020-01-01') }` → Rejected by `createdAt == request.time`.
4. **Unverified Admin Email Spoofing**: Authenticated user with `email: 'rohit331759@gmail.com'`, `email_verified: false` reading `/enquiries` → Rejected by `email_verified == true`.
5. **Public PII Scraping**: Unauthenticated `list` on `/enquiries` → Rejected by `isAdmin()`.
6. **Non-Admin Enquiry Read**: Signed-in normal user `get` on `/enquiries/{id}` → Rejected by `isAdmin()`.
7. **Self-Assigned Admin Role**: Signed-in normal user `create` on `/adminUsers/{ownUid}` with `{ role: 'owner' }` → Rejected by `isAdmin()`.
8. **ID Poisoning**: `create` on `/projects/<150-char-junk$id>` → Rejected by `isValidId()`.
9. **Unbounded Array Exhaustion**: `create` on `/projects/valid` with `features: [13 strings]` → Rejected by `features.size() <= 12`.
10. **Ghost Field on Update**: Admin `update` on `/enquiries/{id}` modifying `email` or adding `hacked: true` → Rejected by `affectedKeys().hasOnly(['status', 'updatedAt'])`.
11. **Value Poisoning on Update**: Admin `update` on `/enquiries/{id}` setting `status: 12345` → Rejected by `isValidEnquiry()`.
12. **Draft Project Leak**: Unauthenticated `get` on `/projects/{id}` where `isPublished == false` → Rejected by `resource.data.isPublished == true || isAdmin()`.
