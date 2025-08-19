import React, { useState, useEffect } from 'react';

import { GetStaticProps } from 'next';
import Link from 'next/link';

import { IBlogGalleryProps } from '../blog/BlogGallery';
import { Meta } from '../layout/Meta';
import { IPaginationProps } from '../pagination/Pagination';
import { AppConfig } from '../utils/AppConfig';
import { getAllPosts } from '../utils/Content';

// Component to detect OS and show appropriate download button
const DownloadButton = () => {
  const [os, setOs] = useState<string | null>(null);

  useEffect(() => {
    // Detect operating system
    const { userAgent } = navigator;
    let detectedOs = 'Mac';

    if (userAgent.indexOf('Win') !== -1) {
      detectedOs = 'Windows';
    } else {
      // Mac and Linux typically use the same binary
      detectedOs = 'Mac';
    }

    setOs(detectedOs);
  }, []);

  if (!os) {
    // Show loading state or default to Mac
    return <span className="font-medium mr-2">Download for Mac.</span>;
  }

  return <span className="font-medium mr-2">Download for {os}.</span>;
};

const Index = () => (
  <div className="bg-white lg:pb-16">
    <Meta
      title="Collaboration Infrastructure for Human–AI Teams"
      description="We're building the tools to make AI a true collaborator with version control, conversational memory, and coordinated workflows. Inspired by Git. Built for the future of work."
      canonical="https://legit.control"
    />
    {/* Header */}
    <div className="w-full flex items-center justify-between h-16 sm:h-24 max-w-[1350px] mx-auto px-4 sm:px-8">
      <Link href="/">
        <div className="flex items-center gap-2 cursor-pointer">
          <img src="/Frame 38.svg" alt="Legit Logo" className="w-6 h-6" />
          <div className="font-medium text-xl">Legit</div>
        </div>
      </Link>
      <div className="flex items-center gap-4">
        <div className="font-regular ">
          <a
            href="mailto:hello@legit.control"
            className="hover:text-primary hover:underline text-black"
          >
            Get in Contact
          </a>
        </div>
        <div className="font-regular">
          updates
          <span className="font-medium text-zinc-500 bg-zinc-200 px-2 pb-0.5 rounded-full text-sm ml-2">
            soon
          </span>
        </div>

        {/* <div className="font-regular">imprint</div> */}
      </div>
    </div>
    {/* hero desktop */}
    <div className="hidden md:flex w-full flex-col items-center justify-center max-w-[1350px] mx-auto px-4 py-20">
      <div className="block md:grid grid-cols-12 w-full gap-5">
        <h1 className="col-start-3 col-end-11 text-3xl md:text-5xl font-bold leading-[1.2]">
          Version Control for Human-AI Collaboration
        </h1>
        <div className="col-start-3 col-end-6 py-8">
          <div className="flex items-center">
            <span className="flex items-center justify-center text-xl h-10 w-10 bg-primary text-white mr-4">
              →
            </span>
            <DownloadButton />
            <span className="font-medium text-zinc-500 bg-zinc-200 px-2 pb-0.5 rounded-full text-sm">
              soon
            </span>
          </div>
        </div>
        <h3 className="col-start-6 col-end-11 text-xl py-8 leading-[1.7]">
          We&apos;re building the tools to make AI a true collaborator with
          version control, conversational memory, and coordinated workflows.
          Inspired by Git. Built for the future of work and the next wave of
          human-AI collaboration.
        </h3>
      </div>
    </div>
    {/* hero mobile */}
    <div className="flex md:hidden w-full flex-col justify-center max-w-[1350px] mx-auto px-4 py-12">
      <h1 className="col-start-3 col-end-11 text-3xl md:text-5xl font-bold leading-[1.2]">
        Version Control for Human-AI Collaboration
      </h1>
      <h3 className="col-start-6 col-end-11 text-xl py-8 leading-[1.7]">
        We&apos;re building the tools to make AI a true collaborator with
        version control, conversational memory, and coordinated workflows.
        Inspired by Git. Built for the future of work and the next wave of
        human-AI collaboration.
      </h3>
      <div className="col-start-3 col-end-6 py-8">
        <div className="flex items-center">
          <span className="flex items-center justify-center text-xl h-10 w-10 bg-primary text-white mr-4">
            →
          </span>
          <DownloadButton />
          <span className="font-medium text-zinc-500 bg-zinc-200 px-2 pb-0.5 rounded-full text-sm">
            soon
          </span>
        </div>
      </div>
    </div>
    {/* visual */}
    <div className="bg-zinc-50 w-full flex flex-col items-center py-48 md:py-20 justify-center max-w-[1350px] mx-auto px-4">
      <img
        className="rotate-90 md:rotate-0 max-w-[800px] w-[160%] md:w-full"
        src="/schematic_large.png"
        alt="hero"
      />
    </div>
    {/* prolog */}
    <div className="w-full flex flex-col items-center justify-center max-w-[1350px] mx-auto px-4 py-20">
      <div className="block md:grid grid-cols-12 w-full gap-5">
        <h2 className="col-start-3 col-end-6 text-xl font-bold leading-[1.5] mb-4">
          Beyond Prompts: Building the Future of Human-AI Collaboration
        </h2>
        <div className="col-start-6 col-end-11 flex flex-col gap-4">
          <p className="leading-[1.7]">
            AI is evolving at an astonishing pace—writing, designing,
            suggesting, even reasoning. Yet our conversations with it still feel
            one‑dimensional:
            <br></br>
            <span>
              You issue a prompt —&gt; It replies —&gt; And then everything
              resets.
            </span>
            <br></br>
            <span>
              No memory. No context. No trace of how we arrived where we are.
              That isn&apos;t collaboration—it&apos;s pure output.
            </span>
          </p>
          <p className="leading-[1.7]">
            True collaboration demands structure. It means guiding the thought
            process from broad concept down to fine detail, surfacing not just
            what&apos;s happening now and what came before, but also what was
            tried, what went wrong, and how the path was corrected. Every
            decision—successful or not—adds context. Whether it&apos;s AI
            talking to AI, human talking to human, or AI and human working side
            by side, the key is a shared framework for exchanging knowledge,
            tracking actions, understanding rationale, and learning from
            missteps. Only then can collaboration become cumulative, coherent,
            and adaptive.
          </p>
          <p className="leading-[1.7]">
            We believe three pillars will transform AI from an isolated
            generator into a genuine partner:
          </p>
        </div>
        <h3 className="text-lg leading-[1.5] mb-2 mt-16 md:mt-0 col-start-3 col-end-6">
          Version Control
        </h3>
        <div className="col-start-6 col-end-11">
          <p className="leading-[1.7]">
            Just as scientists record every hypothesis and software teams track
            every change, AI-generated work needs complete version histories—not
            only of final deliverables, but of the thinking, the
            &quot;what,&quot; &quot;why,&quot; and &quot;when&quot; behind every
            edit.
          </p>
        </div>
        <h3 className="text-lg leading-[1.5] mb-2 mt-16 md:mt-0 col-start-3 col-end-6">
          Conversation Context
        </h3>
        <div className="col-start-6 col-end-11 flex flex-col gap-4">
          <p className="leading-[1.7]">
            Building memory and reasoning into collaboration interfaces across
            all formats, so you can follow the journey from concept to
            completion, whether working with humans, AI agents, or both.
          </p>
        </div>
        <h3 className="text-lg leading-[1.5] mb-2 mt-16 md:mt-0 col-start-3 col-end-6">
          Coordinated Workflows
        </h3>
        <div className="col-start-6 col-end-11 flex flex-col gap-4">
          <p className="leading-[1.7]">
            AI lives in ecosystems of people, machines, and rules. We need tools
            to orchestrate that complexity, overseeing permissions,
            dependencies, and interactions at scale.
          </p>
        </div>
        <h3 className="text-lg leading-[1.5] mb-2 col-start-3 col-end-6">
          Our Foundation
        </h3>
        <div className="col-start-6 col-end-11 flex flex-col gap-4">
          <p className="leading-[1.7]">
            We draw inspiration from Git&apos;s technical elegance, but
            it&apos;s the cultural transformation it enabled that truly guides
            us. Git taught developers to work asynchronously, contextually, and
            transparently; it made large-scale collaboration manageable and
            trustworthy. These same principles — when applied to all formats —
            will unlock the next wave of human-AI collaboration.
          </p>
          <p className="leading-[1.7]">
            We&apos;re forming the company now and looking for partners who see
            that the primitives that scaled software development are needed
            everywhere. If you believe in building the foundations for the
            future of collaboration, join us.
          </p>
        </div>
      </div>
    </div>
    {/* <BlogGallery posts={props.posts} pagination={props.pagination} /> */}
    {/* Mobile Footer */}
    <div className="block sm:hidden w-full bg-primary max-w-[1350px] mx-auto px-4 py-8">
      <div className="flex flex-col gap-4 text-white">
        <div className="font-regular">home</div>
        <div className="font-regular">updates</div>
        <div className="font-regular">imprint</div>
      </div>
      
      {/* Social Links */}
      <div className="mt-6 flex flex-col gap-3">
        <Link href="mailto:hello@legitcontrol.com">
          <div className="flex items-center gap-3 text-white hover:text-gray-200 transition-colors">
            <span className="font-regular">Get in Contact</span>
           
          </div>
        </Link>
        
        <Link href="https://discord.gg/jttCENMpTR" target="_blank">
          <div className="flex items-center gap-3 text-white hover:text-gray-200 transition-colors">
            <span className="font-regular">Discord</span>
            <img src="/discord-icon.svg?v=4" alt="discord" className="w-5 h-5" />
          </div>
        </Link>
        
        <Link href="https://www.linkedin.com/company/legit-control/" target="_blank">
          <div className="flex items-center gap-3 text-white hover:text-gray-200 transition-colors">
            <span className="font-regular">LinkedIn</span>
            <img src="/linkedin-icon.svg" alt="linkedin" className="w-5 h-5" />
          </div>
        </Link>
        
        <Link href="https://x.com/LegitControl" target="_blank">
          <div className="flex items-center gap-3 text-white hover:text-gray-200 transition-colors">
            <span className="font-regular">X (Twitter)</span>
            <img src="/x-icon.svg" alt="twitter" className="w-5 h-5" />
          </div>
        </Link>
      </div>
      
      <div
        className="text-black font-bold w-full mt-8 "
        style={{ fontSize: 'min(40vw, 200px)' }}
      >
        Legit
      </div>
      <p className="font-regular text-white mt-8">© Legit Control 2025</p>
    </div>

    {/* Desktop Footer */}
    <div
      style={{
        height: (() => {
          // Calculate the width of the text "legit" at 360px font size
          // This is an approximation - for more precision, you'd measure in useEffect
          const text = 'Legit';
          const fontSize = 300;
          const approximateCharWidth = fontSize * 0.45; // Rough estimate for Aspekta font
          return `${text.length * approximateCharWidth}px`;
        })(),
      }}
      className="hidden sm:flex relative w-full bg-primary flex-col max-w-[1350px] mx-auto px-4 overflow-hidden"
    >
      <div className="p-8 flex flex-col justify-between h-full text-white">
        <div className="flex flex-col gap-4">
          <Link href="/">
            <div className="font-regular cursor-pointer">home</div>
          </Link>
          <div className="font-regular flex items-center gap-2">
            updates
            <span className="font-medium text-zinc-950 bg-white/50 px-2 pb-0.5 rounded-full text-sm ml-2">
              soon
            </span>
          </div>
          {/* <div className="font-regular">imprint</div> */}
          <Link href="mailto:hello@legitcontrol.com">
            <div className="font-regular cursor-pointer">Get in Contact</div>
          </Link>
          <div className='flex items-center gap-2 cursor-pointer'>
            <Link href="https://discord.gg/jttCENMpTR" target="_blank">
          <p className="font-regular">
            Discrod
          </p>
          </Link>
                      <img src="/discord-icon.svg" alt="discord" className="h-5 w-5" />
          </div>
          <div className='flex items-center gap-2 cursor-pointer text-white'>
          <Link href="https://www.linkedin.com/company/legit-control/" target="_blank">
          <p className="font-regular">
            LinkedIn
          </p>
          </Link>
          <img src="/linkedin-icon.svg" alt="linkedin" className="h-5 w-5" />
          </div>
          <div className='flex items-center gap-2 cursor-pointer'>
          <Link href="https://x.com/LegitControl" target="_blank">
          <p className="font-regular">
            X (Twitter)
          </p>
          </Link>
          <img src="/x-icon.svg" alt="twitter" className="h-5 w-5" />
          </div>
        </div>
       
        <p className="font-regular">© legit control 2025</p>
      </div>
      <div className="absolute top-[0%] right-0 text-black font-bold rotate-[-90deg] text-[300px] h-[85px] translate-y-[300px]">
        Legit
      </div>
    </div>
  </div>
);

export const getStaticProps: GetStaticProps<IBlogGalleryProps> = async () => {
  const posts = getAllPosts(['title', 'date', 'slug']);
  const pagination: IPaginationProps = {};

  if (posts.length > AppConfig.pagination_size) {
    pagination.next = '/page2';
  }

  return {
    props: {
      posts: posts.slice(0, AppConfig.pagination_size),
      pagination,
    },
  };
};

export default Index;
