export default function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center gap-2 py-10 text-center text-sm text-muted-foreground md:flex-row md:justify-between md:text-left">
        <p>© {new Date().getFullYear()} DEWA AI. All rights reserved.</p>
        <p className="space-x-4">
          <a href="#privacy" className="hover:text-foreground">
            Privacy
          </a>
          <a href="#terms" className="hover:text-foreground">
            Terms
          </a>
          <a href="#accessibility" className="hover:text-foreground">
            Accessibility
          </a>
        </p>
      </div>
    </footer>
  );
}
