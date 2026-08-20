# React Tutorial — ready-to-paste chapters

How to use this file:
1. Go to `/admin` (you must be signed in with an admin-role account).
2. Click "New Tutorial".
3. Set **Tutorial Title** = `React`, **Description** = a one-liner like "Learn React from components to routing.", **Icon class** = `devicon-react-original`, **Status** = `published` (or leave as `draft` until you're done).
4. Click "Add Chapter" once per chapter below (11 total). For each one, paste the **Chapter Title** into the title field and everything inside the "Content" fence into the "Chapter Content (Markdown)" textarea — don't include the ```` ````markdown ```` / ```` ```` ```` fence lines themselves, just what's between them.
5. Every chapter below has a "Suggested visual" — paste its HTML into the HTML tab and its CSS into the CSS tab of the Visual Illustration editor (leave the JS tab empty, none of these need it).
6. Click "Save Tutorial" at the end.

---

## Chapter 1

**Chapter Title:** What is React?

**Content:**
````markdown
React is a JavaScript library for building user interfaces. It helps you create websites and web apps using small, reusable pieces called **components** — such as a navigation bar, a search box, or a product card. Each component works independently and can be reused across different parts of the site.

## The Problem React Solves

Before component libraries like React, updating a web page meant writing manual DOM manipulation code:

```javascript
// Vanilla JavaScript — imperative, step by step
const button = document.createElement('button');
button.textContent = 'Clicked 0 times';
let count = 0;
button.addEventListener('click', () => {
  count++;
  button.textContent = `Clicked ${count} times`;
});
document.body.appendChild(button);
```

You have to describe *how* to change the page, one DOM operation at a time. As an app grows, keeping every piece of the DOM in sync with your data by hand becomes error-prone.

React lets you write the same thing **declaratively** — you describe what the UI should look like for the current state, and React figures out how to update the DOM:

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

That `<button>...</button>` syntax mixed into JavaScript is called **JSX**. It looks like HTML, but it compiles down to plain JavaScript function calls (`React.createElement(...)`) — it's a syntax convenience, not a separate templating language.

## Important Distinction: Library vs Framework

React is a *library*, not a framework. A React framework (like Next.js or Remix) is a pre-built layer on top of React that adds opinions and tooling for problems React itself doesn't solve — routing, data loading, server rendering, bundling. React itself only handles the UI layer: turning your component tree into DOM elements and keeping them updated.

This means a plain React app (like the one you're building here) is assembled from React plus whatever other libraries you choose — React Router for routing, Firebase or a REST API for data, etc. — rather than getting all of that out of the box.

React remains the most widely used UI library in 2026, with the deepest ecosystem in the industry — the largest supply of packages, tutorials, tooling, and job postings of any front-end library.
````

**Suggested visual (HTML):**
```html
<div class="atom">
  <div class="nucleus"></div>
  <div class="orbit-tilt orbit-tilt-1"><div class="orbit-spin"><div class="electron"></div></div></div>
  <div class="orbit-tilt orbit-tilt-2"><div class="orbit-spin orbit-spin-b"><div class="electron"></div></div></div>
  <div class="orbit-tilt orbit-tilt-3"><div class="orbit-spin orbit-spin-c"><div class="electron"></div></div></div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.atom { position: relative; width: 150px; height: 150px; }
.nucleus { position: absolute; top: 50%; left: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; background: #1a73e8; border-radius: 50%; box-shadow: 0 0 14px rgba(26,115,232,0.6); }
.orbit-tilt { position: absolute; inset: 0; }
.orbit-tilt-1 { transform: rotate(0deg); }
.orbit-tilt-2 { transform: rotate(60deg); }
.orbit-tilt-3 { transform: rotate(120deg); }
.orbit-spin { position: absolute; inset: 0; border: 2px solid rgba(26,115,232,0.3); border-radius: 50%; transform: scaleY(0.4); animation: reactSpin 4s linear infinite; }
.orbit-spin-b { animation-duration: 5s; }
.orbit-spin-c { animation-duration: 6s; animation-direction: reverse; }
.electron { position: absolute; top: -5px; left: 50%; width: 9px; height: 9px; margin-left: -4.5px; background: #1a73e8; border-radius: 50%; }
@keyframes reactSpin { from { transform: scaleY(0.4) rotate(0deg); } to { transform: scaleY(0.4) rotate(360deg); } }
```

---

## Chapter 2

**Chapter Title:** Why Use React?

**Content:**
````markdown
## Declarative Programming

React uses a **declarative** programming model — you describe *what* the UI should look like for a given state, and React handles updating the DOM to match. Compare the two styles side by side:

```javascript
// Imperative: describe every step
const list = document.getElementById('list');
list.innerHTML = '';
items.forEach(item => {
  const li = document.createElement('li');
  li.textContent = item;
  list.appendChild(li);
});
```

```jsx
// Declarative: describe the end result
function List({ items }) {
  return (
    <ul>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}
```

The declarative version doesn't say *how* to add or remove list items — it just says "for this data, render this markup." React diffs the result against what's currently on screen and applies the minimum changes needed. This makes code more predictable and easier to debug, because the UI is always a pure function of your data.

## Component-Based Architecture

React lets you split the UI into independent, reusable components, each managing its own logic and (optionally) its own state:

```jsx
function App() {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <MainContent />
      <Footer />
    </div>
  );
}
```

Each of `Navbar`, `Sidebar`, `MainContent`, and `Footer` is a self-contained piece that can be built, tested, and reused independently — including reused in a completely different page of the same app. This promotes maintainability: a bug in `Sidebar` doesn't require you to understand `Footer` to fix it.

## Virtual DOM for Performance

React keeps a lightweight in-memory representation of the UI called the **virtual DOM**. When state changes, React builds a new virtual DOM tree, compares it to the previous one, and updates only the real DOM nodes that actually changed — instead of re-rendering the entire page. Real DOM operations are comparatively slow, so batching and minimizing them is what keeps React apps fast even as they grow.

## Strong Ecosystem & Community

React has a vast ecosystem — more community packages (via npm), tutorials, dev tools (like React DevTools), and job postings than any other UI library. Over 8,000 companies globally have selected React, from startups to companies like Meta, Netflix, and Airbnb, which means solutions to almost any problem you'll hit already exist as a battle-tested package or a well-documented pattern.

## Write Anywhere

The same component mental model — props, state, hooks, one-way data flow — works for web (via `react-dom`) and mobile (via React Native, rendering to native iOS/Android views instead of the DOM). Learning React once transfers to building mobile apps without learning a completely different paradigm.
````

**Suggested visual (HTML):**
```html
<ul class="benefits-list">
  <li>Declarative UI</li>
  <li>Component-based</li>
  <li>Virtual DOM</li>
  <li>Huge ecosystem</li>
</ul>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.benefits-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; font-family: sans-serif; }
.benefits-list li { position: relative; padding-left: 34px; font-size: 0.95rem; color: #5f6368; }
.benefits-list li::before { content: ''; position: absolute; left: 0; top: 1px; width: 20px; height: 20px; border-radius: 50%; border: 2px solid #1a73e8; box-sizing: border-box; animation: fillCircle 4s ease-in-out infinite; }
.benefits-list li::after { content: '\2713'; position: absolute; left: 4px; top: 0; color: #fff; font-size: 13px; font-weight: bold; opacity: 0; animation: showCheck 4s ease-in-out infinite; }
.benefits-list li:nth-child(1)::before, .benefits-list li:nth-child(1)::after { animation-delay: 0s; }
.benefits-list li:nth-child(2)::before, .benefits-list li:nth-child(2)::after { animation-delay: 0.3s; }
.benefits-list li:nth-child(3)::before, .benefits-list li:nth-child(3)::after { animation-delay: 0.6s; }
.benefits-list li:nth-child(4)::before, .benefits-list li:nth-child(4)::after { animation-delay: 0.9s; }
@keyframes fillCircle { 0%, 15% { background: transparent; } 30%, 70% { background: #1a73e8; } 85%, 100% { background: transparent; } }
@keyframes showCheck { 0%, 15% { opacity: 0; } 30%, 70% { opacity: 1; } 85%, 100% { opacity: 0; } }
```

---

## Chapter 3

**Chapter Title:** How Does React Work?

**Content:**
````markdown
## The Virtual DOM

React never directly manipulates the real DOM during render. Instead, every time state changes, React calls your component functions again and builds a new virtual representation of what the UI *should* look like — a lightweight JavaScript object tree, not real DOM nodes.

## Reconciliation (The Diffing Algorithm)

Reconciliation is React's process for figuring out what changed between the previous virtual tree and the new one, then updating only the corresponding real DOM nodes. Think of it as a very smart diff algorithm that avoids unnecessary work.

The process happens in two phases:

- **Render Phase:** React calls your components and builds the new virtual tree. This phase can be paused, aborted, or restarted by React (see Fiber below) — it has no visible side effects yet.
- **Commit Phase:** React applies the calculated changes to the actual DOM in one synchronous pass, so the browser only repaints once.

## Key Reconciliation Rules

**Rule 1: Different Element Types = Complete Replacement**

When React encounters elements of different types in the same position, it tears down the entire subtree and rebuilds it from scratch — including losing any component state in that subtree.

```jsx
// Switching between these two destroys and recreates the whole tree,
// because <div> and <span> are different element types
condition ? <div><Counter /></div> : <span><Counter /></span>
```

**Rule 2: Keys Matter**

Keys help React identify which items in a list have changed, been added, or removed, so it can reuse existing DOM nodes and component state instead of rebuilding everything.

```jsx
// Bad: using the array index as a key breaks when items are reordered
{todos.map((todo, index) => <TodoItem key={index} {...todo} />)}

// Good: a stable, unique identifier per item
{todos.map(todo => <TodoItem key={todo.id} {...todo} />)}
```

Without stable keys, React falls back to position-based matching, which can cause inputs to lose focus, animations to glitch, or component state to attach to the wrong item after a reorder.

## Fiber Architecture

React Fiber is a complete rewrite of React's core reconciliation algorithm, introducing concepts like **time-slicing** — breaking rendering work into small units that can be paused, resumed, or abandoned. This is what lets React keep an app responsive (e.g., still handling a keystroke) even while it's in the middle of rendering a large update.
````

**Suggested visual (HTML):**
```html
<div class="component-pieces-container">
  <div class="component-piece">Header</div>
  <div class="component-piece">Image</div>
  <div class="component-piece">Text</div>
</div>
<div class="component-target">COMPONENT</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { position: relative; height: 260px; }
.component-pieces-container { display: flex; gap: 16px; position: absolute; top: 10%; left: 50%; transform: translateX(-50%); animation: piecesFloat 4s ease-in-out infinite; }
.component-piece { background: #1a73e8; color: white; padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 500; animation: mergeIntoContainer 3s ease-in-out infinite; }
.component-piece:nth-child(1) { animation-delay: 0.1s; }
.component-piece:nth-child(2) { animation-delay: 0.4s; }
.component-piece:nth-child(3) { animation-delay: 0.7s; }
.component-target { width: 200px; height: 120px; border: 2px dashed #1a73e8; border-radius: 18px; position: absolute; bottom: 20%; left: 50%; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; color: #5f6368; font-size: 0.9rem; background: rgba(26,115,232,0.05); }
@keyframes piecesFloat { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-10px); } }
@keyframes mergeIntoContainer { 0% { transform: translateY(0) scale(1) rotate(0); opacity: 1; } 50% { transform: translateY(100px) scale(0.8) rotate(10deg); opacity: 0.5; } 75% { transform: translateY(120px) scale(0) rotate(20deg); opacity: 0; } 76%, 100% { transform: translateY(0) scale(1) rotate(0); opacity: 1; } }
```

---

## Chapter 4

**Chapter Title:** npm vs npx

**Content:**
````markdown
Both are integral to the Node.js ecosystem but serve different purposes.

| | npm (Node Package Manager) | npx (Node Package Executor) |
|---|---|---|
| Purpose | Manages packages (install, update, delete) | Executes Node packages |
| Use case | Long-term dependencies | One-off commands |
| Installation | Installs packages permanently | Runs temporarily without installation |
| Example | `npm install react` | `npx create-react-app my-app` |

## npm in Practice

`npm install <package>` downloads a package into your project's `node_modules/` folder and records it in `package.json`, so anyone who clones your project can reinstall the exact same dependencies:

```bash
npm install react-router-dom   # add a dependency to package.json + node_modules
npm install                    # (no args) install everything listed in package.json
npm uninstall react-router-dom # remove it again
npm update                     # bump installed packages to their latest allowed version
```

## npx in Practice

`npx <package>` downloads (or reuses a cached copy of) a package just long enough to run one command, without permanently adding it to your project:

```bash
npx create-vite@latest my-app    # scaffold a new project once, never installed
npx cowsay "hello"                # run a package one time for fun, nothing left behind
```

This is ideal for scaffolding tools and code generators you only run once — you don't want a generator like `create-vite` sitting in your `node_modules` forever after it's already produced your project.

> **Key insight:** `npx` comes bundled with npm (since version 5.2.0), so if you have npm installed you already have npx. It checks the local `node_modules/.bin` directory first before downloading anything from the registry — so `npx eslint` will use your project's already-installed ESLint if one exists, instead of fetching a fresh copy.
````

**Suggested visual (HTML):**
```html
<div class="npm-npx-compare">
  <div class="tool-card">
    <div class="tool-icon npm-icon"><i class="fa-brands fa-npm"></i></div>
    <div class="tool-label">npm</div>
    <div class="tool-sub">installs &amp; stays</div>
  </div>
  <div class="tool-card">
    <div class="tool-icon npx-icon"><i class="fas fa-bolt"></i></div>
    <div class="tool-label">npx</div>
    <div class="tool-sub">runs &amp; vanishes</div>
  </div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.npm-npx-compare { display: flex; gap: 32px; font-family: sans-serif; }
.tool-card { display: flex; flex-direction: column; align-items: center; gap: 8px; width: 110px; }
.tool-icon { width: 64px; height: 64px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; color: #fff; }
.npm-icon { background: #1a73e8; box-shadow: 0 0 0 4px rgba(26,115,232,0.15); }
.npx-icon { background: #ea8600; animation: npxFlash 2s ease-in-out infinite; }
@keyframes npxFlash { 0%, 100% { opacity: 0.25; transform: scale(0.85); } 15%, 35% { opacity: 1; transform: scale(1.05); } 55% { opacity: 0.25; transform: scale(0.85); } }
.tool-label { font-weight: 600; color: #202124; }
.tool-sub { font-size: 0.75rem; color: #5f6368; }
```

---

## Chapter 5

**Chapter Title:** Installing React

**Content:**
````markdown
## Prerequisites

- Node.js installed (this also installs npm)
- Verify with: `node --version` and `npm --version`

If those commands print version numbers, you're ready. Node.js is the JavaScript runtime that powers the build tools (Vite, the dev server, the bundler) — your React code still ultimately runs in the browser, but building and serving it requires Node on your machine.

## Recommended Method: Vite

> **Important:** `create-react-app` is no longer actively maintained. The React team now recommends Vite or Next.js.

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

What each command does:

- `npm create vite@latest my-app -- --template react` scaffolds a new folder called `my-app` with a minimal React project structure (`src/App.jsx`, `src/main.jsx`, `index.html`, `vite.config.js`, etc.)
- `cd my-app` moves into the new project folder
- `npm install` downloads the dependencies listed in the generated `package.json` (React, ReactDOM, Vite itself)
- `npm run dev` starts a local development server (usually at `http://localhost:5173`) with hot module reloading — edit a file and see the change instantly without a full page refresh

This creates a React app with Vite — faster and more modern than older tooling, since Vite serves your source files directly during development instead of bundling everything up front.

## Alternative: create-react-app (legacy)

```bash
npx create-react-app my-app
cd my-app
npm start
```

You'll still see this in older tutorials and existing projects, but avoid it for new projects — it hasn't received meaningful updates in years and its build is noticeably slower than Vite's.
````

**Suggested visual (HTML):**
```html
<i class="package-icon fas fa-cube"></i>
<i class="computer-icon fas fa-desktop"></i>
```
**Suggested visual (CSS):**
```css
.visual-scene { position: relative; height: 260px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }
.package-icon { font-size: 3rem; color: #1a73e8; position: absolute; top: 0; animation: packageDownload 3s ease-in-out infinite; }
.computer-icon { font-size: 4rem; color: #5f6368; margin-bottom: 20px; }
@keyframes packageDownload { 0% { transform: translateY(-50px); opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; transform: translateY(180px); } 100% { transform: translateY(180px); opacity: 0; } }
```

---

## Chapter 6

**Chapter Title:** Components and Modularization

**Content:**
````markdown
## What is a Component?

A React Component is a self-contained unit of logic and presentation that forms the foundation of a React application. At its simplest, a component is just a JavaScript function that returns JSX describing what should appear on screen.

## Types of Components

**Functional Components (Modern approach):**
- Defined as functions that return JSX
- Use React Hooks like `useState` and `useEffect` for state and side effects
- Encourages modular design and reusability

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

**Class Components (Legacy):**
- Use ES6 classes that extend `React.Component`
- Maintain internal state via `this.state` and `this.setState()`
- Use lifecycle methods like `componentDidMount`

```jsx
class Greeting extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

You'll mostly see functional components in modern code — this tutorial (and the rest of the app you're using right now) uses them exclusively.

## Props and State

**Props** pass data from a parent component down to a child. They are immutable (read-only) from the child's perspective — a component should never modify its own `props`:

```jsx
function Avatar({ src, alt }) {
  return <img src={src} alt={alt} className="avatar" />;
}

// Parent passes data down via props
<Avatar src="/me.png" alt="My profile picture" />
```

**State** is data a component manages internally, using the `useState` hook. Unlike props, state can change over time in response to user actions, and changing it triggers a re-render:

```jsx
function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button onClick={() => setIsOn(!isOn)}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
}
```

**Data Flow** in React is unidirectional — data flows from parent to child via props. A child can't directly change a parent's state; instead, the parent passes a *function* down as a prop, and the child calls that function to request a change:

```jsx
function Parent() {
  const [count, setCount] = useState(0);
  return <Child count={count} onIncrement={() => setCount(count + 1)} />;
}

function Child({ count, onIncrement }) {
  return <button onClick={onIncrement}>Count: {count}</button>;
}
```

This one-way flow is what makes React apps predictable — you can always trace where a piece of data came from by following props upward.

## Thinking in React

A common approach for building a new UI:

1. Break the design into a component hierarchy — draw boxes around each piece of UI and give it a name
2. Build a static version first, passing data down via props only, with no state or interactivity yet
3. Identify the minimal set of state your app needs, and decide which component should own each piece
4. Add state and event handlers to make it interactive
````

**Suggested visual (HTML):**
```html
<div class="tree">
  <div class="node parent">App</div>
  <div class="branch"></div>
  <div class="children">
    <div class="node child">Header</div>
    <div class="node child">Content</div>
    <div class="node child">Footer</div>
  </div>
  <div class="prop-dot"></div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 280px; }
.tree { position: relative; display: flex; flex-direction: column; align-items: center; gap: 10px; font-family: sans-serif; }
.node { padding: 8px 16px; border-radius: 8px; font-size: 0.8rem; font-weight: 600; color: #fff; }
.parent { background: #1a73e8; }
.children { display: flex; gap: 12px; }
.child { background: #5f6368; opacity: 0.85; font-size: 0.75rem; padding: 6px 12px; }
.branch { width: 2px; height: 20px; background: #dadce0; }
.prop-dot { position: absolute; top: 40px; left: 50%; width: 8px; height: 8px; margin-left: -4px; background: #1a73e8; border-radius: 50%; animation: propFlow 2s ease-in infinite; }
@keyframes propFlow { 0% { top: 40px; opacity: 1; } 90% { top: 92px; opacity: 1; } 100% { top: 92px; opacity: 0; } }
```

---

## Chapter 7

**Chapter Title:** CSS Design Methods in React

**Content:**
````markdown
## CSS Stylesheets

The traditional approach — create a separate CSS file and import it. Class names are global, so they apply everywhere the stylesheet is loaded:

```css
/* App.css */
.app { padding: 24px; background: #fafafa; }
.app h1 { color: #1a73e8; }
```

```jsx
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Hello</h1>
    </div>
  );
}
```

The downside: if two different files both define a `.card` class, they collide — whichever stylesheet loads last wins, which can cause hard-to-track bugs as a project grows.

## CSS Modules (Recommended for most projects)

Scopes CSS locally to the component by rewriting class names at build time (e.g., `app` becomes `App_app__a1b2c`), preventing class name collisions entirely:

```css
/* App.module.css */
.app { padding: 24px; background: #fafafa; }
```

```jsx
import styles from './App.module.css';

function App() {
  return <div className={styles.app}>Hello</div>;
}
```

CSS Modules are the safest choice with zero runtime cost and the best performance — the browser just sees plain CSS, and the "scoping" all happens at build time.

## Styled Components (CSS-in-JS)

Write CSS directly inside your JavaScript using tagged template literals. The library generates a unique class name and injects the actual `<style>` tag into the page at runtime:

```jsx
import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.primary ? '#1a73e8' : '#ffffff'};
  color: ${props => props.primary ? '#ffffff' : '#1a73e8'};
  padding: 10px 24px;
  border-radius: 999px;
  border: none;
`;

function App() {
  return <Button primary>Click me</Button>;
}
```

This lets styles respond directly to props/state (like the `primary` example above) without writing separate conditional class names, at the cost of a small runtime overhead.

## Tailwind CSS

A utility-first CSS framework — instead of writing custom CSS, you compose small single-purpose classes directly in your markup:

```jsx
function App() {
  return (
    <div className="p-6 bg-gray-50">
      <h1 className="text-2xl font-semibold text-blue-600">Hello</h1>
      <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
        Click me
      </button>
    </div>
  );
}
```

Tailwind trades verbose class names for never having to context-switch to a separate CSS file, and its build step strips out every class you didn't actually use, keeping the final CSS bundle small.

## Recommendation

| Method | Best For |
|---|---|
| CSS Modules | Most projects, teams needing style isolation without extra tooling |
| Styled Components | Complex theming, styles that need to read component props/state |
| Tailwind CSS | Rapid development, utility-first workflows, design systems |
| Regular CSS | Simple projects, collaboration with designers who write plain CSS |

> **Warning:** Never use CSS-in-JS (styled-components, Emotion) in React Server Components — they require a client-side runtime to inject styles, which server components don't have.
````

**Suggested visual (HTML):**
```html
<div class="css-demo">
  <div class="css-box"></div>
  <div class="css-label-stack">
    <span class="css-label l1">CSS Stylesheets</span>
    <span class="css-label l2">CSS Modules</span>
    <span class="css-label l3">Styled Components</span>
    <span class="css-label l4">Tailwind CSS</span>
  </div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.css-demo { display: flex; flex-direction: column; align-items: center; gap: 16px; font-family: sans-serif; }
.css-box { width: 90px; height: 90px; animation: boxCycle 8s ease-in-out infinite; }
@keyframes boxCycle {
  0%, 20%   { background: #dadce0; border-radius: 4px; box-shadow: none; }
  25%, 45%  { background: #1a73e8; border-radius: 18px; box-shadow: 0 6px 18px rgba(26,115,232,0.35); }
  50%, 70%  { background: linear-gradient(135deg, #1a73e8, #7c4dff); border-radius: 50%; box-shadow: 0 6px 18px rgba(124,77,255,0.35); }
  75%, 95%  { background: #06b6d4; border-radius: 10px; box-shadow: 0 6px 18px rgba(6,182,212,0.35); }
  100%      { background: #dadce0; border-radius: 4px; box-shadow: none; }
}
.css-label-stack { position: relative; height: 20px; width: 200px; }
.css-label { position: absolute; left: 50%; top: 0; transform: translateX(-50%); font-size: 0.8rem; color: #5f6368; opacity: 0; white-space: nowrap; }
.l1 { animation: labelShow 8s infinite; animation-delay: 0s; }
.l2 { animation: labelShow 8s infinite; animation-delay: 2s; }
.l3 { animation: labelShow 8s infinite; animation-delay: 4s; }
.l4 { animation: labelShow 8s infinite; animation-delay: 6s; }
@keyframes labelShow { 0% { opacity: 0; } 3%, 22% { opacity: 1; } 27%, 100% { opacity: 0; } }
```

---

## Chapter 8

**Chapter Title:** React Hooks

**Content:**
````markdown
## What are Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from functional components — before Hooks were introduced (React 16.8), only class components could hold state, and functional components were limited to pure rendering.

## Built-in Hooks

`useState` — Manages local state. Calling the setter function schedules a re-render with the new value:

```javascript
const [count, setCount] = useState(0);

// Functional updates are safer when the new value depends on the old one
setCount(prevCount => prevCount + 1);
```

`useEffect` — Handles side effects (data fetching, subscriptions, manually touching the DOM) that should happen *after* React updates the DOM:

```javascript
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]); // Runs when 'count' changes

useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(id); // cleanup, runs before the next effect or on unmount
}, []); // empty array = run once, on mount
```

The **dependency array** (the second argument) controls when the effect re-runs: omit it and the effect runs after every render; pass `[]` and it runs once; list specific values and it re-runs only when one of them changes.

`useContext` — Shares data across components without prop drilling (manually passing a prop through every layer of the tree that doesn't need it):

```jsx
const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  // No need to pass "theme" down through props — any descendant can read it directly
  const theme = useContext(ThemeContext);
  return <div className={theme}>Toolbar</div>;
}
```

`useRef` — Holds a mutable value that persists across renders *without* causing a re-render when it changes. Commonly used to reference a DOM element directly:

```javascript
function TextInput() {
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current.focus(); }, []);
  return <input ref={inputRef} />;
}
```

`useMemo` / `useCallback` — Memoize an expensive calculation or a function reference so it isn't recreated on every render, useful for performance-sensitive components:

```javascript
const sortedList = useMemo(() => items.slice().sort(), [items]);
```

## Custom Hooks

Custom hooks let you extract and reuse stateful logic across components. They are just JavaScript functions that start with "use" and can call other hooks internally.

Example — a `useFetch` hook:

```javascript
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url).then(res => res.json()).then(data => {
      setData(data);
      setLoading(false);
    });
  }, [url]);

  return { data, loading };
}
```

Any component can now reuse this logic with one line, instead of copy-pasting the same `fetch` + state boilerplate everywhere:

```jsx
function UserProfile({ userId }) {
  const { data, loading } = useFetch(`/api/users/${userId}`);
  if (loading) return <p>Loading...</p>;
  return <h2>{data.name}</h2>;
}
```

## Rules of Hooks

1. **Only call Hooks at the top level** — not inside loops, conditions, or nested functions. React relies on Hooks being called in the exact same order on every render to correctly associate state with the right `useState` call.
2. **Only call Hooks from React functions** — components or custom hooks, never from a regular JavaScript function or a class component.

```jsx
// Wrong — conditional hook call breaks the call order between renders
if (isLoggedIn) {
  const [user, setUser] = useState(null);
}

// Right — always call the hook, branch on the value instead
const [user, setUser] = useState(null);
if (isLoggedIn) { /* use user */ }
```
````

**Suggested visual (HTML):**
```html
<div class="hook-demo">
  <div class="magnet"><i class="fas fa-magnet"></i></div>
  <div class="state-tag">state</div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.hook-demo { position: relative; width: 180px; height: 160px; }
.magnet { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); font-size: 2.5rem; color: #1a73e8; z-index: 2; }
.state-tag { position: absolute; left: 50%; transform: translateX(-50%); background: #202124; color: #fff; font-family: monospace; font-size: 0.8rem; padding: 6px 14px; border-radius: 999px; animation: hookPull 2.4s ease-in-out infinite; }
@keyframes hookPull {
  0%   { top: 130px; opacity: 0; }
  20%  { top: 130px; opacity: 1; }
  55%  { top: 55px; opacity: 1; }
  75%  { top: 55px; opacity: 1; }
  100% { top: 130px; opacity: 0; }
}
```

---

## Chapter 9

**Chapter Title:** Routing with React Router DOM

**Content:**
````markdown
## Why Use React Router DOM?

| Benefit | Description |
|---|---|
| Client-side routing | Navigate between pages without full page reloads |
| Smooth UX | No page reload, maintains application state |
| URL management | Maintains browser history and bookmarkable URLs |
| Component organization | Structure applications with proper routing hierarchy |
| SEO friendly | Can be configured for better search engine visibility |

React Router DOM is the most popular and fully-featured routing library for React SPAs (single-page applications). It's lightweight, has an easy-to-learn API, and offers well-written documentation.

## Installing React Router DOM

```bash
npm install react-router-dom
```

## Basic Setup

**Step 1:** Wrap your app with `BrowserRouter` (in `main.jsx`) so every component underneath can access routing:

```jsx
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

**Step 2:** Define routes (in `App.jsx`) — each `<Route>` maps a URL path to a component:

```jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
```

**Step 3:** Add navigation links — use `<Link>` instead of `<a>` so the browser doesn't do a full page reload:

```jsx
import { Link } from 'react-router-dom';

function Nav() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}
```

## Reading URL Parameters

Dynamic segments in a path (like `:id`) become available via `useParams`:

```jsx
<Route path="/tutorial/:tutorialId" element={<TutorialPage />} />
```

```jsx
import { useParams } from 'react-router-dom';

function TutorialPage() {
  const { tutorialId } = useParams(); // e.g. "react" for /tutorial/react
  return <h1>Tutorial: {tutorialId}</h1>;
}
```

## Navigating Programmatically

Sometimes you need to redirect after an action completes (like a successful form submit), rather than waiting for the user to click a link — use `useNavigate`:

```jsx
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const navigate = useNavigate();

  function handleSubmit() {
    // ...sign the user in...
    navigate('/dashboard');
  }

  return <button onClick={handleSubmit}>Sign in</button>;
}
```

## Catch-All / 404 Routes

A route with `path="*"` matches anything that didn't match an earlier route — put it last:

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

## Secure Routing (Protected Routes)

Protected routes restrict access to authenticated users only.

```jsx
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return <Outlet />; // Renders whichever child route matched
}
```

Using it in your routes — any `<Route>` nested inside `ProtectedRoute`'s `<Route>` only renders if the guard passes:

```jsx
<Routes>
  <Route path="/login" element={<Login />} />
  <Route element={<ProtectedRoute isAuthenticated={user !== null} />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
  </Route>
</Routes>
```

**Key v6+ features:**
- Use `Outlet` to render matched child routes inside a parent layout
- Use `Navigate` for redirection
- All child components of `<Routes>` must be `<Route>` or `<React.Fragment>`
````

**Suggested visual (HTML):**
```html
<div class="router-demo">
  <div class="browser-bar">
    <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
    <div class="url-text"><span class="path path-1">/</span><span class="path path-2">/about</span></div>
  </div>
  <div class="page-panel">
    <div class="page page-1">Home</div>
    <div class="page page-2">About</div>
  </div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.router-demo { width: 220px; font-family: sans-serif; }
.browser-bar { display: flex; align-items: center; gap: 6px; background: #f1f3f4; border-radius: 8px 8px 0 0; padding: 8px 10px; }
.dot { width: 8px; height: 8px; border-radius: 50%; }
.dot.red { background: #ea4335; }
.dot.yellow { background: #fbbc04; }
.dot.green { background: #34a853; }
.url-text { position: relative; flex: 1; margin-left: 8px; height: 14px; background: #fff; border-radius: 4px; overflow: hidden; font-size: 0.7rem; color: #5f6368; }
.path { position: absolute; left: 6px; top: 0; line-height: 14px; opacity: 0; }
.path-1 { animation: pathSwap 4s infinite; }
.path-2 { animation: pathSwap 4s infinite; animation-delay: 2s; }
@keyframes pathSwap { 0%, 45% { opacity: 1; } 50%, 100% { opacity: 0; } }
.page-panel { position: relative; height: 100px; background: #fff; border: 1px solid #dadce0; border-top: none; border-radius: 0 0 8px 8px; overflow: hidden; }
.page { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-weight: 600; color: #1a73e8; opacity: 0; }
.page-1 { animation: pageSwap 4s infinite; }
.page-2 { animation: pageSwap 4s infinite; animation-delay: 2s; }
@keyframes pageSwap { 0%, 45% { opacity: 1; } 50%, 100% { opacity: 0; } }
```

---

## Chapter 10

**Chapter Title:** Final Notes

**Content:**
````markdown
## Key Takeaways

1. React is a library, not a framework — it handles UI, you choose the rest (routing, data fetching, styling)
2. Component-based thinking is the core mental model — break every UI into small, reusable, independently-testable pieces
3. Virtual DOM + Reconciliation = performance without manual DOM manipulation — you describe the end state, React figures out the minimal update
4. Hooks revolutionized React by enabling functional components to hold state and run side effects, replacing most uses of class components
5. React Router DOM is the standard for client-side routing in SPAs, keeping navigation fast and URLs bookmarkable
6. Vite is now the recommended way to start new React projects, replacing the unmaintained create-react-app

## How It All Fits Together

A typical modern React app looks like this: Vite builds and serves your code, components (built from JSX, props, and hooks) describe your UI, React Router maps URLs to which components render, and your chosen styling method (CSS Modules, Tailwind, etc.) makes it look right. That's exactly the shape of the app you're using right now — this tutorial page itself is a React component, rendered by a route, styled with CSS, and reading its content from a hook-managed piece of state.

## Modern React Stack (2026)

- **Build Tool:** Vite (or Next.js for full-stack apps that also need server rendering)
- **Language:** TypeScript (catches errors early, better autocomplete) — optional but increasingly the default for new projects
- **Styling:** CSS Modules or Tailwind
- **Routing:** React Router DOM v6+
- **State Management:** React Context + useReducer for small-to-medium apps, or Zustand/Redux Toolkit once state sharing gets complex across many unrelated components
````

**Suggested visual (HTML):**
```html
<div class="summary-demo">
  <div class="progress-track"><div class="progress-fill"></div></div>
  <div class="summary-icon"><i class="fas fa-flag-checkered"></i></div>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 260px; }
.summary-demo { display: flex; flex-direction: column; align-items: center; gap: 18px; font-family: sans-serif; }
.progress-track { width: 180px; height: 10px; background: #dadce0; border-radius: 999px; overflow: hidden; }
.progress-fill { height: 100%; width: 0%; background: #1a73e8; border-radius: 999px; animation: fillProgress 3s ease-in-out infinite; }
@keyframes fillProgress { 0% { width: 0%; } 70%, 85% { width: 100%; } 100% { width: 0%; } }
.summary-icon { font-size: 2.2rem; color: #dadce0; animation: flagPop 3s ease-in-out infinite; }
@keyframes flagPop { 0%, 65% { color: #dadce0; transform: scale(1); } 75% { color: #1a73e8; transform: scale(1.25); } 90%, 100% { color: #1a73e8; transform: scale(1); } }
```

---

## Chapter 11

**Chapter Title:** Final Project: React + Anime API

**Content:**
````markdown
## Project Objective

Transform your existing project into a React application and integrate a free anime image API. This project is meant to combine everything covered so far — components, props/state, hooks, and routing — into one small but complete app.

## Recommended API: Waifu.pics

Waifu.pics is a simple, free REST API that returns random anime images in various categories. No authentication required.

**API Endpoints:**
- SFW (Safe for Work): `https://api.waifu.pics/sfw/{category}`
- NSFW: `https://api.waifu.pics/nsfw/{category}`

Categories include: waifu, neko, shinobu, megumin, bully, cuddle, cry, hug, awoo, kiss, lick, pat, smug, bonk, yeet, blush, smile, wave, highfive, handhold, nom, bite, glomp, slap, kill, kick, happy, wink, poke, dance, cringe

## Project Structure Suggestion

```
my-anime-app/
  src/
    components/
      Navbar.jsx
      AnimeCard.jsx
      AnimeGrid.jsx
      CategoryFilter.jsx
    pages/
      Home.jsx
      Gallery.jsx
      Favorites.jsx
    hooks/
      useFetchAnime.js
    App.jsx
    main.jsx
  package.json
```

## Example: Fetching Anime Images

Custom hook for fetching:

```javascript
// hooks/useFetchAnime.js
import { useState, useEffect } from 'react';

export function useFetchAnime(category = 'waifu') {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchImage = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://api.waifu.pics/sfw/${category}`);
      const data = await response.json();
      setImage(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImage();
  }, [category]);

  return { image, loading, error, refetch: fetchImage };
}
```

Using the hook in a component:

```jsx
// components/AnimeCard.jsx
import { useFetchAnime } from '../hooks/useFetchAnime';

function AnimeCard({ category }) {
  const { image, loading, error, refetch } = useFetchAnime(category);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <img src={image} alt={`Random ${category}`} />
      <button onClick={refetch}>Get New Image</button>
    </div>
  );
}
```

## Example: Category Filter

A simple controlled component that lets the user pick which category `useFetchAnime` requests:

```jsx
// components/CategoryFilter.jsx
const CATEGORIES = ['waifu', 'neko', 'megumin', 'smile', 'wave'];

function CategoryFilter({ selected, onSelect }) {
  return (
    <div>
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          disabled={cat === selected}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
```

## Example: Favorites with localStorage

Persisting a list of favorited images across page reloads, without needing a backend:

```jsx
// hooks/useFavorites.js
import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  function addFavorite(url) {
    setFavorites(prev => prev.includes(url) ? prev : [...prev, url]);
  }

  function removeFavorite(url) {
    setFavorites(prev => prev.filter(f => f !== url));
  }

  return { favorites, addFavorite, removeFavorite };
}
```

The `useState` initializer function (`() => { ... }`) only runs once on the first render, which is the correct way to read from `localStorage` without doing it on every re-render.

## Alternative APIs

| API | Description |
|---|---|
| Jikan API | Unofficial MyAnimeList API — search anime, get details |
| Nekosia API | Random anime images with 4000+ images and multiple tags |
| Pixabay API | General free images (requires API key) |

## Suggested Features to Implement

1. Home page with random anime image display
2. Category filter to browse different image types
3. Favorites using localStorage or React Context
4. Protected route for a "Favorites" page (requires login simulation)
5. Responsive design with your preferred CSS method
````

**Suggested visual (HTML):**
```html
<div class="anime-card">
  <div class="anime-image"></div>
  <button class="anime-refresh"><i class="fas fa-rotate"></i> New Image</button>
</div>
```
**Suggested visual (CSS):**
```css
.visual-scene { display: flex; align-items: center; justify-content: center; height: 280px; }
.anime-card { width: 160px; display: flex; flex-direction: column; align-items: center; gap: 10px; font-family: sans-serif; }
.anime-image { width: 160px; height: 160px; border-radius: 16px; background: linear-gradient(120deg, #dadce0 25%, #eceff1 37%, #dadce0 63%); background-size: 400% 100%; animation: shimmerToImage 3.5s ease-in-out infinite; }
@keyframes shimmerToImage {
  0%   { background: linear-gradient(120deg, #dadce0 25%, #eceff1 37%, #dadce0 63%); background-size: 400% 100%; background-position: 100% 0; }
  45%  { background: linear-gradient(120deg, #dadce0 25%, #eceff1 37%, #dadce0 63%); background-size: 400% 100%; background-position: 0 0; }
  55%  { background: linear-gradient(135deg, #1a73e8, #7c4dff, #ea8600); }
  90%  { background: linear-gradient(135deg, #1a73e8, #7c4dff, #ea8600); }
  100% { background: linear-gradient(120deg, #dadce0 25%, #eceff1 37%, #dadce0 63%); background-size: 400% 100%; background-position: 100% 0; }
}
.anime-refresh { border: 1px solid #dadce0; background: #fff; color: #5f6368; font-size: 0.75rem; padding: 6px 14px; border-radius: 999px; display: flex; align-items: center; gap: 6px; font-family: inherit; }
.anime-refresh i { display: inline-block; animation: spinIcon 3.5s linear infinite; }
@keyframes spinIcon { 0%, 40% { transform: rotate(0deg); } 55% { transform: rotate(360deg); } 100% { transform: rotate(360deg); } }
```
