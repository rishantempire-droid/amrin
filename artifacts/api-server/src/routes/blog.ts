import { Router, type IRouter } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateBlogPostBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/blog", async (_req, res): Promise<void> => {
  const posts = await db.select().from(blogPostsTable)
    .where(eq(blogPostsTable.published, "true"))
    .orderBy(blogPostsTable.createdAt);
  res.json(posts);
});

router.post("/blog", async (req, res): Promise<void> => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [post] = await db.insert(blogPostsTable).values({
    title: parsed.data.title,
    slug: parsed.data.slug,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    category: parsed.data.category,
    author: parsed.data.author ?? "Amrin Global Editorial",
    coverImage: parsed.data.coverImage ?? null,
    published: parsed.data.published ?? "false",
    readTimeMinutes: parsed.data.readTimeMinutes ?? "5",
  }).returning();
  req.log.info({ postId: post.id }, "Blog post created");
  res.status(201).json(post);
});

router.get("/blog/:slug", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
  const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.slug, raw));
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  res.json(post);
});

export default router;
