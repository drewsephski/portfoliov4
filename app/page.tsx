"use client";

import { Button } from "@/components/ui/button"
import { ShineBorder } from "@/components/ui/shine-border"
import { PerspectiveMarquee } from "@/components/ui/remotion-perspective-marquee"
import { Mail, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Player } from "@remotion/player"
import * as React from "react"

function usePrefersDark() {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setIsDark(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isDark;
}

function PerspectiveMarqueeScene({ isDark }: { isDark: boolean }) {
  return (
    <PerspectiveMarquee
      items={["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "PostgreSQL", "GraphQL", "Vercel"]}
      rotateY={-28}
      rotateX={8}
      perspective={1200}
      pixelsPerFrame={2}
      background={isDark ? "#050505" : "#fafafa"}
      fadeColor={isDark ? "#050505" : "#fafafa"}
      color={isDark ? "#fafafa" : "#171717"}
      fontSize={72}
    />
  );
}

export default function Page() {
  const isDark = usePrefersDark();

  return (
    <main className="min-h-svh bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <span className="h-2 w-2 rounded-full bg-primary"></span>
            <span>Available for work</span>
          </div>
          
          <h1 className="text-5xl font-medium tracking-tight md:text-7xl lg:text-8xl mb-8">
            Drew Sepeczi
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-12">
            Full-stack developer crafting exceptional digital experiences with modern technologies and thoughtful design.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full gap-2">
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full">
              View projects
            </Button>
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <section className="relative h-[160px] md:h-[200px] w-screen -mx-6 lg:-mx-20 overflow-hidden border-y">
        <Player
          component={PerspectiveMarqueeScene}
          inputProps={{ isDark }}
          durationInFrames={999999}
          fps={30}
          compositionWidth={1280}
          compositionHeight={200}
          style={{ width: "100%", height: "100%" }}
          controls={false}
          autoPlay
          loop
          clickToPlay={false}
        />
      </section>

      {/* Projects Section */}
      <section className="px-6 py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl mb-4">Selected Work</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A curated collection of projects spanning SaaS platforms, design systems, and interactive experiences.
            </p>
          </div>
          
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[280px]">
            {/* Large Feature - ShipSpree */}
            <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/shipspree-dark.png" alt="ShipSpree" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs font-medium text-white/70 mb-2 block">E-Commerce Platform</span>
                <h3 className="text-2xl font-medium text-white mb-2">ShipSpree</h3>
                <p className="text-sm text-white/70 mb-4 max-w-md">A modern shipping and logistics dashboard with real-time tracking and inventory management.</p>
                <div className="flex gap-2 flex-wrap">
                  {["Next.js", "TypeScript", "PostgreSQL"].map((tech) => (
                    <span key={tech} className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/90">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* RecruitBox - Large */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/phoenixdesign.png" alt="RecruitBox" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-medium text-white/70 mb-1 block">HR Tech</span>
                <h3 className="text-xl font-medium text-white mb-1">RecruitBox</h3>
                <p className="text-sm text-white/70">AI-powered recruitment platform for modern hiring teams.</p>
              </div>
            </div>

            {/* Phoenix Design */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/recruit-box.png" alt="Phoenix Design" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Design Agency</span>
                <h3 className="text-lg font-medium text-white">Phoenix</h3>
              </div>
            </div>

            {/* RoastMyUI */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/roastmyui.png" alt="RoastMyUI" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Community</span>
                <h3 className="text-lg font-medium text-white">RoastMyUI</h3>
              </div>
            </div>

            {/* Clean Fluid - SaaS */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/clean-fluid.png" alt="Clean Fluid" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-medium text-white/70 mb-1 block">SaaS Dashboard</span>
                <h3 className="text-xl font-medium text-white mb-1">Clean Fluid</h3>
                <p className="text-sm text-white/70">Analytics platform with fluid data visualizations.</p>
              </div>
            </div>

            {/* Slot Flow */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/slot-flow.png" alt="Slot Flow" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Productivity</span>
                <h3 className="text-lg font-medium text-white">SlotFlow</h3>
              </div>
            </div>

            {/* Cypher */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/cypher.png" alt="Cypher" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Security</span>
                <h3 className="text-lg font-medium text-white">Cypher</h3>
              </div>
            </div>

            {/* VoxFlow */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/voxflow.png" alt="VoxFlow" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Communication</span>
                <h3 className="text-lg font-medium text-white">VoxFlow</h3>
              </div>
            </div>

            {/* UFC Stats - 2x1 */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/ufc.png" alt="UFC Stats" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-medium text-white/70 mb-1 block">Sports Analytics</span>
                <h3 className="text-xl font-medium text-white mb-1">UFC Stats</h3>
                <p className="text-sm text-white/70">Fight analytics and fighter statistics platform for MMA enthusiasts.</p>
              </div>
            </div>

            {/* Astra */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/astra.png" alt="Astra" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Lifestyle</span>
                <h3 className="text-lg font-medium text-white">Astra</h3>
              </div>
            </div>

            {/* Bento */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/bento.png" alt="Bento" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Link-in-Bio</span>
                <h3 className="text-lg font-medium text-white">Bento</h3>
              </div>
            </div>

            {/* Homeowner */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/homeowner.png" alt="Homeowner" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Real Estate</span>
                <h3 className="text-lg font-medium text-white">Homeowner</h3>
              </div>
            </div>

            {/* Neon GenZ - 2x1 */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/neon-genz.png" alt="Neon GenZ" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-medium text-white/70 mb-1 block">Social Platform</span>
                <h3 className="text-xl font-medium text-white mb-1">Neon GenZ</h3>
                <p className="text-sm text-white/70">Vibrant social experience designed for the next generation.</p>
              </div>
            </div>

            {/* Red Noir */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/red-noir.png" alt="Red Noir" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Entertainment</span>
                <h3 className="text-lg font-medium text-white">Red Noir</h3>
              </div>
            </div>

            {/* GetCracked */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/getcracked.png" alt="GetCracked" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Gaming</span>
                <h3 className="text-lg font-medium text-white">GetCracked</h3>
              </div>
            </div>

            {/* EZ */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/ez.png" alt="EZ" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Product</span>
                <h3 className="text-lg font-medium text-white">EZ</h3>
              </div>
            </div>

            {/* Andrews Automations - Small */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border cursor-pointer">
              <img src="/andrewsautomations.png" alt="Andrews Automations" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xs font-medium text-white/70 block">Business</span>
                <h3 className="text-lg font-medium text-white">Andrews Auto</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-6 py-24 bg-muted/30 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-medium tracking-tight md:text-4xl mb-12">Expertise</h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Frontend Development",
                items: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
              },
              {
                title: "Backend Development",
                items: ["Node.js", "PostgreSQL", "REST APIs", "GraphQL"]
              },
              {
                title: "Tools & Practices",
                items: ["Git", "CI/CD", "Testing", "Performance"]
              }
            ].map((category, i) => (
              <div key={i} className="p-6 rounded-2xl bg-card border">
                <h3 className="text-lg font-medium mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-24 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-medium tracking-tight md:text-4xl mb-6">Let&apos;s work together</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            I&apos;m always interested in hearing about new projects and opportunities.
          </p>
          
          <ShineBorder
            borderWidth={2}
            className="max-w-md mx-auto rounded-2xl p-8"
            color={["#A78BFA", "#8B5CF6"]}
          >
            <div className="flex flex-col gap-4">
              <Link href="mailto:hello@example.com" className="flex items-center justify-center gap-3 text-lg hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                hello@example.com
              </Link>
              <div className="flex justify-center gap-6 pt-4">
                <Link href="#" className="text-sm hover:text-primary transition-colors">
                  GitHub
                </Link>
                <Link href="#" className="text-sm hover:text-primary transition-colors">
                  LinkedIn
                </Link>
              </div>
            </div>
          </ShineBorder>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t lg:px-20">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Drew Sepeczi. All rights reserved.</p>
          <p className="font-mono text-xs">Built with Next.js & shadcn/ui</p>
        </div>
      </footer>
    </main>
  )
}
