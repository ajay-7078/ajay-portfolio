import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>
          Designed &amp; built with <span className="text-accent">React</span>
        </p>
      </div>
    </footer>
  );
}
