import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f0868ce1/health", (c) => {
  return c.json({ status: "ok" });
});

// ===== POSTER GALLERY ROUTES =====

// Get all posters (sorted by timestamp, newest first)
app.get("/make-server-f0868ce1/posters", async (c) => {
  try {
    const posters = await kv.getByPrefix("poster:");
    // Sort by timestamp descending
    const sorted = posters.sort((a, b) => b.timestamp - a.timestamp);
    return c.json({ success: true, posters: sorted });
  } catch (error) {
    console.log("Error fetching posters:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Upload new poster
app.post("/make-server-f0868ce1/posters", async (c) => {
  try {
    const body = await c.req.json();
    const { groupName, members, imageData, uploadedBy } = body;

    if (!groupName || !members || !imageData) {
      return c.json({ success: false, error: "Missing required fields: groupName, members, imageData" }, 400);
    }

    const posterId = `poster:${Date.now()}`;
    const poster = {
      id: posterId,
      groupName,
      members,
      imageData,
      uploadedBy,
      timestamp: Date.now(),
      likes: [],
      comments: [],
    };

    await kv.set(posterId, poster);
    console.log(`New poster uploaded by group: ${groupName}`);

    return c.json({ success: true, poster });
  } catch (error) {
    console.log("Error uploading poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Like a poster
app.post("/make-server-f0868ce1/posters/:id/like", async (c) => {
  try {
    const posterId = c.req.param("id");
    const body = await c.req.json();
    const { userId } = body;

    if (!userId) {
      return c.json({ success: false, error: "Missing userId" }, 400);
    }

    const poster = await kv.get(posterId);
    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    // Toggle like
    const likes = poster.likes || [];
    const idx = likes.indexOf(userId);
    if (idx > -1) {
      likes.splice(idx, 1); // Unlike
    } else {
      likes.push(userId); // Like
    }

    poster.likes = likes;
    await kv.set(posterId, poster);
    console.log(`Poster ${posterId} liked/unliked by ${userId}. Total likes: ${likes.length}`);

    return c.json({ success: true, likes: likes.length, isLiked: idx === -1 });
  } catch (error) {
    console.log("Error liking poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Add comment to poster
app.post("/make-server-f0868ce1/posters/:id/comment", async (c) => {
  try {
    const posterId = c.req.param("id");
    const body = await c.req.json();
    const { userId, userName, text, userAvatar } = body;

    if (!userId || !userName || !text) {
      return c.json({ success: false, error: "Missing required fields: userId, userName, text" }, 400);
    }

    const poster = await kv.get(posterId);
    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    const comment = {
      id: `comment:${Date.now()}`,
      userId,
      userName,
      userAvatar: userAvatar || "🧒",
      text,
      timestamp: Date.now(),
    };

    poster.comments = [...(poster.comments || []), comment];
    await kv.set(posterId, poster);
    console.log(`New comment on poster ${posterId} by ${userName}: ${text}`);

    return c.json({ success: true, comment });
  } catch (error) {
    console.log("Error adding comment:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get single poster details
app.get("/make-server-f0868ce1/posters/:id", async (c) => {
  try {
    const posterId = c.req.param("id");
    const poster = await kv.get(posterId);

    if (!poster) {
      return c.json({ success: false, error: "Poster not found" }, 404);
    }

    return c.json({ success: true, poster });
  } catch (error) {
    console.log("Error fetching poster:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);