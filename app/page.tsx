'use client';

import { motion } from 'framer-motion';
import { ReactNode, useMemo, useRef, useState } from 'react';
import {
  ReactZoomPanPinchRef,
  TransformComponent,
  TransformWrapper
} from 'react-zoom-pan-pinch';

type FramePosition = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Frame = {
  id: string;
  title: string;
  subtitle?: string;
  accent: string;
  position: FramePosition;
  content: ReactNode;
  inspector: {
    headline: string;
    description: string;
    details: Array<{ label: string; value: string }>;
    quickNotes?: string[];
    links?: Array<{ label: string; href: string }>;
  };
};

type HotspotConfig = {
  id: string;
  label: string;
  description: string;
  targetFrame: string;
  offset?: {
    x?: number;
    y?: number;
  };
};

const Pill = ({ label }: { label: string }) => (
  <span className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-500 shadow-sm backdrop-blur">
    {label}
  </span>
);

export default function Home() {
  const transformRef = useRef<ReactZoomPanPinchRef | null>(null);
  const [activeFrameId, setActiveFrameId] = useState<string>('spotlight');
  const [hasInteracted, setHasInteracted] = useState(false);

  const frames = useMemo<Frame[]>(
    () => [
      {
        id: 'spotlight',
        title: 'Victor Wu',
        subtitle: 'Front-End & AI/ML Engineer',
        accent: '#6366F1',
        position: { x: 220, y: 240, width: 660, height: 380 },
        content: (
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Spotlight</p>
              <h2 className="mt-4 text-4xl font-semibold text-slate-900">Victor Wu</h2>
              <p className="mt-2 text-lg text-slate-600">
                Crafting immersive product surfaces and scalable front-end systems.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p>Software Engineer at Versa Networks · CS @ University of Waterloo</p>
                <p>Focused on design systems, platform tooling, and AI-augmented UX.</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['New Grad 2026', 'Front-end', 'Software Engineer', 'Design Systems'].map((item) => (
                <Pill key={item} label={item} />
              ))}
            </div>
          </div>
        ),
        inspector: {
          headline: 'Portfolio Spotlight',
          description:
            'High-level view of my current focus—bridging advanced product experiences with robust engineering foundations.',
          details: [
            { label: 'Role', value: 'Software Engineer' },
            { label: 'Location', value: 'California · Remote Friendly' },
            { label: 'Currently', value: 'Versa Networks · Platform UI' }
          ],
          quickNotes: [
            'Leading developer tooling initiatives across 3000+ internal screens.',
            'Obsessed with crafting intentional, cinematic UI interactions.'
          ]
        }
      },
      {
        id: 'experience',
        title: 'Experience Frames',
        subtitle: 'Versa Networks',
        accent: '#0EA5E9',
        position: { x: 980, y: 220, width: 640, height: 460 },
        content: (
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Experience</p>
                <span className="text-xs font-medium text-slate-400">2022 → 2025</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Versa Networks</h3>
              <p className="mt-2 text-base text-slate-600">
                Designed and shipped cross-platform UI infrastructure accelerating developement cycles and scalability
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>• Built developer tooling using Typescript and React accelerating UI deployment timelines by 40% (patent pending).</li>
                <li>• Architected reusable component systems across two core products.</li>
                <li>• Prototyped AI-assisted workflows for configuration and search.</li>
                <li>• Completed 6 coop terms working part-time in-between with a full course load.</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Typescript', 'Storybook', 'React', 'AI Search', 'UI/UX'].map((item) => (
                <Pill key={item} label={item} />
              ))}
            </div>
          </div>
        ),
        inspector: {
          headline: 'Versa Networks · Software Engineer',
          description:
            'Two tours as intern followed by a return offer. Leveraging design systems and automation to improve product velocity.',
          details: [
            { label: 'Impact', value: '40% faster deployments' },
            { label: 'Surface Area', value: '3000+ screens' },
            { label: 'Stack', value: 'React, TypeScript, Storybook' }
          ],
          quickNotes: [
            'Internal tooling adopted by 6+ product squads.',
            'Scaled design tokens and documentation pipeline company-wide.'
          ],
          links: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/victorwua634911b5/'
            }
          ]
        }
      },
      {
        id: 'projects',
        title: 'Project Gallery',
        subtitle: 'Selected Builds',
        accent: '#F97316',
        position: { x: 1760, y: 720, width: 560, height: 580 },
        content: (
          <div className="flex h-full flex-col">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Projects</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Interactive Systems</h3>
              <div className="mt-6 grid gap-4 text-sm text-slate-600">
                <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm">
                  <p className="text-slate-400">Financial Analysis & Automation LLM</p>
                  <p className="mt-2 text-slate-600">
                    Real-time RAG over S&P 500 equities with streaming insights and AI sentiment overlays.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['LLM Ops', 'RAG', 'Reinforcement Learning'].map((item) => (
                      <Pill key={item} label={item} />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm">
                  <p className="text-slate-400">Brain Tumor Classifier</p>
                  <p className="mt-2 text-slate-600">
                    Custom CNN delivering 98% accuracy with sub-200ms inference for MRI triage.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Python', 'Computer Vision', 'Neural Networks'].map((item) => (
                      <Pill key={item} label={item} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">In the lab</p>
              <p className="mt-2 text-sm text-slate-600">
                Exploring AI-driven creative tooling and tactile knowledge spaces.
              </p>
            </div>
          </div>
        ),
        inspector: {
          headline: 'Projects · Research & Product',
          description:
            'Experimenting with AI systems and visual analytics that feel human-centered.',
          details: [
            { label: 'Focus', value: 'LLMs, Data Viz, Multimodal AI' },
            { label: 'Stack', value: 'Next.js, Python, Vertex AI' },
            { label: 'Status', value: 'Always iterating' }
          ],
          quickNotes: [
            'Designing interfaces that blend dashboards, narrative, and simulation.',
            'Obsessed with generative systems that empower decision making.'
          ]
        }
      },
      {
        id: 'education',
        title: 'Education',
        subtitle: 'University of Waterloo',
        accent: '#22C55E',
        position: { x: 320, y: 860, width: 520, height: 380 },
        content: (
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Education</p>
                <span className="text-xs font-medium text-slate-400">2021 → 2026</span>
              </div>
              
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">University of Waterloo</h3>
              <p className="mt-2 text-base text-slate-600">
                Bachelor of Computer Science (Co-op) · President&apos;s Scholarship of Distinction.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Core</p>
                  <p>Algorithms</p>
                  <p>Systems Design</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Applied</p>
                  <p>AI & ML</p>
                  <p>Computer Networks</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['New Grad 2026', 'Computer Science', 'AI/ML'].map((item) => (
                <Pill key={item} label={item} />
              ))}
            </div>
          </div>
        ),
        inspector: {
          headline: 'University of Waterloo',
          description:
            'Balancing rigorous systems courses with product design labs and research-driven build sprints.',
          details: [
            { label: 'Timeline', value: '2021 → 2026' },
            { label: 'Distinction', value: 'President&apos;s Scholarship' },
            { label: 'Learning', value: 'Systems · AI · Design' }
          ]
        }
      },
      {
        id: 'contact',
        title: 'Contact Nodes',
        subtitle: 'Let\'s collaborate',
        accent: '#F472B6',
        position: { x: 1000, y: 940, width: 540, height: 480 },
        content: (
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Contact</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Let&apos;s collaborate</h3>
              <p className="mt-2 text-base text-slate-600">
                Exploring roles and partnerships where immersive product experiences meet technical depth.
              </p>
              <div className="mt-6 grid gap-3 text-sm text-slate-600">
                <a
                  className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 transition hover:-translate-y-1 hover:bg-white"
                  href="mailto:victorwu07@gmail.com"
                >
                  <span>Email</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400">victorwu07@gmail.com</span>
                </a>
                <a
                  className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 transition hover:-translate-y-1 hover:bg-white"
                  href="https://www.linkedin.com/in/victorwua634911b5/"
                >
                  <span>LinkedIn</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400">/victorwu</span>
                </a>
                <a
                  className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 transition hover:-translate-y-1 hover:bg-white"
                  href="https://github.com/VictorWu03"
                >
                  <span>GitHub</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400">@VictorWu03</span>
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Canada/US', 'Front-end', 'AI/ML', 'New Grad 2026'].map((item) => (
                <Pill key={item} label={item} />
              ))}
            </div>
          </div>
        ),
        inspector: {
          headline: 'Connection Points',
          description:
            'Let&apos;s talk about design systems, creative tooling, or building intuitive cloud experiences.',
          details: [
            { label: 'Email', value: 'victor@example.com' },
            { label: 'Timezone', value: 'PT (UTC-8)' },
            { label: 'Preferred', value: 'Product + Platform Teams' }
          ],
          links: [
            { label: 'GitHub', href: 'https://github.com/VictorWu03' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/victorwua634911b5/' }
          ]
        }
      }
    ],
    []
  );

  const framesById = useMemo(() => {
    const map: Record<string, Frame> = {};
    frames.forEach((frame) => {
      map[frame.id] = frame;
    });
    return map;
  }, [frames]);

  const hotspots: HotspotConfig[] = useMemo(
    () => [
      {
        id: 'hotspot-experience',
        label: 'Versa Systems',
        description: 'Zoom into my Versa Networks timeline and outcomes.',
        targetFrame: 'experience',
        offset: { y: -120 }
      },
      {
        id: 'hotspot-projects',
        label: 'AI Lab',
        description: 'See how I blend AI, finance, and storytelling.',
        targetFrame: 'projects',
        offset: { y: -120 }
      },
      {
        id: 'hotspot-education',
        label: 'UW Roots',
        description: 'Coursework and highlights from Waterloo.',
        targetFrame: 'education',
        offset: { y: -100 }
      }
    ],
    []
  );

  const activeFrame = frames.find((frame) => frame.id === activeFrameId);

  const handleFocus = (frameId: string) => {
    setActiveFrameId(frameId);
    setHasInteracted(true);

    const frame = framesById[frameId];
    const ref = transformRef.current;

    if (!frame || !ref || !ref.instance || !ref.instance.wrapperComponent) {
      return;
    }

    const frameElement = document.getElementById(frameId);

    if (!frameElement || !ref.instance.contentComponent) {
      return;
    }

    const wrapper = ref.instance.wrapperComponent;
    const content = ref.instance.contentComponent;
    const { scale: currentScale } = ref.instance.transformState;

    const frameRect = frameElement.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const wrapperRect = wrapper.getBoundingClientRect();

    const frameWidth = frameRect.width / currentScale;
    const frameHeight = frameRect.height / currentScale;

    const paddingFactor = 1.18;
    const baseScale = Math.min(
      wrapperRect.width / (frameWidth * paddingFactor),
      wrapperRect.height / (frameHeight * paddingFactor)
    );

    const minScale = ref.instance.props.minScale ?? 0.5;
    const maxScale = ref.instance.props.maxScale ?? 2.4;
    const targetScale = Math.min(maxScale, Math.max(minScale, Math.min(baseScale, 1.12)));

    const frameCenterX =
      (frameRect.left - contentRect.left) / currentScale + frameWidth / 0.8;
    const frameCenterY =
      (frameRect.top - contentRect.top) / currentScale + frameHeight / 0.8;

    const positionX = wrapperRect.width / 2 - frameCenterX * targetScale;
    const positionY = wrapperRect.height / 2 - frameCenterY * targetScale;

    ref.setTransform(positionX, positionY, targetScale, 520, 'easeOutQuad');
  };

  const handleResetView = () => {
    setHasInteracted(false);
    setActiveFrameId('');
    transformRef.current?.resetTransform(400, 'easeOutQuad');
  };

  const handleZoomIn = (step = 0.12) => {
    transformRef.current?.zoomIn(step);
  };

  const handleZoomOut = (step = 0.12) => {
    transformRef.current?.zoomOut(step);
  };

  const handleClearSelection = () => {
    setHasInteracted(false);
    setActiveFrameId('');
  };

  return (
    <div className="h-screen bg-slate-200/80 text-slate-900">
      <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center md:hidden">
        <h1 className="text-2xl font-semibold text-slate-900">Desktop canvas required</h1>
        <p className="text-sm text-slate-600">
          This workspace is designed for larger viewports. Visit on a desktop or tablet to explore the interactive Figma-style canvas.
        </p>
      </div>
      <div className="hidden h-full w-full md:flex">
        <aside className="flex w-64 flex-col border-r border-slate-300/50 bg-white/70 px-6 py-8 backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Layers</p>
            <div className="mt-6 space-y-2">
              {frames.map((frame, index) => {
                const isActive = frame.id === activeFrameId;
                return (
                  <button
                    key={frame.id}
                    onClick={() => handleFocus(frame.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                      isActive
                        ? 'border-slate-400/80 bg-slate-100 text-slate-900 shadow-inner'
                        : 'border-transparent bg-transparent text-slate-500 hover:border-slate-200 hover:bg-slate-100/80 hover:text-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {frame.title}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: frame.accent }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-auto space-y-4 text-xs text-slate-500">
            <div>
              <p className="uppercase tracking-[0.3em] text-slate-400">Workspace</p>
              {/* <p className="mt-2 text-slate-500">Live v2.0 · Last updated Feb 2025</p> */}
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/70 p-3">
              <p className="font-medium text-slate-600">Canvas Tips</p>
              <p className="mt-2 text-slate-500">Scroll to zoom · Click + drag to pan · Tap a hotspot to recenter.</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white/70 p-3">
              <p className="font-medium text-slate-600">Quick Controls</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => handleZoomOut(0.12)}
                  className="flex-1 min-w-[96px] rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:bg-slate-100"
                >
                  Zoom −
                </button>
                <button
                  onClick={() => handleZoomIn(0.12)}
                  className="flex-1 min-w-[96px] rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:bg-slate-100"
                >
                  Zoom +
                </button>
                <button
                  onClick={handleClearSelection}
                  className="w-full rounded-lg border border-slate-200/80 bg-slate-900/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:bg-slate-900"
                >
                  Deselect frame
                </button>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-slate-300/50 bg-white/70 px-6 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                VW
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Victor Wu</p>
                <p className="text-sm font-medium text-slate-600">My Portfolio Workspace</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleZoomOut(0.15)}
                className="rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-white"
              >
                −
              </button>
              <button
                onClick={() => handleZoomIn(0.15)}
                className="rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-white"
              >
                +
              </button>
              <button
                onClick={handleResetView}
                className="rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-white"
              >
                Reset
              </button>
            </div>
          </header>

          <div className="relative flex flex-1 overflow-hidden bg-slate-200/80">
            <TransformWrapper
              ref={transformRef}
              initialScale={0.75}
              minScale={0.5}
              maxScale={2.4}
              limitToBounds={false}
              centerOnInit
              smooth
              wheel={{ step: 0.08, activationKeys: [], excluded: ['button', 'input', 'textarea'] }}
              pinch={{ step: 5 }}
              doubleClick={{ disabled: true }}
              panning={{ velocityDisabled: true }}
            >
              <TransformComponent wrapperClass="w-full h-full" contentClass="w-full h-full">
                <div
                  id="workspace-canvas"
                  className="relative mx-auto h-[1600px] w-[2400px]"
                >
                  <div className="absolute inset-0 rounded-[40px] border border-slate-300/50 bg-gradient-to-br from-white/90 via-slate-100/90 to-slate-200/80 shadow-[0_40px_120px_-50px_rgba(15,23,42,0.6)]" />
                  <div className="absolute inset-0 rounded-[40px] border border-transparent">
                    <div className="pointer-events-none absolute inset-0 rounded-[40px] bg-[linear-gradient(90deg,rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(0deg,rgba(148,163,184,0.15)_1px,transparent_1px)] bg-[size:120px_120px]" />
                    {frames.map((frame) => {
                      const isActive = frame.id === activeFrameId;
                      const isDimmed = hasInteracted && !isActive;
                      return (
                        <motion.article
                          key={frame.id}
                          id={frame.id}
                          onClick={() => handleFocus(frame.id)}
                          whileHover={{ y: -6 }}
                          whileTap={{ scale: 0.99 }}
                          animate={{
                            scale: isActive ? 1 : isDimmed ? 0.96 : 1,
                            opacity: isActive ? 1 : isDimmed ? 0.45 : 1,
                            filter: isDimmed ? 'blur(4px)' : 'blur(0px)'
                          }}
                          transition={{ duration: 0.55, ease: 'easeOut' }}
                          className="group absolute flex h-full cursor-pointer flex-col rounded-3xl border bg-white/85 p-10 shadow-2xl shadow-slate-900/10 backdrop-blur-lg transition-all"
                          style={{
                            left: frame.position.x,
                            top: frame.position.y,
                            width: frame.position.width,
                            height: frame.position.height,
                            borderColor: isActive ? frame.accent : 'rgba(148, 163, 184, 0.35)',
                            boxShadow: isActive
                              ? '0 45px 80px -40px rgba(15, 23, 42, 0.4)'
                              : '0 25px 60px -45px rgba(15, 23, 42, 0.35)'
                          }}
                        >
                          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                            <span
                              className="inline-block h-2 w-2 rounded-full"
                              style={{ backgroundColor: frame.accent }}
                            />
                            {frame.subtitle ?? 'Frame'}
                          </div>
                          <div className="mt-4 flex-1">{frame.content}</div>
                        </motion.article>
                      );
                    })}

                    {hotspots.map((hotspot) => {
                      const frame = framesById[hotspot.targetFrame];
                      if (!frame) return null;

                      const hotspotX =
                        frame.position.x + frame.position.width / 2 + (hotspot.offset?.x ?? 0);
                      const hotspotY =
                        frame.position.y + (hotspot.offset?.y ?? -90);

                      return (
                        <button
                          key={hotspot.id}
                          onClick={(event) => {
                            event.stopPropagation();
                            handleFocus(hotspot.targetFrame);
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300/60 bg-slate-900/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-100 shadow-lg shadow-slate-900/40 transition hover:-translate-y-2 hover:bg-slate-900"
                          style={{ left: hotspotX, top: hotspotY }}
                          title={hotspot.description}
                          aria-label={hotspot.description}
                        >
                          {hotspot.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </TransformComponent>
            </TransformWrapper>

            <div className="pointer-events-none absolute bottom-10 right-10 z-20 flex flex-col gap-3">
              <div className="pointer-events-auto flex flex-col gap-2 rounded-2xl border border-slate-300/60 bg-slate-900/90 p-4 text-slate-100 shadow-xl shadow-slate-900/40">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-300">Canvas Controls</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleZoomOut(0.12)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-semibold text-slate-100 transition hover:bg-white/20"
                  >
                    −
                  </button>
                  <button
                    onClick={() => handleZoomIn(0.12)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-semibold text-slate-100 transition hover:bg-white/20"
                  >
                    +
                  </button>
                  <button
                    onClick={handleResetView}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-100 transition hover:bg-white/20"
                  >
                    Show all
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="flex w-72 flex-col border-l border-slate-300/50 bg-white/70 px-6 py-8 backdrop-blur-xl">
          <div className="flex-1 overflow-y-auto pr-2">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Inspector</p>
            {activeFrame ? (
              <div className="mt-5 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{activeFrame.inspector.headline}</h3>
                  <p className="mt-3 text-sm text-slate-600">{activeFrame.inspector.description}</p>
                </div>
                <div className="space-y-3 text-sm">
                  {activeFrame.inspector.details.map((detail) => (
                    <div key={detail.label} className="flex justify-between text-slate-500">
                      <span className="font-medium text-slate-400">{detail.label}</span>
                      <span className="text-slate-700">{detail.value}</span>
                    </div>
                  ))}
                </div>
                {activeFrame.inspector.quickNotes && (
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Highlights</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {activeFrame.inspector.quickNotes.map((note) => (
                        <li key={note} className="rounded-lg border border-slate-200/60 bg-white/70 px-3 py-2">
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {activeFrame.inspector.links && (
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Links</p>
                    <div className="mt-3 space-y-2">
                      {activeFrame.inspector.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="flex items-center justify-between rounded-lg border border-slate-200/60 bg-white/70 px-3 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-1 hover:bg-white"
                        >
                          {link.label}
                          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-slate-200/70 bg-white/70 p-6 text-sm text-slate-500">
                Select a frame to inspect metadata, highlights, and links.
              </div>
            )}
          </div>
          <div className="mt-6 text-xs text-slate-400">
            <p className="uppercase tracking-[0.3em]">Version</p>
            <p className="mt-2 text-slate-500">Workspace build 2025.02</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
