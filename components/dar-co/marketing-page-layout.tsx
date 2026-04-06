import type { ReactNode } from "react";

type MarketingPageLayoutProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function MarketingPageLayout({
  title,
  description,
  children,
}: MarketingPageLayoutProps) {
  return (
    <main className="min-h-[60vh] bg-surface px-5 pb-24 pt-28 md:px-10 lg:px-12">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-headline text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-outline md:text-lg">
            {description}
          </p>
        ) : null}
        {children ? (
          <div className="mt-10 space-y-4 leading-relaxed text-outline">
            {children}
          </div>
        ) : null}
      </article>
    </main>
  );
}
