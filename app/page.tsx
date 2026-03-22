"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ShowCaseCard } from "@/components/showcase/ShowCaseCard";
import { SITE_SHOWCASE_COMPONENTS } from "@/lib/site-config";

export default function Home() {
  return (
    <div className="min-h-screen bg-black font-sans text-white selection:bg-pink-500/30">
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-gradient-to-b from-black to-transparent px-6 py-6">
        <Link href="/" className="group flex cursor-pointer items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-white transition-colors duration-500 group-hover:bg-pink-500">
            <span className="text-xl font-black text-black transition-colors group-hover:text-white">
              L
            </span>
          </div>
          <span className="hidden text-xl font-bold tracking-tighter md:block">
            LUCAS COMPONENTS
          </span>
        </Link>
        <div className="flex items-center gap-4" />
      </nav>

      <main>
        <section className="relative overflow-hidden bg-black px-6 pt-40 pb-20 text-center">
          <div className="pointer-events-none absolute top-0 left-1/2 h-full w-full -translate-x-1/2 opacity-20">
            <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-pink-500 blur-[120px]" />
            <div className="absolute right-[-5%] bottom-[20%] h-[30%] w-[30%] rounded-full bg-blue-600 blur-[120px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto max-w-5xl"
          >
            <h1 className="mb-8 text-6xl leading-[0.85] font-black tracking-tighter text-white uppercase md:text-9xl">
              MINE TO{" "}
              <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                GIVE
              </span>{" "}
              <br />
              YOURS TO USE
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed font-light text-gray-400 md:text-xl">
              A personal collection of carefully crafted UI components.
              Open-source, free for everyone, and built to make your projects
              look premium. Explore Components
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <a
                href="#library"
                className="group flex items-center gap-3 rounded-full bg-white px-10 py-5 font-black tracking-tight text-black uppercase transition-all duration-500 hover:bg-pink-500 hover:text-white"
              >
                Browse Library{" "}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="rounded-full border border-zinc-800 bg-zinc-900/50 px-10 py-5 font-black tracking-tight text-white uppercase backdrop-blur-md transition-colors hover:border-zinc-700"
              >
                View GitHub
              </a>
            </div>
          </motion.div>
        </section>

        <section
          id="library"
          className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20"
        >
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-3 text-4xl font-black tracking-tighter uppercase">
                Component library
              </h2>
              <p className="font-medium text-zinc-500">
                Browse interactive previews and configuration for each
                component.
              </p>
            </motion.div>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_SHOWCASE_COMPONENTS.map((component) => (
              <ShowCaseCard key={component.href} component={component} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
