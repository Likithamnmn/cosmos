"use client";

import { useState } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ParallaxImage from "@/components/ui/ParallaxImage";

const POSTS = [
  {
    title: "Built for Every Season",
    readTime: "1 mins",
    excerpt:
      "Thoughtful planning begins beneath the surface. At Fortune Cosmos, advanced drainage systems, engineered retaining walls and robust infrastructure are designed to perform through every season, giving families peace of mind year after year. Thoughtfully located off Sarjapur Road, this luxury township in Bangalore combines enduring quality with timeless design to create a community built for generations.",
    image: "/images/new9.png",
  },
  {
    title: "Connected to Everything That Matters",
    readTime: "1 mins",
    excerpt:
      "Perfectly positioned off Sarjapur Road in Bengaluru's thriving IT corridor, Fortune Cosmos brings you closer to leading technology parks, renowned schools, healthcare, shopping and everyday conveniences. Here, seamless connectivity means less time commuting and more time enjoying what truly matters—making it the ideal luxury township in Bangalore for modern families.",
    image: "/images/new10.png",
  },
  {
    title: "Where Community Meets Comfort",
    readTime: "1 mins",
    excerpt:
      "At Fortune Cosmos, life extends far beyond your home. With nearly half the township dedicated to open green spaces, landscaped gardens and parks, every day invites you outdoors. A boutique hotel, coffee shop with alfresco dining, clubhouse, lifestyle amenities and thoughtfully planned community spaces create an environment where families connect, friendships flourish and every moment feels beautifully lived.",
    image: "/images/new8.png",
  },
];

function truncate(text, wordLimit = 18) {
  const words = text.trim().split(/\s+/);
  if (words.length <= wordLimit) return text;
  return `${words.slice(0, wordLimit).join(" ")}…`;
}

function PostModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-dark/70 px-pp py-2xl backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl bg-bg-main"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line-light bg-bg-main text-text-dark transition-colors duration-300 hover:border-brand hover:text-brand"
        >
          ✕
        </button>

        <div className="relative aspect-[16/9] w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 768px) 42rem, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6 p-8 md:p-12">
          <span className="text-footnote uppercase tracking-eyebrow text-text-medium">
            {post.readTime}
          </span>
          <h3 className="max-w-lg text-h3 font-display italic text-text-dark">
            {post.title}
          </h3>
          <p className="text-body leading-165 text-text-medium">
            {post.excerpt}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Journal() {
  const [activePost, setActivePost] = useState(null);

  return (
    <Section tone="main" id="journal">
      <div className="flex flex-col gap-l">
        <SectionHeading
          eyebrow="From the Journal"
          heading="Stories from life at Fortune Cosmos."
        />
        <div className="grid gap-x-8 gap-y-l sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <article key={post.title} className="flex flex-col gap-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ParallaxImage
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full"
                  imageClassName="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  intensity={40}
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-footnote uppercase tracking-eyebrow text-text-medium">
                  {post.readTime}
                </span>
                <h3 className="text-h5 font-display italic text-text-dark">
                  {post.title}
                </h3>
                <p className="text-body text-text-medium">
                  {truncate(post.excerpt)}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="group mt-2 inline-flex w-fit items-center gap-2 font-body text-brow font-semibold uppercase tracking-eyebrow text-text-dark"
                >
                  <span className="link-underline">Read More</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <PostModal post={activePost} onClose={() => setActivePost(null)} />
    </Section>
  );
}