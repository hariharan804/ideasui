import { notFound, redirect } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import fs from 'node:fs/promises';
import path from 'node:path';

import { source } from '@/lib/source';
import { DocsPage, DocsBody } from '@/components/layout/docs-layout/page';
import { PropsTable } from '@/components/ui/props-table';
import { Code2, BookOpen, Paintbrush, FileText, Box } from 'lucide-react';
import { Figma } from '@/components/docs-ui/icons';
import { siteConfig } from '@/config/site';
import { CopyDropdown } from '@/components/docs-ui/copy-dropdown';
import { DocJsonLd, FaqJsonLd } from '@/components/seo';
import { propsDocumentation } from '@/lib/docs/components-props';

import dynamic from 'next/dynamic';

// IdeasUI MDX Components
import { Preview } from '@/components/mdx/preview';
import { Related } from '@/components/mdx/related';
import { RelatedShowcases } from '@/components/mdx/related-showcases';
import { Category } from '@/components/mdx/category';
import { Item } from '@/components/mdx/item';
import { InstallTabs } from '@/components/mdx/install-tabs';
import { QuickNav } from '@/components/mdx/quick-nav';
const APIReferenceViewer = dynamic(() =>
  import('@/components/mdx/api-reference-viewer').then((mod) => mod.APIReferenceViewer),
) as unknown as React.FC<{ componentName: string }>;

const BEMReferenceViewer = dynamic(() =>
  import('@/components/mdx/bem-reference-viewer').then((mod) => mod.BEMReferenceViewer),
) as unknown as React.FC<{ componentName?: string; data?: unknown[] }>;

const BEMTable = dynamic(() =>
  import('@/components/ui/bem-table').then((mod) => mod.BEMTable),
) as unknown as React.FC<{ data: unknown[] }>;

const StandaloneCSS = dynamic(() =>
  import('@/components/mdx/standalone-css').then((mod) => mod.StandaloneCSS),
) as unknown as React.FC<{
  componentName: string;
  title?: string;
  cssFile?: string;
  showBEMTable?: boolean;
}>;

import { Pre } from 'fumadocs-ui/components/codeblock';
import { CodeBlock } from '@/components/mdx/codeblock-client';
import { cn } from '@ideasui/utils';

const MAX_LINES_FOR_LINE_NUMBERS = 5;

function extractText(node: unknown): string {
  if (typeof node === 'string') return node;

  if (Array.isArray(node)) {
    return node.map((child) => extractText(child)).join('');
  }

  if (
    node &&
    typeof node === 'object' &&
    'props' in node &&
    (node as { props?: { children?: unknown } }).props?.children
  ) {
    return extractText((node as { props: { children: unknown } }).props.children);
  }

  return '';
}

function MdxPreBlock({
  children,
  ref: _reference,
  className,
  ...properties
}: React.ComponentPropsWithRef<'pre'>) {
  let lineCount = 1;
  const codeContent = extractText(children);

  lineCount = codeContent.split('\n').length;

  const classes = cn(
    'mdx-code-inline-block border-none bg-surface-muted/50!',
    lineCount > MAX_LINES_FOR_LINE_NUMBERS ? 'docs-code-block-line-numbers' : undefined,
    className,
  );

  return (
    <CodeBlock {...properties} className={classes}>
      <Pre>{children}</Pre>
    </CodeBlock>
  );
}

function MdxHrBlock({ className, ...properties }: React.ComponentProps<'hr'>) {
  return <hr {...properties} className={cn('border-border-subtle/30 my-8 border-t', className)} />;
}

function toCamelCase(string_: string): string {
  return string_.replaceAll(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

function getPackageVersion(componentSlug?: string): string {
  if (componentSlug) {
    const key = toCamelCase(componentSlug) as keyof typeof propsDocumentation;
    const version = propsDocumentation[key]?.[0]?.version;

    if (version) {
      return version;
    }
  }

  return '0.0.1-beta.1';
}

export default async function Page(properties: Readonly<{ params: Promise<{ slug?: string[] }> }>) {
  const parameters = await properties.params;

  if (!parameters.slug || parameters.slug.length === 0) {
    redirect('/react/docs/start');
  }

  const page = source.getPage(parameters.slug);

  if (!page) {
    notFound();
  }

  const pageData = page.data;
  const MdxContent = pageData.body;

  const componentSlug = parameters.slug.at(-1);
  const packageVersion = getPackageVersion(componentSlug);

  const filePath = page.absolutePath || path.join(process.cwd(), 'content/react', page.path);
  let rawMarkdown = '';

  try {
    rawMarkdown = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    console.error('Failed to read page markdown file:', error);
  }

  const slugList = parameters.slug ?? [];

  const isComponentOrGuide =
    slugList.includes('components') ||
    slugList.includes('start') ||
    pageData.title.toLowerCase().includes('guide') ||
    pageData.title.toLowerCase().includes('installation');

  const schemaType = isComponentOrGuide ? 'TechArticle' : 'WebPage';

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Docs', path: '/react/docs/start' },
  ];

  let cumulativePath = '/react/docs';

  for (const segment of slugList) {
    cumulativePath += `/${segment}`;
    if (segment === 'start' && cumulativePath === '/react/docs/start') {
      continue;
    }
    breadcrumbItems.push({
      name: segment.charAt(0).toUpperCase() + segment.slice(1).replaceAll('-', ' '),
      path: cumulativePath,
    });
  }

  return (
    <>
      <DocJsonLd
        breadcrumbs={breadcrumbItems}
        dateModified={pageData.dateModified}
        datePublished={pageData.datePublished}
        description={pageData.description}
        path={`/react/docs/${slugList.join('/')}`}
        title={pageData.title}
        type={schemaType}
        version={packageVersion}
      />
      <DocsPage className="!pt-8 !pb-16" full={pageData.full} toc={pageData.toc}>
        {/* ── Editorial Docs Header ─────────────────────────────────────────── */}
        <div className="border-border-base/70 mb-8 border-b pb-6">
          <h1 className="hero-ink text-4xl font-bold tracking-[-0.035em] text-balance sm:text-5xl">
            {pageData.title}
          </h1>

          {pageData.description && (
            <p className="text-content-secondary mt-3 max-w-2xl text-base leading-relaxed text-pretty sm:text-[17px]">
              {pageData.description}
            </p>
          )}

          {/* ── Resource Links (only rendered when present) ─────────────────── */}
          {(pageData.links?.npm ||
            pageData.links?.source ||
            pageData.links?.recipe ||
            pageData.links?.rac ||
            pageData.links?.storybook ||
            pageData.links?.figma) && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {pageData.links?.npm && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={
                    typeof pageData.links.npm === 'string' && pageData.links.npm.startsWith('http')
                      ? pageData.links.npm
                      : `https://www.npmjs.com/package/@ideasui/${componentSlug ?? 'button'}`
                  }
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Box aria-hidden="true" className="text-content-secondary size-3.5 shrink-0" />
                  <span>npm</span>
                  <span className="text-content-tertiary font-mono text-[12px]">
                    {typeof pageData.links.npm === 'string' &&
                    !pageData.links.npm.startsWith('http') &&
                    pageData.links.npm !== 'true'
                      ? `v${pageData.links.npm.replace(/^v/, '')}`
                      : `v${packageVersion}`}
                  </span>
                </a>
              )}

              {pageData.links?.source && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={`${siteConfig.links.componentsBase}/${pageData.links.source}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Code2 aria-hidden="true" className="text-content-secondary size-3.5 shrink-0" />
                  <span>Source</span>
                </a>
              )}

              {pageData.links?.recipe && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={`${siteConfig.links.packageBase}/${pageData.links.recipe}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Paintbrush
                    aria-hidden="true"
                    className="text-content-secondary size-3.5 shrink-0"
                  />
                  <span>Recipe</span>
                </a>
              )}

              {pageData.links?.rac && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={pageData.links.rac}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Code2 aria-hidden="true" className="text-content-secondary size-3.5 shrink-0" />
                  <span>React Aria</span>
                </a>
              )}

              {pageData.links?.storybook && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={`${siteConfig.links.storybook}/?path=/docs/${pageData.links.storybook.toLowerCase().replace('/', '-')}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <BookOpen
                    aria-hidden="true"
                    className="text-content-secondary size-3.5 shrink-0"
                  />
                  <span>Storybook</span>
                </a>
              )}

              {pageData.links?.figma && (
                <a
                  className="bg-surface-subtle hover:bg-surface-muted border-border-base/70 text-content-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  href={
                    typeof pageData.links.figma === 'string'
                      ? pageData.links.figma
                      : siteConfig.links.figmaDefault
                  }
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Figma aria-hidden="true" className="text-content-secondary size-3.5 shrink-0" />
                  <span>Figma UI</span>
                </a>
              )}
            </div>
          )}

          {/* ── Copy Markdown Row ─────────────────────────────────────────────── */}
          {rawMarkdown && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-content-tertiary flex items-center gap-2 text-[13px]">
                <FileText aria-hidden="true" className="size-3.5 shrink-0" />
                <span>Plain Markdown available for AI assistants</span>
              </div>
              <CopyDropdown pageTitle={pageData.title ?? ''} rawMarkdown={rawMarkdown} />
            </div>
          )}
        </div>

        <DocsBody className="pb-16">
          <MdxContent
            components={{
              ...defaultMdxComponents,
              PropsTable,
              Preview,
              Related,
              RelatedShowcases,
              Category,
              Item,
              InstallTabs,
              APIReferenceViewer,
              BEMReferenceViewer,
              BEMTable,
              StandaloneCSS,
              QuickNav,
              FaqJsonLd,
              pre: MdxPreBlock,
              hr: MdxHrBlock,
            }}
          />
        </DocsBody>
      </DocsPage>
    </>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(properties: { params: Promise<{ slug?: string[] }> }) {
  const parameters = await properties.params;
  const slug = parameters.slug;

  if (!slug || slug.length === 0) {
    const docsCanonical = `${siteConfig.url}/react/docs/start`;
    const fallbackTitle = `Documentation | ${siteConfig.name} — React Component Library`;

    return {
      title: 'Documentation',
      description: 'IdeasUI documentation, getting started guides, and React components.',
      openGraph: {
        title: fallbackTitle,
        description: 'IdeasUI documentation, getting started guides, and React components.',
        type: 'article',
        url: docsCanonical,
        siteName: siteConfig.name,
        images: [
          {
            url: siteConfig.ogImage,
            width: 1200,
            height: 630,
            alt: `Documentation — ${siteConfig.name}`,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        site: siteConfig.twitterHandle,
        creator: siteConfig.twitterHandle,
        title: fallbackTitle,
        description: 'IdeasUI documentation, getting started guides, and React components.',
        images: [siteConfig.ogImage],
      },
      alternates: {
        canonical: docsCanonical,
      },
    };
  }

  const page = source.getPage(slug);

  if (!page) {
    notFound();
  }

  const slugPath = slug.join('/');
  const canonicalUrl = `${siteConfig.url}/react/docs/${slugPath}`;
  const fullTitle = `${page.data.title} | ${siteConfig.name} — React Component Library`;

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: fullTitle,
      description: page.data.description,
      type: 'article',
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${page.data.title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: fullTitle,
      description: page.data.description,
      images: [siteConfig.ogImage],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}
