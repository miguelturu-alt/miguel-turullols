import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** Bloques de contenido únicos (textos de una página, menú, footer, tema…). */
export const contentBlocks = pgTable("content_blocks", {
  key: text("key").primaryKey(),
  data: jsonb("data").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const mythologies = pgTable("mythologies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  emoji: text("emoji").notNull().default(""),
  status: text("status").$type<"available" | "coming_soon">().notNull().default("coming_soon"),
  badge: text("badge").notNull().default(""),
  pageTitle: text("page_title").notNull().default(""),
  pageSubtitle: text("page_subtitle").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  mythologyId: integer("mythology_id")
    .notNull()
    .references(() => mythologies.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  author: text("author").notNull().default(""),
  coverUrl: text("cover_url").notNull().default(""),
  coverAlt: text("cover_alt").notNull().default(""),
  badge: text("badge").notNull().default(""),
  descriptionHtml: text("description_html").notNull().default(""),
  amazonUrl: text("amazon_url").notNull().default(""),
  chapterPdfUrl: text("chapter_pdf_url").notNull().default(""),
  chapterPdfFilename: text("chapter_pdf_filename").notNull().default(""),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const characters = pgTable("characters", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull().default(""),
  emoji: text("emoji").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  traits: text("traits").array().notNull().default([]),
  description: text("description").notNull().default(""),
  featuredOnHome: boolean("featured_on_home").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const news = pgTable("news", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull().default(""),
  /** Clave de la paleta fija (ver lib/content/palette.ts). */
  color: text("color").notNull().default("blue"),
  /** Fecha ISO yyyy-mm-dd. */
  date: text("date").notNull(),
  excerpt: text("excerpt").notNull().default(""),
  bodyHtml: text("body_html").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  emoji: text("emoji").notNull().default("📰"),
  published: boolean("published").notNull().default(true),
});

export const curiosities = pgTable("curiosities", {
  id: serial("id").primaryKey(),
  theme: text("theme").$type<"greek" | "norse">().notNull(),
  emoji: text("emoji").notNull().default(""),
  title: text("title").notNull(),
  fact: text("fact").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const loginAttempts = pgTable("login_attempts", {
  id: serial("id").primaryKey(),
  ip: text("ip").notNull(),
  attemptedAt: timestamp("attempted_at", { withTimezone: true }).notNull().defaultNow(),
});
