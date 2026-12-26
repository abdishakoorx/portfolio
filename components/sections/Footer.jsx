import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink py-6">
      <div className="wrap flex flex-wrap justify-between gap-2">
        <p className="label">© {new Date().getFullYear()} {site.name}</p>
        <p className="label">{site.city}</p>
      </div>
    </footer>
  );
}
