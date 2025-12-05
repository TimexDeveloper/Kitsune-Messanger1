# 狐 (Fox) Messenger

A full-featured web messenger built with Next.js 14, TypeScript, and Tailwind CSS. Supports guest accounts, full authentication, private messaging, image sharing, and video/voice call interfaces.

## Features

- **Guest Accounts**: Enter as a guest with a custom name
- **Full Authentication**: NextAuth.js integration with OAuth providers
- **Private Messaging**: Real-time chat between users
- **Image Sharing**: Upload and share images using Vercel Blob storage
- **Dark Theme**: Default dark theme with orange accent colors
- **Responsive Design**: Mobile-friendly interface
- **Vercel-Native**: Optimized for Vercel deployment

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Vercel Postgres / Prisma
- **Authentication**: NextAuth.js
- **Storage**: Vercel Blob
- **Deployment**: Vercel

## Local Development

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL database (local or Vercel Postgres)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/fox-messenger.git
cd fox-messenger
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/fox_messenger"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Important Notes

⚠️ **Environment Variables Required for Build:**
Before running `npm run build` or deploying to Vercel, ensure all required environment variables are set. The build process will fail if `DATABASE_URL`, `NEXTAUTH_SECRET`, or other required variables are missing.

For Vercel deployment, set these variables in your project settings **before** the first build.

## Deployment to Vercel

### Step 1: Prepare Your Repository

1. Create a new repository on GitHub
2. Push your code to the repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/fox-messenger.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js settings

### Step 3: Set Up Vercel Postgres

1. In your Vercel project dashboard, go to the "Storage" tab
2. Click "Create Database" → "Postgres"
3. Choose your database name and region
4. Click "Create" and wait for provisioning
5. Copy the `DATABASE_URL` from the ".env.local" tab

### Step 4: Set Up Vercel Blob (for image uploads)

1. In your Vercel project dashboard, go to the "Storage" tab
2. Click "Create Database" → "Blob"
3. Choose your store name
4. Click "Create" and wait for provisioning
5. Copy the `BLOB_READ_WRITE_TOKEN` from the ".env.local" tab

### Step 5: Configure Environment Variables

In your Vercel project settings:

1. Go to "Settings" → "Environment Variables"
2. Add the following variables:

**Required:**
- `DATABASE_URL`: From Vercel Postgres
- `NEXTAUTH_SECRET`: Generate a random secret (you can use `openssl rand -base64 32`)
- `BLOB_READ_WRITE_TOKEN`: From Vercel Blob

**Optional (for OAuth):**
- `GOOGLE_CLIENT_ID`: Your Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret

**Note:** `NEXTAUTH_URL` is automatically set by Vercel.

### Step 6: Deploy

1. Push your changes to GitHub
2. Vercel will automatically redeploy
3. Your app will be live at `https://your-project-name.vercel.app`

## Environment Variables

| Variable | Description | Required | Source |
|----------|-------------|----------|--------|
| `DATABASE_URL` | PostgreSQL connection string | Yes | Vercel Postgres |
| `NEXTAUTH_URL` | Base URL for NextAuth | Auto | Vercel |
| `NEXTAUTH_SECRET` | Secret key for JWT | Yes | Generate |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token | Yes | Vercel Blob |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | No | Google Console |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | No | Google Console |

## Project Structure

```
fox-messenger/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication page
│   ├── chat/              # Chat interface
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   └── prisma.ts         # Database client
├── prisma/               # Database schema
├── public/               # Static assets
├── .vercel/              # Vercel configuration
├── vercel.json           # Additional Vercel config
├── .env.example          # Environment variables template
└── README.md             # This file
```

## API Routes

- `GET/POST /api/auth/[...nextauth]` - NextAuth.js authentication
- `GET /api/users` - Get all users
- `GET/POST /api/messages` - Get/send messages
- `POST /api/upload` - Upload images

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## License

MIT License - see LICENSE file for details