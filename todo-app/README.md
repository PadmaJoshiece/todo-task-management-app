# To-Do Application

This is a simple To-Do application built using HTML, CSS, and JavaScript for the front end, and Node.js with Express for the back end. The application allows users to add, delete, and view tasks, with data stored in a MySQL database.

## Project Structure

```
todo-app
├── public
│   ├── index.html       # HTML structure of the To-Do application
│   ├── styles.css       # CSS styles for the application
│   └── script.js        # JavaScript functionality for the application
├── server
│   ├── app.js           # Entry point for the server-side application
│   └── db.js            # Database connection logic
├── package.json         # npm configuration file
└── README.md            # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies:**
   Make sure you have Node.js and npm installed. Run the following command to install the required packages:
   ```
   npm install
   ```

3. **Database Setup:**
   - Ensure you have MySQL installed and running.
   - Create a database named `todo_app`.
   - Update the database connection credentials in `server/db.js` if necessary.

4. **Run the application:**
   Start the server by running:
   ```
   node server/app.js
   ```
   The application will be available at `http://localhost:3000`.

## Usage

- Open the application in your web browser.
- Use the form to add new tasks.
- Click on tasks to delete them from the list.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is open-source and available under the MIT License.