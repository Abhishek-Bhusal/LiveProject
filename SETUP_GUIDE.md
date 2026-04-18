# Setup Instructions - TeamTalk with Supabase

## What's Changed

### 1. ✅ Environment Variables (`.env`)
- Added Clerk authentication keys
- Added Supabase PostgreSQL database URLs
- Added Supabase API keys for file storage
- Added LiveKit keys for video chat

### 2. ✅ Database Migration (Prisma)
- Changed from MySQL to PostgreSQL
- Updated `prisma/schema.prisma` to use:
  - `provider = "postgresql"` (was `"mysql"`)
  - `directUrl` for connection pooling
  - Removed `relationMode = "prisma"` (not needed for PostgreSQL)

### 3. ✅ File Storage Migration
- Replaced UploadThing with Supabase Storage
- Created new `/lib/supabase.ts` utility for file uploads
- Updated `components/file-upload.tsx` to use react-dropzone + Supabase

## Setup Next Steps

### 1. Install Supabase Client
```bash
npm install @supabase/supabase-js
```

### 2. Run Database Migrations
```bash
# Generate Prisma client
npx prisma generate

# Push schema to Supabase
npx prisma db push
```

### 3. Create Supabase Storage Buckets
In your Supabase dashboard, create two public buckets:
- **Bucket 1**: `server-images`
  - For server/channel profile images
  - Max file size: 10MB
  - Allowed types: Images (PNG, JPG, GIF, WebP)

- **Bucket 2**: `message-files`
  - For message attachments
  - Max file size: 25MB
  - Allowed types: PDF, PNG, JPG, GIF, WebP

### 4. Set Bucket Permissions
Make sure both buckets are set to **public** so files are accessible via their public URLs.

### 5. (Optional) Remove UploadThing Dependencies
If you want to clean up unused packages:
```bash
npm uninstall @uploadthing/react uploadthing
```

You can also delete these unused files:
- `/app/api/uploadthing/` directory (no longer needed)
- `/lib/uploadthing.ts` (replaced by `/lib/supabase.ts`)

## Important Notes

- **Supabase PostgreSQL**: Database credentials are configured in `.env`
- **File Uploads**: Now handled client-side through Supabase Storage
- **Max File Sizes**: 
  - Server images: 10MB
  - Message files: 25MB
- **Public URLs**: Files are stored with user ID prefixes for organization

## Testing

Run the dev server:
```bash
npm run dev
```

Visit `http://localhost:3000` and test:
1. User signup/login (Clerk)
2. Create server (test image upload)
3. Upload files in chat (test file upload)
