import React from 'react';

import Head from 'next/head';
import { useRouter } from 'next/router';

import { AppConfig } from '../utils/AppConfig';
import { addTrailingSlash } from '../utils/Url';

type IMetaProps = {
  title: string;
  description: string;
  canonical?: string;
  post?: {
    image: string;
    date: string;
    modified_date: string;
  };
};

const Meta = (props: IMetaProps) => {
  const router = useRouter();

  return (
    <>
      <Head>
        <meta charSet="UTF-8" key="charset" />
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1"
          key="viewport"
        />
        <link
          rel="apple-touch-icon"
          href={`${router.basePath}/apple-touch-icon.png`}
          key="apple"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${router.basePath}/favicon-32x32.png`}
          key="icon32"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${router.basePath}/favicon-16x16.png`}
          key="icon16"
        />
        <link
          rel="icon"
          href={`${router.basePath}/favicon.ico`}
          key="favicon"
        />
        <title>{`${props.title} | ${AppConfig.site_name}`}</title>
        <meta
          name="description"
          content={
            props.description ? props.description : AppConfig.description
          }
          key="description"
        />
        <meta name="author" content={AppConfig.author} key="author" />
        <meta
          name="keywords"
          content="AI collaboration, version control, conversational memory, coordinated workflows, human-AI teams, Git-inspired, future of work"
          key="keywords"
        />
        <meta name="robots" content="index, follow" key="robots" />
        {props.canonical && (
          <link rel="canonical" href={props.canonical} key="canonical" />
        )}
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" key="og:type" />
        <meta
          property="og:title"
          content={`${props.title} | ${AppConfig.site_name}`}
          key="og:title"
        />
        <meta
          property="og:description"
          content={
            props.description ? props.description : AppConfig.description
          }
          key="og:description"
        />
        <meta property="og:locale" content={AppConfig.locale} key="og:locale" />
        <meta
          property="og:site_name"
          content={AppConfig.site_name}
          key="og:site_name"
        />
        <meta
          property="og:url"
          content={
            props.canonical ||
            `${AppConfig.url}${router.basePath}${addTrailingSlash(
              router.asPath
            )}`
          }
          key="og:url"
        />
        <meta
          property="og:image"
          content={`${AppConfig.url}${router.basePath}/og-image.png`}
          key="og:image"
        />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta
          property="og:image:type"
          content="image/png"
          key="og:image:type"
        />
        <meta
          property="og:image:alt"
          content="Legit - Collaboration Infrastructure for Human–AI Teams"
          key="og:image:alt"
        />
        {/* Twitter / X */}
        <meta
          name="twitter:card"
          content="summary_large_image"
          key="twitter:card"
        />
        <meta
          name="twitter:title"
          content={`${props.title} | ${AppConfig.site_name}`}
          key="twitter:title"
        />
        <meta
          name="twitter:description"
          content={
            props.description ? props.description : AppConfig.description
          }
          key="twitter:description"
        />
        <meta
          name="twitter:image"
          content={`${AppConfig.url}${router.basePath}/og-image.png`}
          key="twitter:image"
        />
        <meta
          name="twitter:image:alt"
          content="Legit - Collaboration Infrastructure for Human–AI Teams"
          key="twitter:image:alt"
        />
        <meta name="twitter:site" content="@legitcontrol" key="twitter:site" />
        <meta
          name="twitter:creator"
          content="@legitcontrol"
          key="twitter:creator"
        />
        {/* LinkedIn */}
        <meta
          property="og:image:secure_url"
          content={`${AppConfig.url}${router.basePath}/og-image.png`}
          key="og:image:secure_url"
        />
        <meta
          property="og:image:url"
          content={`${AppConfig.url}${router.basePath}/og-image.png`}
          key="og:image:url"
        />
        {props.post && (
          <>
            <meta property="og:type" content="article" key="og:type-article" />
            <meta
              property="og:image"
              content={`${AppConfig.url}${router.basePath}${props.post.image}`}
              key="og:image-article"
            />
            <meta
              property="article:published_time"
              content={new Date(props.post.date).toISOString()}
              key="article:published_time"
            />
            <meta
              property="article:modified_time"
              content={new Date(props.post.modified_date).toISOString()}
              key="article:modified_time"
            />
            <script
              type="application/ld+json"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: `
          {
            "description": "${
              props.description ? props.description : AppConfig.description
            }",
            "author": {
              "@type": "Person",
              "name": "${AppConfig.author}"
            },
            "@type": "BlogPosting",
            "url": "${AppConfig.url}${router.basePath}${addTrailingSlash(
                  router.asPath
                )}",
            "publisher": {
              "@type": "Organization",
              "logo": {
                "@type": "ImageObject",
                "url": "${AppConfig.url}${router.basePath}/Frame 38.svg"
              },
              "name": "${AppConfig.author}"
            },
            "headline": "${props.title} | ${AppConfig.site_name}",
            "image": ["${AppConfig.url}${router.basePath}${props.post.image}"],
            "datePublished": "${new Date(props.post.date).toISOString()}",
            "dateModified": "${new Date(
              props.post.modified_date
            ).toISOString()}",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "${AppConfig.url}${router.basePath}${addTrailingSlash(
                  router.asPath
                )}"
            },
            "@context": "http://schema.org"
          }`,
              }}
              key="ldjson"
            />
          </>
        )}
        {!props.post && (
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: `
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "${AppConfig.site_name}",
          "url": "${AppConfig.url}",
          "logo": "${AppConfig.url}${router.basePath}/Frame 38.svg",
          "image": "${AppConfig.url}${router.basePath}/og-image.png",
          "description": "${
            props.description ? props.description : AppConfig.description
          }",
          "sameAs": [
            "https://twitter.com/legitcontrol",
            "https://linkedin.com/company/legitcontrol"
          ],
          "foundingDate": "2024",
          "industry": "Software",
          "keywords": "AI collaboration, version control, conversational memory, coordinated workflows, human-AI teams, Git-inspired, future of work"
        }`,
            }}
            key="ldjson-org"
          />
        )}
      </Head>
    </>
  );
};

export { Meta };
