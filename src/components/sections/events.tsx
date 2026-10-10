import React from 'react'

import { useState } from "react";
import { Search, ShoppingCart, Sun, Command } from "lucide-react";
import { Link } from 'gatsby';

const POSTS = [
  {
    slug: "changelog-2024",
    image: "https://picsum.photos/seed/vr-headset/600/500",
    author: "Manu Arora",
    avatar: "https://picsum.photos/seed/manu1/64/64",
    title: "Changelog for 2024",
    description:
      "Explore the latest updates and enhancements in our 2024 changelog. Discover new features and improve...",
  },
  {
    slug: "react-hooks",
    image: "https://picsum.photos/seed/tesla-mountain/600/500",
    author: "Manu Arora",
    avatar: "https://picsum.photos/seed/manu2/64/64",
    title: "Understanding React Hooks",
    description:
      "A comprehensive guide to understanding and using React Hooks in your projects.",
  },
  {
    slug: "css-grid",
    image: "https://picsum.photos/seed/ai-chip/600/500",
    author: "Manu Arora",
    avatar: "https://picsum.photos/seed/manu3/64/64",
    title: "CSS Grid Layout",
    description: "Learn how to create complex layouts easily with CSS Grid.",
  },
];

const NAV_LINKS = ["Labs", "Pricing", "Changelog"];

export default function Blog() {

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white overflow-hidden">
      {/* Grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10 pt-20 pb-16">
        {/* Hero */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5">
          Blog
        </h1>
        <p className="max-w-xl text-white/45 text-[15px] leading-relaxed mb-16">
          Discover insightful resources and expert advice from our seasoned
          team to elevate your knowledge.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-2xl bg-white/3 border border-white/6
                         overflow-hidden transition-colors duration-300
                         hover:bg-white/5 hover:border-white/10"
            >
              <div className="aspect-6/5 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500
                             group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="text-[13px] text-white/50">
                    {post.author}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-[13px] text-white/40 leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Floating pill navbar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,720px)]">
        <div
          className="flex items-center justify-between gap-4 rounded-full
                     bg-[#111111]/90 backdrop-blur-xl border border-white/10
                     px-3 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
        >
          {/* Left links */}
          <div className="hidden sm:flex items-center gap-5 pl-3">
            {NAV_LINKS.map((label) => (
              <a
                key={label}
                href="#"
                className="text-[13px] text-white/60 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Search */}
          <button
            className="flex items-center gap-2 rounded-full bg-white/6
                       border border-white/10 px-3.5 py-1.5 text-white/40
                       hover:text-white/70 hover:bg-white/9 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="text-[13px]">Search</span>
            <span className="ml-2 flex items-center gap-0.5 text-[11px] text-white/30 border border-white/15 rounded px-1">
              <Command className="w-2.5 h-2.5" />K
            </span>
          </button>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-white/50 hover:text-white transition-colors">
              <ShoppingCart className="w-4 h-4" />
            </button>
            <span className="hidden sm:block w-px h-4 bg-white/10" />
            <button className="hidden sm:block text-white/50 hover:text-white transition-colors">
              <Sun className="w-4 h-4" />
            </button>
            <a
              href="#"
              className="hidden sm:block text-[13px] text-white/60 hover:text-white transition-colors"
            >
              Login
            </a>
            <a
              href="#"
              className="text-[13px] font-medium text-black bg-white
                         rounded-full px-4 py-1.5 hover:bg-white/90 transition-colors
                         whitespace-nowrap"
            >
              Get All-Access
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
