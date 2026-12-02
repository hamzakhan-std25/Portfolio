# Hamza Khan | Full-Stack & AI Integration Developer

Personal portfolio for Hamza Khan, a full-stack software developer based in Islamabad, Pakistan. The site presents production web applications, AI integrations, real-time systems, experience, technical skills, and contact information in a single-page experience.

## Highlights

- Full-stack applications built with React, Next.js, TypeScript, Node.js, and MongoDB
- AI features including RAG pipelines, semantic search, LLM assistants, and streamed AI chat
- Headless eCommerce integrations with WordPress, WooCommerce, GraphQL, and Shopify
- Real-time services using WebSockets, Supabase, Redis, Prisma, and Docker
- Responsive UI with Tailwind CSS, Framer Motion, and accessible interaction patterns
- Portfolio content centralized in typed files under `src/data/`

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| [TaskConnect](https://tasker-app-hazel.vercel.app/) | Geospatial services marketplace with Gemini semantic search and MongoDB Vector Search. | [Demo](https://tasker-app-hazel.vercel.app/) - [Code](https://github.com/TaskConnect-Team/Tasker) |
| [Part Plumbing](https://parts-plumbing.vercel.app/) | Headless Next.js storefront with GraphQL commerce data and a RAG support assistant. | [Demo](https://parts-plumbing.vercel.app/) - [Code](https://github.com/hamzakhan-std25/Parts-Plumbing) |
| [AI Real-Time Chat](https://chat-bot-beige-chi.vercel.app/) | Installable AI chat PWA with WebSocket token streaming, voice messages, and offline support. | [Demo](https://chat-bot-beige-chi.vercel.app/) - [Code](https://github.com/hamzakhan-std25/chat-interface-react-tailwind) |
| [ProfileIQ](https://profileiq.dev) | Responsive analytics product site for a TikTok intelligence platform. | [Live site](https://profileiq.dev) - [Code](https://github.com/hamzakhan-std25/profileiq) |
| Station Hub | Multi-tenant EV and automotive service platform with FastAPI, Firestore, RBAC, and typed data contracts. | [Code](https://github.com/hamzakhan-std25/station-hub) |

## Tech Stack

- **Frontend:** React, Next.js, TypeScript, JavaScript, Tailwind CSS, Framer Motion, shadcn/ui
- **Backend:** Node.js, Express.js, REST APIs, WebSockets, GraphQL
- **Data:** MongoDB, PostgreSQL, MySQL, Supabase, Pinecone, Prisma, Redis, Firestore
- **AI:** RAG, semantic search, Gemini, OpenAI, Groq, MongoDB Vector Search
- **Auth and delivery:** JWT, OAuth 2.0, RBAC, Firebase, Docker, GitHub Actions, Vercel
- **Testing:** Jest, Cypress, Vitest, Playwright, Postman

## Portfolio Sections

The single-page site includes:

- Animated introduction with role highlights and AI pipeline visualization
- About section with expertise, education, and certifications
- Terminal-style engineering overview
- Interactive technology constellation
- Professional experience timeline
- Project case studies with architecture and demo links
- EmailJS-powered contact form
- GitHub, email, and social profile links

## Getting Started

### Requirements

- Node.js 18.17 or later
- npm
- EmailJS account credentials for the contact form

### Installation

```bash
npm install
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_POSTHOG_KEY=phc_your_api_key
NEXT_PUBLIC_POSTHOG_HOST=your_posthog_host
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Serve the production build
npm run lint     # Run Next.js linting
npx tsc --noEmit # Run the TypeScript check
```

## Project Structure

```text
src/
  app/              # App Router entry point, layout, metadata, and global styles
  components/       # Portfolio sections and reusable UI
  data/             # Typed profile, experience, project, and skill content
  utils/            # Shared utilities
public/
  files/            # Resume and downloadable assets
  media/projects/   # Project thumbnails and case-study media
```

Personal content belongs in `src/data/`; components consume that data to keep the presentation layer maintainable.

## Resume and Contact

- [Download Hamza Khan's resume](/files/Hamza_Khan_CV.pdf)
- Email: [hamzakhan.cs25@gmail.com](mailto:hamzakhan.cs25@gmail.com)
- GitHub: [hamzakhan-std25](https://github.com/hamzakhan-std25)
- Location: Islamabad, Pakistan

## License

This repository contains personal portfolio work and content. Please do not reuse personal information, project copy, or media without permission.
