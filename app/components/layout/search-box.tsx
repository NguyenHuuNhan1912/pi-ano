import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { SearchIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";

/** The search box doubles as the library's search: it owns `/songs?q=`. */
export function SearchBox() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const onLibrary = useLocation().pathname === "/songs";
  const [params] = useSearchParams();
  const query = onLibrary ? (params.get("q") ?? "") : "";
  const input = useRef<HTMLInputElement>(null);
  // The URL updates a moment after each key. Showing it directly would briefly
  // restore the old text, which makes Vietnamese input methods repeat letters.
  const [text, setText] = useState(query);

  // Follow the URL when something else changes it, but never while typing.
  useEffect(() => {
    if (document.activeElement !== input.current) setText(query);
  }, [query]);

  const search = (value: string) => {
    setText(value);
    const next = new URLSearchParams(onLibrary ? params : undefined);
    if (value) next.set("q", value);
    else next.delete("q");
    void navigate({ pathname: "/songs", search: next.toString() }, { replace: onLibrary, preventScrollReset: true });
  };

  return (
    <label className="relative w-full max-w-sm">
      <span className="sr-only">{t.nav.search}</span>
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4.5 -translate-y-1/2 text-muted" aria-hidden />
      <input
        ref={input}
        type="search"
        value={text}
        onChange={(event) => search(event.target.value)}
        onBlur={() => setText(query)}
        placeholder={t.nav.search}
        autoComplete="off"
        spellCheck={false}
        className="h-10 w-full rounded-md bg-hover pl-9 pr-3 text-[15px] placeholder:text-muted"
      />
    </label>
  );
}
