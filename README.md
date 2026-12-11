This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Contact form setup

The contact form saves each submission to Neon PostgreSQL with Prisma and sends an email notification through Resend.

1. Copy `.env.example` to `.env` and set `DATABASE_URL`, `RESEND_API_KEY`, `CONTACT_EMAIL`, and `RESEND_FROM_EMAIL`. Replace every example value with your own credentials.
2. In Resend, verify the sender domain used by `RESEND_FROM_EMAIL`. The example `onboarding@resend.dev` sender is for testing.
3. Run `npm install` to generate the Prisma Client, then `npm run db:push` to create the contact message table in Neon.
4. Run `npm run dev`.

For deployment, add all four variables to your hosting provider's server-side environment settings (for Vercel: **Project → Settings → Environment Variables**) and enable them for the environment you're deploying to. Use a Neon PostgreSQL connection URL for `DATABASE_URL`, a Resend API key for `RESEND_API_KEY`, your inbox for `CONTACT_EMAIL`, and a Resend-verified sender for `RESEND_FROM_EMAIL`. Redeploy after adding or changing variables. Run `npm run db:push` against the production database once to create the contact message table. Keep the database URL and Resend API key private; never use the example values.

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
