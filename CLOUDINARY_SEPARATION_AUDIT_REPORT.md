# Cloudinary Media Architecture

## Current provider mapping

| Workflow | Provider |
| --- | --- |
| Portfolio and shop images | Image Cloudinary account |
| Blog videos | Video Cloudinary account |

The backend reads each account from its own server-side environment variables. Blog videos use a backend-generated signature for direct browser uploads. Image and video SDK calls pass account-specific configuration and resource types, preventing one account from overriding the other's credentials.

## Upload and data handling

- Blog video uploads are sent as the `video` resource type and validated against the configured video cloud name.
- The database stores the secure URL, public ID, asset ID, version, format, dimensions, and duration when available.
- Existing non-Cloudinary media references are preserved and are not rewritten or deleted automatically. They require a verified source asset before migration.
- Production environment templates declare the image and video account variables separately. Secret values must be supplied through the hosting provider's secret environment settings.

## Verification

Run backend checks from `backend/` and frontend checks from the repository root. Live provider and production checks must be reported separately from local configuration and test results.
