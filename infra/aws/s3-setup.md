# S3 Setup for Recordings

1. Create private bucket, e.g., `hireflow-recordings`.
2. Enable bucket versioning + lifecycle to archive old recordings.
3. Create IAM user/role with scoped access to this bucket only.
4. Set `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `S3_BUCKET`.
5. Generate pre-signed upload URLs from `recording-service`.
