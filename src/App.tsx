import { useSyncExternalStore, type ComponentType } from 'react';

const screens = import.meta.glob<{ default: ComponentType }>('./screens/*.tsx', { eager: true });
const routes = Object.entries(screens).map(([path, module]) => ({
  slug: path.split('/').pop()!.replace(/\.tsx$/, ''),
  Screen: module.default,
})).sort((a, b) => a.slug === 'tailwind' ? -1 : b.slug === 'tailwind' ? 1 : a.slug.localeCompare(b.slug));

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHash() { return window.location.hash; }

export default function App() {
  const hash = useSyncExternalStore(subscribe, getHash);
  // Ordinary anchors belong to the Tailwind reference page.
  const slug = hash.startsWith('#/') ? hash.slice(2).split('/')[0] : 'tailwind';
  const route = routes.find((item) => item.slug === slug);
  const Screen = route?.Screen;

  return (
    <>
      <nav aria-label="Pages" className="border-b border-stone-300 bg-white px-5 sm:px-8">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-1 py-3 text-sm">
          {routes.map(({ slug: name }) => (
            <li key={name}>
              <a href={`#/${name}`} aria-current={slug === name ? 'page' : undefined}
                className="inline-block rounded-sm py-1 font-medium text-emerald-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:underline">
                {name === 'tailwind' ? 'Tailwind' : name.charAt(0).toUpperCase() + name.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {Screen ? <Screen /> : <main className="mx-auto max-w-7xl p-8"><h1 className="text-2xl font-semibold">Page not found</h1><p className="mt-2">Choose a page from the menu.</p></main>}
    </>
  );
}
