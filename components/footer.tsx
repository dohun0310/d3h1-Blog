import { Icon } from "@dohun0310/components/icon";
import { Button } from "@dohun0310/components/button";
import { siteConfig } from "@/lib/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800">
      <div className="mx-auto w-full max-w-256 px-5 py-6
        flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-5 text-sm text-gray-600 dark:text-gray-400">
          <p>{siteConfig.copyright}</p>
          <ul className="flex gap-5">
            {siteConfig.policies.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-1 -ml-2 sm:ml-0 sm:-mr-2">
          {siteConfig.socials.map((link) => (
            <Button key={link.name} asChild variant="ghost" size="icon">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
              >
                <Icon name={link.name} className="size-5" />
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  )
}
