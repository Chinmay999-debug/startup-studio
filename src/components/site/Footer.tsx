export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="size-5 rounded-md bg-gradient-brand" />
            <span className="text-[0.9rem] font-semibold tracking-tight">Startup Setup</span>
          </div>
          <p className="mt-3 max-w-xs text-[0.85rem] leading-relaxed text-muted-foreground">
            A software studio building business websites, custom software, and our own products.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-[0.85rem]">
          <div>
            <p className="eyebrow">Studio</p>
            <div className="mt-3 space-y-2">
              <a href="#services" className="block text-muted-foreground hover:text-foreground">
                Services
              </a>
              <a href="#work" className="block text-muted-foreground hover:text-foreground">
                Work
              </a>
              <a href="#contact" className="block text-muted-foreground hover:text-foreground">
                Contact
              </a>
            </div>
          </div>
          <div>
            <p className="eyebrow">Products</p>
            <div className="mt-3 space-y-2">
              <a
                href="https://healvo.in"
                target="_blank"
                rel="noreferrer"
                className="block text-muted-foreground hover:text-foreground"
              >
                Healvo
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-5 text-[0.75rem] text-muted-foreground md:px-8">
        © {new Date().getFullYear()} Startup Setup. All rights reserved.
      </div>
    </footer>
  );
}
