# Movieinfotarun App – README

A React application that fetches movie and show data from the TVMaze API. The app is built with Context API to manage global state, provides filters, caching, error handling, and a detailed view for each item.

---

##  **Setup & Run Instructions**

### **1. Clone the Project**

```
git clone <url>
cd movie-app
```

### **2. Install Dependencies**

```
npm install
```

### **3. Start Development Server**

```
npm run dev
```

The app should now be running at:

```
http://localhost:5173
```

### **4. Build for Production**

```
npm run build
```

---

## 📡 **API Endpoints Used**

```
https://api.tvmaze.com/shows
```

Used to:

* List items
* Populate filter options
* Cache results locally

### **2. Fetch Single Show by ID**

```
https://api.tvmaze.com/shows/:id
```

Used to:

* Show detailed view
* Fetch additional fields like summary, genres, runtime, rating

---

## **Filters**

The app includes built-in filter:

### **Search Filter**

* Filters movies by name.
* Case-insensitive.

## **Notes**

* TVMaze API is public & does **not** require an API key.
* Some shows lack proper images, so fallback placeholders are used.
* CORS errors may appear if TVMaze temporarily restricts responses.


