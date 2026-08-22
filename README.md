# Enliven Health Web

Summary We are a digital marketing agency that builds websites for healthcare and aesthetic practices. We are looking for a motion designer who can take a static mock-up and turn it into an animated section on a WordPress site. The project: We have a mock-up of one page section. It has a photo of a person and a set of icons with text next to each one. Right now it does not move. We want it to feel alive. Here is the site mock-up:

Ideas we are open to: The icons move, rotate, or animate as the user scrolls The text opens or pops up when a user clicks or hovers on an icon Anything else you think would look great. We are open to your ideas. Requirements: It must work well on desktop AND mobile. The layouts can be different on each. The text has to stay readable to Google. We need these words indexed for SEO, so the content cannot be locked inside an image or video file. It needs to work on a WordPress site.

اعمل كل اللي مطلوب هنا في الصورة اللي هرفعها دي حرفيا تحولها زي م طالب هنا كده بالداتا اللي في الصوورة ومكتبات gsap علي اعلي مستوي بس يبقي سرييييع
يبقي انيميشن من كل حتة كده والايقونات دائما بتلف في حركة مستمرة مش بتقف والتزم بالحاجات زي النصوص واستخدم انيميشن ل ظهور النصوص وبص حاجات عالمية طده عاوز انبهر حرفيا

## Development

This project uses modern web technologies for fast, animated, SEO-friendly healthcare and aesthetic websites.

**Requirements:**
- Node.js (v18 or higher)
- Bun (package manager)

**Getting Started:**

1. **Install Dependencies:**
   ```sh
   bun install
   ```

2. **Start Development Server:**
   ```sh
   bun run dev
   ```
   The site will be available at `http://localhost:5173`

3. **Build for Production:**
   ```sh
   bun run build
   ```

4. **Preview Production Build:**
   ```sh
   bun run preview
   ```

**Key Features:**
- ✨ GSAP animations for smooth, performant effects
- 🎨 Responsive design (desktop & mobile)
- 📱 Fully SEO-optimized with accessible HTML/text content
- ♿ Accessible UI components (Radix UI)
- 🎭 React 19 with TanStack Router for fast navigation
- 🔧 TypeScript for type safety
- 🛠️ Tailwind CSS for styling
- 📦 Compatible with WordPress integration

**Scripts:**
- `bun run dev` - Development server
- `bun run build` - Production build
- `bun run build:dev` - Development build
- `bun run preview` - Preview production build
- `bun run lint` - ESLint code quality check
- `bun run format` - Prettier code formatting

**Architecture:**
- **`src/routes`** - Page routes and layouts
- **`src/components`** - Reusable UI components
- **`src/lib`** - Utility functions and helpers
- **`src/styles.css`** - Global styling
- **`public`** - Static assets

**SEO & Accessibility:**
All content is rendered as accessible HTML text for search engines to index properly. No content is hidden in images or videos.
