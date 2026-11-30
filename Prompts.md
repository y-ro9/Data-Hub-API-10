# AI Interaction Log (Prompts.md)

Sprint 10: Data Storm - Track B (Fullstack)

## Prompt 1: MongoDB Atlas Connection & Security
**Prompt:** I am transitioning my Express app from in-memory arrays to MongoDB Atlas. How do I securely connect using Mongoose and ensure my credentials are not pushed to GitHub?
**Action Taken:** Created `.env` file for `MONGO_URI` and added `.env` to `.gitignore`. Initialized `db.js` to handle the Mongoose connection.

## Prompt 2: Fixing Nodemon Crash
**Prompt:** I am getting `Error: Cannot find module './routes/posts'` when starting the server. How do I resolve this?
**Action Taken:** Understood that `server.js` was requiring a file that hadn't been created yet. Created the `routes` and `models` directories and scaffolded the required files.

## Prompt 3: Schema Design for Relational Data
**Prompt:** I need to link my Post schema to a User schema. How do I define this relationship in Mongoose?
**Action Taken:** Added `authorId` field in Post schema with `type: mongoose.Schema.Types.ObjectId` and `ref: 'User'`.

## Prompt 4: Querying and Hydrating Data
**Prompt:** How do I replace the authorId with the actual user object when fetching posts?
**Action Taken:** Used `.populate('authorId', 'name email')` in the `GET /posts` route to hydrate the relational data.

## Prompt 5: Aggregation Pipeline for Top 3 Recent Posts
**Prompt:** I need an endpoint `GET /posts/top/recent` that returns the 3 most recently created posts. What is the best way to do this in Mongoose?
**Action Taken:** Implemented `Post.aggregate([{ $sort: { createdAt: -1 } }, { $limit: 3 }])` and then used `Post.populate()` on the aggregated results.