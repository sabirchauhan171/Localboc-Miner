# LocalBox Miner

A React-based offline data management app for managing records using localStorage.  
No backend. No APIs. Just React state + browser storage.

---

# Project Structure

```
src/
├── App.jsx               → Root component, holds all state
├── App.css               → All styling
├── main.jsx              → Entry point
└── components/
    ├── RecordForm.jsx    → Add/Edit form with validation
    ├── RecordList.jsx    → Renders the table of records
    └── RecordRow.jsx     → Single row with Edit/Delete buttons
```

---

# Module Explanations

# App.jsx
- Holds the main `records` state array
- Reads from localStorage on startup using `useEffect`
- Writes to localStorage every time `records` changes
- Passes data and functions down to child components via props

# RecordForm.jsx
- Controlled form with `name`, `category`, and `note` fields
- Uses `useEffect` to fill the form when editing a record
- Validates that Name and Category are not empty
- Calls `onAdd` or `onUpdate` based on mode

# RecordList.jsx
- Receives `records` array as a prop
- Shows "No Records Found" if array is empty (conditional rendering)
- Loops through records and renders a `RecordRow` for each

# RecordRow.jsx
- Displays one record row in the table
- Has Edit and Delete buttons that pass `record.id` as argument

---

# Steps to Run

1. Make sure Node.js is installed
2. Open your terminal in the project folder
3. Run:

```bash
npm install
npm run dev
```

4. Open `http://localhost:5173` in your browser

---

# Screenshots

Add screenshots here after running:
- Add Record Form
- Record List with data
- Edit Mode active
- Clear All confirmation
- localStorage in DevTools (Application → Local Storage)

---

# Requirements Met

- [x] React State + Props
- [x] localStorage integration
- [x] CRUD operations (Add, Edit, Delete, Clear All)
- [x] Conditional rendering
- [x] Event argument passing
- [x] No backend or external API
