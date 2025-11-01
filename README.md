# Trellis Nonprofit Homepage

A modern, responsive homepage for Trellis, a nonprofit organization supporting recovery through meaningful employment.

## Features

- **Modern Design**: Clean, professional design using Trellis brand colors (sage green and earthy brown)
- **Fully Responsive**: Works beautifully on all devices
- **Accessible**: Built with accessibility best practices
- **Performance**: Optimized for fast load times
- **SEO Friendly**: Proper meta tags and semantic HTML

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Responsive Design** - Mobile-first approach

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

Build the production version:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Homepage
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── Mission.tsx     # Mission/problem section
│   ├── ProgramModel.tsx # Program details
│   ├── Team.tsx        # Team members
│   ├── Impact.tsx      # Impact and funding info
│   ├── Donate.tsx      # Donation section
│   └── Footer.tsx      # Footer
└── package.json
```

## Customization

### Colors

Brand colors are defined in `tailwind.config.ts`:
- `trellis.brown` - Muted brown/tan (#8B7355)
- `trellis.green` - Sage green (#6B8E6B)
- `trellis.dark` - Dark accent (#2C2C2C)
- `trellis.light` - Light background (#F5F5F0)

### Content

Edit the component files in the `components/` directory to update content.

## Next Steps

- [ ] Connect donation form to payment processor (Stripe, PayPal, etc.)
- [ ] Add contact form functionality
- [ ] Integrate with CMS for easier content management
- [ ] Add blog/news section
- [ ] Set up analytics
- [ ] Add actual logo images (currently using SVG placeholders)

## License

Copyright © 2025 Trellis. All rights reserved.
