A Finance Dashboard
This is a simple Finance Dashboard project built using react.
The main goal of this project is to understand how to manage data , build UI and implement basic features like filtering, sorting and role-based access.

---

What this project does:

This app helps user

- View their total balance, income and expenses
- Add , edit , and delete transactions
- Understand basic spending insights
- Switch between Admin and Viewer roles
- Toggle between dark and light theme

---

My Approach

I tried to keep the project simple and focused on core concepts:

- Used React state to manage data
- Stored data in localStorage so it doesn't get lost on refresh
- Built separate pages for Dashboard, Transactions, and Insights
- Used basic CSS for styling instead of any library
- Implemented role-based UI using conditional rendering

---

Features :

1. Dashboard

- Shows total balance (income - expense)
- Displays income and expense summary
- Shows a simple observation (saving or overspending)

  2.Transactions

- Add new transactions (Admin only)
- Edit existing transactions
- Delete transactions
- Search by category
- Filter by income/expense
- Sort by date or amount

3. Insights

- Shows highest spending category
- Monthly comparison of expenses
- Basic financial observation

4. Role System

- Admin can perform CRUD operations
- Whereas viewer can only view data

5. Theme

- Default dark theme
- Light mode toggle

6. Data Persistence

- Data is saved in browser using localStorage

---

Tech Used

- React (with Vite)
- JavaScript
- CSS
- React Router DOM

---

How to Run the Project

1. clone the repo : https://github.com/vanshitapamnani/finance-dashboard.git

2. Open the project folder

3. Install dependencies

4. Start the project

---

Future Improvements

- Add charts for better visualization
- Add backend (API) instead of localStorage
- Improve UI design
- Add authentication
