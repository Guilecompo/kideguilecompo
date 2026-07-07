/* eslint-disable @next/next/no-img-element */
"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BriefcaseBusinessIcon,
  FolderGit2Icon,
  GraduationCapIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Dock, DockIcon } from "@/components/ui/dock";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { AnimatePresence, motion } from "framer-motion";

import { useEffect, useState } from "react";

import { FaNodeJs, FaPhp, FaReact } from "react-icons/fa";

import {
  SiExpress,
  SiFirebase,
  SiMysql,
  SiNextdotjs,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { Marquee } from "@/components/ui/marquee";

import type { TCountryCode } from "countries-list";
import * as React from "react";

import { DottedMap } from "@/components/ui/dotted-map";

const LandingPage = () => {
  const navItems = [
    { id: "about", icon: UserIcon, label: "About" },
    { id: "education", icon: GraduationCapIcon, label: "Education" },
    { id: "projects", icon: FolderGit2Icon, label: "Projects" },
    { id: "services", icon: BriefcaseBusinessIcon, label: "Services" },
    { id: "contact", icon: MailIcon, label: "Contact" },
  ];
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);

    if (el) {
      window.history.pushState(null, "", `#${id}`); // ✅ updates URL
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const projectCategories = [
    {
      id: "website",
      title: "Website Development",
      count: 4,
      projects: [
        {
          image: "/projects/waterbilling.png",
          title: "El Salvador Water Billing System",
          subtitle: "Capstone Project",
          techStack: ["HTML", "JavaScript", "PHP", "MySQL"],
        },
        {
          image: "/projects/adlacson.png",
          title: "A.D Lacson lll Company Website",
          subtitle: "Client Project",
          techStack: ["Next.js", "Tailwind CSS", "Shadcn UI"],
        },
        {
          image: "/projects/inventory.png",
          title: "Inventory Management System",
          subtitle: "Client Project",
          techStack: ["Next.js", "Shadcn UI", "Tailwind", "MySQL"],
        },
        {
          image: "/projects/resume.png",
          title: "Resume Builder",
          subtitle: "Personal Project",
          techStack: ["Next.js", "Shadcn UI", "Tailwind", "LocalStorage"],
        },
      ],
    },

    {
      id: "mobile",
      title: "Mobile Applications",
      count: 3,
      projects: [
        {
          image: "/projects/mobile/math.png",
          title: "Math for Kids",
          subtitle: "Academic Project",
          techStack: ["Flutter", "SQLite"],
        },
        {
          image: "/projects/mobile/quizgame.png",
          title: "QR Code Quiz Game",
          subtitle: "Academic Project",
          techStack: ["Flutter", "Firebase"],
        },
        {
          image: "/projects/mobile/shoutout.png",
          title: "ShoutOut Social App",
          subtitle: "Academic Project",
          techStack: ["Flutter", "Supabase"],
        },
      ],
    },

    {
      id: "design",
      title: "Website Designs",
      count: 3,
      projects: [
        {
          image: "/projects/design/cars.png",
          title: "Rental Cars Website Design",
          subtitle: "Client Design",
          techStack: ["Figma"],
        },
        {
          image: "/projects/design/coffee.png",
          title: "Coffee Shop Website Design",
          subtitle: "Client Design",
          techStack: ["Figma"],
        },
        {
          image: "/projects/design/adlacsonv2.png",
          title: "A.D Lacson lll V.2 Website Design",
          subtitle: "Client Design",
          techStack: ["Figma"],
        },
      ],
    },
  ];

  const [categoryPage, setCategoryPage] = useState<Record<string, number>>({});

  const getPage = (categoryId: string) => {
    return categoryPage[categoryId] || 1;
  };

  const setPage = (categoryId: string, page: number) => {
    setCategoryPage((prev) => ({
      ...prev,
      [categoryId]: page,
    }));
  };

  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1); // mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // tablet
      } else {
        setItemsPerPage(3); // desktop
      }
    };

    handleResize(); // run once on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = "about";
    }

    const id = window.location.hash.replace("#", "");
    const el = document.getElementById(id);

    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, []);

  const techStack = [
    {
      name: "React",
      icon: <FaReact className="h-8 w-8 text-cyan-400" />,
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs className="h-8 w-8" />,
    },
    {
      name: "TypeScript",
      icon: <SiTypescript className="h-8 w-8 text-blue-500" />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="h-8 w-8 text-green-500" />,
    },
    {
      name: "Express",
      icon: <SiExpress className="h-8 w-8" />,
    },
    {
      name: "PHP",
      icon: <FaPhp className="h-8 w-8 text-indigo-500" />,
    },
    {
      name: "MySQL",
      icon: <SiMysql className="h-8 w-8 text-blue-400" />,
    },
    {
      name: "Firebase",
      icon: <SiFirebase className="h-8 w-8 text-yellow-500" />,
    },
    {
      name: "Supabase",
      icon: <SiSupabase className="h-8 w-8 text-green-400" />,
    },
    {
      name: "Tailwind",
      icon: <SiTailwindcss className="h-8 w-8 text-sky-400" />,
    },
  ];

  const TechCard = ({
    name,
    icon,
  }: {
    name: string;
    icon: React.ReactNode;
  }) => {
    return (
      <div className="w-auto rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2 flex items-center gap-2">
        {icon}
        <span className="text-sm font-medium text-white">{name}</span>
      </div>
    );
  };

  type CountryCode = Lowercase<TCountryCode>;

  type MyMarker = {
    lat: number;
    lng: number;
    size: number;
    overlay: {
      countryCode: CountryCode;
      label: string;
    };
  };

  const markers: MyMarker[] = [
    {
      lat: 14.5995,
      lng: 120.9842, // Manila, Philippines
      size: 3,
      overlay: {
        countryCode: "ph",
        label: "Philippines",
      },
    },
  ];

  const mapId = React.useId();

  return (
    <div className="relative overflow-x-hidden bg-slate-950 text-slate-100 transition-colors ">
      {/* ================= BACKGROUND ================= */}
      <div className="fixed inset-0 -z-10 pointer-events-none select-none">
        <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950" />

        <div className="absolute top-0 left-0 h-125 w-125 rounded-full bg-indigo-600/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-125 w-125 rounded-full bg-blue-600/10 blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ================= FLOATING DOCK ================= */}
      <TooltipProvider>
        <div
          className="
    fixed left-1/2 z-9999 -translate-x-1/2
    bottom-4 md:top-6 md:bottom-auto
  "
          style={{ pointerEvents: "auto" }}
        >
          <Dock direction="middle">
            {navItems.map((item) => (
              <DockIcon key={item.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault(); // prevents instant jump
                        scrollToSection(item.id);
                      }}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "flex flex-col items-center justify-center size-14 rounded-full text-slate-200 hover:text-white hover:bg-slate-800 transition",
                      )}
                    >
                      <item.icon className="size-5" />

                      {/* mobile label only */}
                      <span className="text-[10px] mt-1 leading-none md:hidden">
                        {item.label}
                      </span>
                    </Link>
                  </TooltipTrigger>

                  {/* desktop tooltip only */}
                  <TooltipContent className="hidden md:block">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            ))}
          </Dock>
        </div>
      </TooltipProvider>

      {/* ================= ABOUT ================= */}
      <section id="about" className="min-h-screen pt-8 md:pt-32 px-6 ">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-5">
          {/* LEFT */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-medium tracking-widest text-indigo-400">
              FULL STACK DEVELOPER
            </p>

            <h1 className="mb-6 text-5xl font-bold md:text-7xl text-slate-100">
              Kide Guile Compo
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Information Technology graduate specializing in System
              Development. Passionate about building scalable web applications,
              mobile apps, APIs, and enterprise-grade digital systems that solve
              real-world problems.
            </p>

            <p className="mt-6 max-w-3xl text-slate-400">
              Experienced in React, Next.js, TypeScript, Flutter, Node.js,
              Express, PHP, MySQL, Firebase, and Supabase. Focused on building
              maintainable, scalable, and performance-driven applications.
            </p>

            {/* SOCIALS */}
            <div className="mt-10 flex gap-4">
              <Link
                href="https://github.com/Guilecompo"
                target="_blank"
                className="rounded-2xl border border-slate-700 bg-slate-900/60 p-3 hover:bg-slate-800 transition"
              >
                <FaGithub className="h-5 w-5" />
              </Link>

              <Link
                href="https://www.linkedin.com/in/kideguilecompo/"
                target="_blank"
                className="rounded-2xl border border-slate-700 bg-slate-900/60 p-3 hover:bg-slate-800 transition"
              >
                <FaLinkedin className="h-5 w-5" />
              </Link>

              <Link
                href="https://www.instagram.com/_kd.gl/"
                target="_blank"
                className="rounded-2xl border border-slate-700 bg-slate-900/60 p-3 hover:bg-slate-800 transition"
              >
                <FaInstagram className="h-5 w-5" />
              </Link>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500 transition"
              >
                View Projects
              </Link>

              <Link
                href="#contact"
                className="rounded-full border border-slate-700 bg-slate-900/40 px-6 py-3 font-medium text-slate-200 hover:bg-slate-800 transition"
              >
                Hire Me
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end lg:col-span-2">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="relative h-[400px] w-[360px] overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/60 md:h-[500px] md:w-[400px]">
                <img
                  src="/image.jpg"
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
      </div>

      {/* ================= EDUCATION ================= */}
      <section
        id="education"
        className="min-h-screen px-4 py-10 md:px-6 md:py-32 items-center justify-center flex"
      >
        <div className="w-full max-w-7xl">
          {/* Heading */}
          <div className="mb-8 text-center">
            <p className="font-medium tracking-widest text-indigo-400">
              EDUCATION & EXPERIENCE
            </p>

            <h2 className="mt-2 text-4xl md:text-5xl font-bold">My Journey</h2>
          </div>

          {/* Education */}
          <Card className="mx-auto mb-4 max-w-4xl overflow-hidden border border-slate-800 bg-slate-900/60">
            <div className="grid grid-cols-1 md:grid-cols-[280px_1fr]">
              {/* Image */}
              <div className="flex items-center justify-center px-6 md:px-10">
                <img
                  src="/coc1.jpg"
                  alt="PHINMA Cagayan de Oro College"
                  className="h-48 w-full rounded-xl object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="text-white/80">
                    PHINMA Cagayan de Oro College
                  </Badge>

                  <Badge variant="secondary">2021 - 2025</Badge>
                </div>

                <h3 className="mb-3 text-2xl font-bold text-white">
                  Bachelor of Science in Information Technology
                </h3>

                <p className="text-sm leading-relaxed text-slate-400">
                  Specialized in System Development with experience in web
                  development, mobile applications, database design, software
                  engineering, and UI/UX design.
                </p>
              </div>
            </div>
          </Card>

          {/* Experience */}
          <div>
            <h3 className="mb-2 text-center text-2xl font-bold">Experience</h3>

            <div className="grid gap-4 md:grid-cols-3">
              {/* Web Developer */}
              <Card className="border h-auto border-slate-800 bg-slate-900/60">
                <CardContent className="px-5 py-1 md:px-5 md:py-2">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="font-semibold text-white text-lg">
                      Web Developer
                    </h4>

                    <Badge variant="secondary">Jan 2026 - March 2026</Badge>
                  </div>

                  <p className="mb-2 text-sm md:text-xs font-medium text-white/80">
                    A.D. Lacson III Developers and Construction Corporation
                  </p>
                  <p className="mb-2 text-sm font-medium text-cyan-400">
                    Freelance / Project-Based
                  </p>

                  <p className="text-sm text-slate-400">
                    Developed websites, dashboards, APIs, and business systems
                    using React, Next.js, Node.js, PHP, and MySQL.
                  </p>
                </CardContent>
              </Card>

              {/* Data Encoder Specialist */}
              <Card className="border border-slate-800 bg-slate-900/60">
                <CardContent className="px-5 py-1 md:px-5 md:py-2">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="font-semibold text-white text-lg">
                      EDP Encoder - Intern
                    </h4>

                    <Badge variant="secondary">Dec 2024 - Mar 2025</Badge>
                  </div>

                  <p className="mb-2 text-sm md:text-xs font-medium text-white/80">
                    CLIMBS Life and General Insurance Cooperative
                  </p>

                  <p className="mb-2 text-sm font-medium text-cyan-400">
                    Internship Experience
                  </p>

                  <p className="text-sm text-slate-400">
                    Managed records, validated information, maintained data
                    accuracy, and supported reporting processes.
                  </p>
                </CardContent>
              </Card>

              {/* Programming Tutor */}
              <Card className="border border-slate-800 bg-slate-900/60">
                <CardContent className="px-5 py-1 md:px-5 md:py-2">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="font-semibold text-white text-lg">
                      Programming Tutor
                    </h4>

                    <Badge variant="secondary">Aug 2023 - May 2025</Badge>
                  </div>

                  <p className="mb-2 text-sm md:text-xs font-medium text-white/80">
                    PHINMA Cagayan de Oro College - IT Department
                  </p>

                  <p className="mb-2 text-sm font-medium text-cyan-400">
                    Teaching Assistant / Peer Tutor
                  </p>

                  <p className="text-sm text-slate-400">
                    Guided students in programming, debugging, algorithms, web
                    development, and software engineering concepts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
      </div>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="min-h-screen px-6 py-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-14 text-center">
            <p className="font-medium tracking-widest text-indigo-400">
              FEATURED WORK
            </p>

            <h2 className="mt-3 text-5xl font-bold">Projects</h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              A collection of full-stack, mobile, and UI/UX projects.
            </p>
          </div>

          {/* Categories */}
          <div className="space-y-20">
            {projectCategories.map((category) => {
              const currentPage = getPage(category.id);

              const start = (currentPage - 1) * itemsPerPage;
              const end = start + itemsPerPage;

              const totalPages = Math.ceil(
                category.projects.length / itemsPerPage,
              );

              const paginatedProjects = category.projects.slice(start, end);

              return (
                <div key={category.id}>
                  {/* Category Header */}
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {category.title}
                    </h3>

                    <span className="text-sm text-slate-400">
                      {category.projects.length} projects
                    </span>
                  </div>

                  {/* Projects Grid */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${category.id}-${currentPage}`}
                      initial={{
                        opacity: 0,
                        y: 20,
                        filter: "blur(8px)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                        filter: "blur(8px)",
                      }}
                      transition={{
                        duration: 0.35,
                        ease: "easeInOut",
                      }}
                      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {paginatedProjects.map((project, index) => (
                        <motion.div
                          key={project.title}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.08,
                          }}
                          className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition hover:border-indigo-500/50"
                        >
                          {/* Image */}
                          <div className="relative overflow-hidden">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                          </div>

                          {/* Content */}
                          <div className="p-4">
                            <h4 className="text-lg font-semibold text-white">
                              {project.title}
                            </h4>

                            <p className="text-xs text-slate-400">
                              {project.subtitle}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1">
                              {project.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pagination */}
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <button
                      disabled={currentPage === 1}
                      onClick={() =>
                        setPage(category.id, Math.max(currentPage - 1, 1))
                      }
                      className="rounded-lg border border-slate-700 px-3 py-1 text-sm text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Prev
                    </button>

                    <span className="text-xs text-slate-400">
                      Page {currentPage} / {totalPages}
                    </span>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() =>
                        setPage(
                          category.id,
                          Math.min(currentPage + 1, totalPages),
                        )
                      }
                      className="rounded-lg border border-slate-700 px-3 py-1 text-sm text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
      </div>

      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="min-h-screen pt-8 md:pt-28 px-6 flex items-center justify-center"
      >
        <div className="max-w-7xl w-full">
          <div className="text-center mb-4">
            <p className="text-indigo-400 tracking-widest font-medium">
              WHAT I OFFER
            </p>
            <h2 className="text-5xl font-bold mt-1">Services</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Website Development */}
              <Card className="relative overflow-hidden border-slate-800 bg-slate-900/60 pt-0">
                <div className="absolute inset-0 z-30 aspect-video" />

                <img
                  src="/website.png"
                  alt="Website Development"
                  className="relative z-20 aspect-video w-full object-cover"
                />

                <CardHeader className="relative z-40">
                  <CardAction>
                    <Badge variant="secondary">Popular</Badge>
                  </CardAction>

                  <CardTitle className="text-white">
                    Website Development
                  </CardTitle>

                  <CardDescription>
                    Modern business websites, portfolio websites, dashboards,
                    e-commerce platforms, and custom web applications.
                  </CardDescription>
                </CardHeader>

                <CardFooter className="relative z-40">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=kideguilecompo03@gmail.com&su=Website%20Development%20Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full">Hire Me</Button>
                  </a>
                </CardFooter>
              </Card>

              {/* Mobile App Development */}
              <Card className="relative overflow-hidden border-slate-800 bg-slate-900/60 pt-0">
                <div className="absolute inset-0 z-30 aspect-video" />

                <img
                  src="/mobile.png"
                  alt="Mobile App Development"
                  className="relative z-20 aspect-video w-full object-cover"
                />

                <CardHeader className="relative z-40">
                  <CardAction>
                    <Badge variant="secondary">Flutter</Badge>
                  </CardAction>

                  <CardTitle className="text-white">
                    Mobile App Development
                  </CardTitle>

                  <CardDescription>
                    Android and cross-platform applications built with Flutter,
                    Firebase, Supabase, and modern backend technologies.
                  </CardDescription>
                </CardHeader>

                <CardFooter className="relative z-40">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=kideguilecompo03@gmail.com&su=Mobile%20Development%20Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full">Hire Me</Button>
                  </a>
                </CardFooter>
              </Card>

              {/* Website Design */}
              <Card className="relative overflow-hidden border-slate-800 bg-slate-900/60 pt-0">
                <div className="absolute inset-0 z-30 aspect-video" />

                <img
                  src="/website_des.png"
                  alt="Website Design"
                  className="relative z-20 aspect-video w-full object-cover"
                />

                <CardHeader className="relative z-40">
                  <CardAction>
                    <Badge variant="secondary">UI/UX</Badge>
                  </CardAction>

                  <CardTitle className="text-white">Website Design</CardTitle>

                  <CardDescription>
                    Professional UI/UX design, landing pages, dashboards,
                    prototypes, and responsive website layouts using Figma.
                  </CardDescription>
                </CardHeader>

                <CardFooter className="relative z-40">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=kideguilecompo03@gmail.com&su=Website%20Design%20Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full">Hire Me</Button>
                  </a>
                </CardFooter>
              </Card>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-3 overflow-hidden">
              <Marquee pauseOnHover className="[--duration:25s]">
                {techStack.map((tech) => (
                  <TechCard key={tech.name} name={tech.name} icon={tech.icon} />
                ))}
              </Marquee>
            </div>
            {/*  */}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
      </div>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="min-h-screen pt-8 md:pt-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-indigo-400 tracking-widest font-medium">
              CONTACT
            </p>

            <h2 className="text-5xl font-bold mt-1 mb-2">
              Let&apos;s Work Together
            </h2>

            <p className="text-slate-400 max-w-2xl mx-auto">
              Open for freelance and full-time opportunities. Let&apos;s build
              scalable digital solutions together.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* LEFT CARD */}
            <Card className="border-slate-800 bg-slate-900/60">
              <CardHeader>
                <CardTitle className="text-white">
                  Available Worldwide
                </CardTitle>

                <CardDescription>
                  Based in the Philippines and available for remote work,
                  freelance projects, and full-time opportunities.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="relative h-87.5 w-full overflow-hidden rounded-xl border border-slate-800">
                  <div className="absolute inset-0 bg-radial from-transparent to-slate-950/90" />

                  <DottedMap<MyMarker>
                    markers={markers}
                    renderMarkerOverlay={({ marker, x, y, r, index }) => {
                      const { countryCode, label } = marker.overlay;

                      const href = `https://flagcdn.com/w80/${countryCode}.webp`;

                      const clipId = `${mapId}-flag-${index}`.replace(
                        /:/g,
                        "-",
                      );

                      const imgR = r * 0.75;

                      const fontSize = r * 0.9;
                      const pillH = r * 1.5;
                      const pillW = label.length * (fontSize * 0.62) + r * 1.4;

                      const pillX = x + r + r * 0.6;
                      const pillY = y - pillH / 2;

                      return (
                        <g style={{ pointerEvents: "none" }}>
                          <clipPath id={clipId}>
                            <circle cx={x} cy={y} r={imgR} />
                          </clipPath>

                          <image
                            href={href}
                            x={x - imgR}
                            y={y - imgR}
                            width={imgR * 2}
                            height={imgR * 2}
                            preserveAspectRatio="xMidYMid slice"
                            clipPath={`url(#${clipId})`}
                          />

                          <rect
                            x={pillX}
                            y={pillY}
                            width={pillW}
                            height={pillH}
                            rx={pillH / 2}
                            fill="rgba(0,0,0,0.55)"
                          />

                          <text
                            x={pillX + r * 0.7}
                            y={y + fontSize * 0.35}
                            fontSize={fontSize}
                            fill="white"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* RIGHT CARD */}
            <Card className="border-slate-800 bg-slate-900/60">
              <CardHeader>
                <CardTitle className="text-white">
                  Contact Information
                </CardTitle>

                <CardDescription>
                  Feel free to reach out for projects, collaborations, or job
                  opportunities.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="font-medium text-white">
                    kideguilecompo03@gmail.com
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="font-medium text-white">Philippines</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Availability</p>
                  <p className="font-medium text-green-400">
                    Available for Work
                  </p>
                </div>
              </CardContent>

              <CardFooter>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=kideguilecompo03@gmail.com&su=Website%20Development%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button className="w-full">Send Email</Button>
                </a>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
