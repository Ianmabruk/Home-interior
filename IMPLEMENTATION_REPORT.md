# Media Integration Implementation

## Active storage

- Portfolio, shop, and other image workflows use the dedicated Image Cloudinary account.
- Blog video uploads use the separate Video Cloudinary account through server-signed direct uploads.
- Account-specific credentials are kept in backend environment configuration and are never exposed to frontend build variables.
- Video upload metadata and secure delivery URLs are persisted with their blog records.

## Legacy data

Existing blog rows and media references are preserved. No production records are deleted or rewritten as part of this integration cleanup. Non-Cloudinary references require locating and verifying the original asset before migration; the application does not fabricate replacement URLs.

## Operational checks

Use the backend health endpoint to verify server/database readiness. Test account authentication, uploads, asset delivery, and production configuration independently. A local upload does not by itself verify the production hosting environment.
