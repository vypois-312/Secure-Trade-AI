import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { postsTable, postLikesTable, usersTable } from "@workspace/db";
import { eq, desc, and } from "drizzle-orm";

const router: IRouter = Router();

const DEMO_USER_ID = 1;

router.get("/feed/posts", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const posts = await db
      .select({
        id: postsTable.id,
        authorId: postsTable.authorId,
        authorName: usersTable.displayName,
        authorAvatar: usersTable.avatarUrl,
        authorRole: usersTable.role,
        content: postsTable.content,
        imageUrl: postsTable.imageUrl,
        ticker: postsTable.ticker,
        likes: postsTable.likes,
        comments: postsTable.comments,
        createdAt: postsTable.createdAt,
      })
      .from(postsTable)
      .leftJoin(usersTable, eq(postsTable.authorId, usersTable.id))
      .orderBy(desc(postsTable.createdAt))
      .limit(limit)
      .offset(offset);

    const likes = await db
      .select({ postId: postLikesTable.postId })
      .from(postLikesTable)
      .where(eq(postLikesTable.userId, DEMO_USER_ID));

    const likedPostIds = new Set(likes.map((l) => l.postId));

    const result = posts.map((p) => ({
      ...p,
      authorName: p.authorName ?? "Unknown",
      authorRole: p.authorRole ?? "user",
      isLiked: likedPostIds.has(p.id),
      createdAt: p.createdAt.toISOString(),
    }));

    res.json({ posts: result, total: result.length, page });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

router.post("/feed/posts", async (req, res) => {
  try {
    const { content, imageUrl, ticker } = req.body;
    if (!content) return res.status(400).json({ error: "Content required" });

    const [post] = await db
      .insert(postsTable)
      .values({ authorId: DEMO_USER_ID, content, imageUrl, ticker })
      .returning();

    const [author] = await db
      .select({ displayName: usersTable.displayName, avatarUrl: usersTable.avatarUrl, role: usersTable.role })
      .from(usersTable)
      .where(eq(usersTable.id, DEMO_USER_ID));

    res.status(201).json({
      ...post,
      authorName: author?.displayName ?? "User",
      authorAvatar: author?.avatarUrl ?? null,
      authorRole: author?.role ?? "user",
      isLiked: false,
      createdAt: post.createdAt.toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create post" });
  }
});

router.post("/feed/posts/:postId/like", async (req, res) => {
  try {
    const postId = Number(req.params.postId);
    const userId = DEMO_USER_ID;

    const existing = await db
      .select()
      .from(postLikesTable)
      .where(and(eq(postLikesTable.postId, postId), eq(postLikesTable.userId, userId)));

    let liked: boolean;
    let newLikes: number;

    if (existing.length > 0) {
      await db
        .delete(postLikesTable)
        .where(and(eq(postLikesTable.postId, postId), eq(postLikesTable.userId, userId)));
      const [updated] = await db
        .update(postsTable)
        .set({ likes: db.$count(postLikesTable, eq(postLikesTable.postId, postId)) })
        .where(eq(postsTable.id, postId))
        .returning({ likes: postsTable.likes });
      liked = false;
      newLikes = (Number(updated?.likes) || 1) - 1;
    } else {
      await db.insert(postLikesTable).values({ postId, userId });
      const [updated] = await db
        .update(postsTable)
        .set({ likes: db.$count(postLikesTable, eq(postLikesTable.postId, postId)) })
        .where(eq(postsTable.id, postId))
        .returning({ likes: postsTable.likes });
      liked = true;
      newLikes = Number(updated?.likes) || 1;
    }

    res.json({ liked, likes: newLikes });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to like post" });
  }
});

export default router;
