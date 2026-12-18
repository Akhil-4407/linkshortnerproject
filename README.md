This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Short-link redirects and clicks

The `/<shortCode>` route looks up `links.shortCode`, records a click, and sends visitors to `links.destinationUrl`. Short links are public and do not require a Clerk session. Click recording uses a Server Action, so visitors need JavaScript enabled; the page also provides a manual destination link.

The dashboard shows the total recorded clicks for each link.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Database

Set `DATABASE_URL` to your Neon PostgreSQL connection string. The dashboard reads and writes the existing `links` table using its `userId`, `destinationUrl`, `shortCode`, `createdAt`, and `updatedAt` columns.

Users choose a globally unique short-link slug when creating a link and can change it later. Slugs are limited to 16 characters, use letters, numbers, and hyphens, and normalize spaces or underscores to hyphens. The `dashboard` slug is reserved for the dashboard route.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
