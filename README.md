# The Data Hub - RESTful API Server (Sprint 10: Data Storm) 🚀

A robust, scalable backend API built as part of **Sprint 10 (Track B - Fullstack Engineering)**. This project transitions from a volatile in-memory mock database to a persistent cloud database utilizing **MongoDB Atlas** and **Mongoose ODM**.

## 🛠️ Tech Stack
* **Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas (M0 Sandbox)
* **ODM:** Mongoose
* **Testing:** Postman / Thunder Client
* **Deployment:** Render.com

## ⚙️ Features Implemented

### Phase 1: Cloud Provisioning & ODM Setup (P0)
* Provisioned a free MongoDB Atlas cluster.
* Integrated Mongoose to connect Express to the cloud using a secure `.env` connection URI.
* Designed strict Schemas: `Post` (title, content, createdAt) and `User` (name, email).

### Phase 2: Live Database CRUD Logic (P1)
* Deprecated the mock array logic.
* Refactored endpoints to communicate directly with the cloud database.
* **POST** `/posts` uses `Post.create()`
* **GET** `/posts` uses `Post.find()`
* **DELETE** `/posts/:id` uses `Post.findByIdAndDelete()`

### Phase 3: Relational Modeling & Aggregation (P2)
* Established a relational link by adding `authorId` (ObjectId referencing `User`) to the `Post` schema.
* Utilized Mongoose `.populate()` to hydrate author data upon querying posts.
* Engineered an aggregation pipeline (`$sort` + `$limit`) to fetch the **Top 3 Most Recent Posts**.

## 🚀 How to Run Locally

1. **Clone the repository:**
```bash
   git clone https://github.com/y-ro9/data-hub-api.git
   cd data-hub-api
```
    
2. **Install dependencies:**
```bash
    npm install
```

3. **Set up Environment Variables:**

    Create a `.env` file in the root directory and add:
``` env
    MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/datahub?retryWrites=true&w=majority
    PORT=5000
```

4. **Start the development server:**
```bash
    npm run dev
```

       Server will start at `http://localhost:5000`


## 📡 API Endpoints Reference
```
Method	Endpoint	   Description	                              Payload Required
POST	/posts	            Create a new blog post	                 {"title": "...", "content": "...", "authorId": "..."}
GET	/posts	            Fetch all posts (with author hydrated)	None
GET	/posts/:id	    Fetch a specific post	                None
GET	/posts/top/recent   Fetch Top 3 most recent posts	        None
DELETE	/posts/:id	    Delete a post	                        None
```

## 🌐 Live Deployment

The API is deployed and live at: [https://data-hub-api-10.onrender.com/](https://data-hub-api-10.onrender.com/)

---
