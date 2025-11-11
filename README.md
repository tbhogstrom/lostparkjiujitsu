# Lost Park Jiu Jitsu Website

A modern, responsive website for Lost Park Jiu Jitsu built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional design with a black and red color scheme
- **Fully Responsive**: Optimized for all devices - mobile, tablet, and desktop
- **Multiple Pages**:
  - Home - Hero section with compelling CTAs
  - About - Gym story, values, and instructor profiles
  - Programs - Detailed information about all training programs
  - Schedule - Complete weekly class schedule
  - Pricing - Membership options and pricing plans
  - Contact - Contact form and gym information
- **Built with Modern Stack**:
  - Next.js 14 with App Router
  - TypeScript for type safety
  - Tailwind CSS for styling
  - Optimized for Vercel deployment

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd lostparkjiujitsu
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

This project is optimized for deployment on Vercel:

### Option 1: Deploy via GitHub (Recommended)

1. Push your code to a GitHub repository
2. Visit [Vercel](https://vercel.com)
3. Sign up or log in with your GitHub account
4. Click "New Project"
5. Import your GitHub repository
6. Vercel will automatically detect Next.js and configure the build settings
7. Click "Deploy"
8. Your site will be live in minutes!

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy your site

### Custom Domain Setup

1. In your Vercel project dashboard, go to "Settings" > "Domains"
2. Add your custom domain: `lostparkjiujitsu.com`
3. Follow Vercel's instructions to configure your DNS settings
4. Vercel will automatically provision SSL certificates

## Customization

### Update Contact Information

Edit the following files to update contact information:
- `components/Footer.tsx` - Footer contact details
- `app/contact/page.tsx` - Contact page information

### Update Content

- **Homepage**: Edit `app/page.tsx`
- **About Page**: Edit `app/about/page.tsx`
- **Programs**: Edit `app/programs/page.tsx`
- **Schedule**: Edit `app/schedule/page.tsx`
- **Pricing**: Edit `app/pricing/page.tsx`

### Update Colors

The site uses a black and red color scheme. To change colors, update the Tailwind classes:
- Red accent: `bg-red-600`, `text-red-600`, etc.
- Can be changed to any Tailwind color (blue, green, purple, etc.)

### Add Images

Replace the placeholder sections with actual images:
1. Add images to the `public` folder
2. Import and use `next/image` component in your pages
3. Example: `<Image src="/your-image.jpg" alt="Description" width={800} height={600} />`

## Project Structure

```
lostparkjiujitsu/
├── app/
│   ├── about/page.tsx       # About page
│   ├── contact/page.tsx     # Contact page
│   ├── pricing/page.tsx     # Pricing page
│   ├── programs/page.tsx    # Programs page
│   ├── schedule/page.tsx    # Schedule page
│   ├── layout.tsx           # Root layout with nav & footer
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/
│   ├── Navigation.tsx       # Header navigation
│   └── Footer.tsx           # Footer component
├── public/                  # Static assets
└── package.json
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Icons**: Heroicons (via inline SVG)

## To-Do / Future Enhancements

- [ ] Add actual images for gym, instructors, and classes
- [ ] Integrate contact form with email service (e.g., SendGrid, Resend)
- [ ] Add Google Maps embed with actual location
- [ ] Connect social media links to actual accounts
- [ ] Add blog section for technique tips and gym updates
- [ ] Integrate online scheduling/booking system
- [ ] Add member portal for existing members
- [ ] Implement dark mode toggle
- [ ] Add testimonials section
- [ ] Create gallery page with photos and videos

## Support

For issues or questions, contact: info@lostparkjiujitsu.com

## License

Copyright © 2025 Lost Park Jiu Jitsu. All rights reserved.
