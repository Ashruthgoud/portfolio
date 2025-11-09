# Ashruth Goud - Portfolio Website

A modern, responsive portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. This portfolio showcases UI/UX design work, case studies, and professional experience.

## 🚀 Features

- **Modern Design**: Clean, professional design with playful accents
- **Responsive**: Fully responsive design that works on all devices
- **Case Studies**: Detailed case study pages showcasing design process
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Optimized with Next.js 16 App Router

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0.1 (App Router)
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 4.1.17
- **UI Components**: Custom components with ShadCN/UI patterns
- **Animations**: Framer Motion 12.23.24
- **Icons**: Lucide React
- **Fonts**: Inter & Poppins (Google Fonts)

## 📁 Project Structure

```
ashruth-portfolio/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home redirect
│   │   ├── globals.css         # Global styles
│   │   ├── main/               # Main portfolio page
│   │   │   ├── page.tsx
│   │   │   └── components/    # Hero, About, Projects, Contact
│   │   └── case-studies/       # Case study detail pages
│   │       └── [slug]/
│   ├── components/             # Reusable components
│   │   ├── shared/            # Header, Footer
│   │   ├── ui/                # Button, Card
│   │   └── case-studies/       # Case study components
│   ├── data/                   # Data files
│   │   ├── personalInfo.ts    # Personal information
│   │   └── caseStudies.ts     # Case study data
│   ├── lib/                    # Utilities
│   │   ├── utils.ts           # Helper functions
│   │   └── constants.ts       # Constants
│   └── types/                  # TypeScript types
│       └── index.ts
└── public/                      # Static assets
    └── images/                 # Images folder
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd ashruth-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Customization

### Update Personal Information

Edit `src/data/personalInfo.ts` to update:
- Name, title, contact information
- Skills and experience
- Education details
- Social media links

### Add/Edit Case Studies

Edit `src/data/caseStudies.ts` to:
- Add new case studies
- Update existing case studies
- Modify case study content

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:
- Primary colors
- Accent colors
- Playful colors (for special highlights)

### Update Fonts

Fonts are imported in `src/app/globals.css`. Change the Google Fonts import to use different fonts.

## 🎨 Design System

### Colors
- **Primary**: Blue tones (#0ea5e9)
- **Accent**: Teal tones (#14b8a6)
- **Playful**: Red, Teal, Yellow, Mint (for special highlights)

### Typography
- **Headings**: Poppins (Bold, Semi-bold)
- **Body**: Inter (Regular, Medium)

### Spacing
- Uses 8px grid system
- Consistent padding: 24px / 32px / 48px

## 📱 Sections

1. **Hero**: Introduction with call-to-action
2. **About**: Personal information, skills, experience, education
3. **Case Studies**: Featured projects with links to detailed pages
4. **Contact**: Contact form and social links

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Ashruth Goud**
- Email: gopagariashruth@gmail.com
- Phone: +91 9014674011
- Location: Hyderabad, India

---

Built with ❤️ using Next.js and Tailwind CSS

