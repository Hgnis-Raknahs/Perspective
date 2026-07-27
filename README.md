# Perspective

Perspective is a modern web application built with React, Redux Toolkit, and Appwrite. It provides a platform for creating, editing, and managing posts, complete with user authentication and account settings.

## Features

-   **User Authentication**: Secure user registration, login, and logout functionalities powered by Appwrite.
-   **Post Management**: Create, read, update, and delete (CRUD) posts with a rich text editor.
-   **Rich Text Editor (RTE)**: Integrated TinyMCE for creating engaging and formatted content.
-   **State Management**: Efficient state management using Redux Toolkit.
-   **Responsive Design**: Built with Tailwind CSS for a modern and responsive user interface.
-   **Client-Side Routing**: Seamless navigation using React Router (inferred from page structure).

## Technologies Used

-   **Frontend**: React.js
-   **State Management**: Redux Toolkit
-   **Backend as a Service (BaaS)**: Appwrite
-   **Styling**: Tailwind CSS
-   **Bundler**: Vite
-   **Rich Text Editor**: TinyMCE React
-   **HTML Parsing**: html-react-parser
-   **Icons**: Lucide React

## Project Structure

```
. 
├── public/             # Static assets
├── src/                # Source code
│   ├── appwrite/       # Appwrite service configurations (Auth, Database)
│   ├── assets/         # Project assets
│   ├── components/     # Reusable UI components
│   │   ├── AuthLayout.jsx
│   │   ├── Box.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Login.jsx
│   │   ├── Logo.jsx
│   │   ├── PostCard.jsx
│   │   ├── RTE.jsx (Rich Text Editor)
│   │   ├── Select.jsx
│   │   ├── Signup.jsx
│   │   ├── AccountSettings/ # User account settings components
│   │   ├── Footer/ # Application footer
│   │   └── Header/ # Application header with navigation
│   ├── conf/           # Configuration files
│   ├── pages/          # Page components for different routes
│   │   ├── Home.jsx
│   │   ├── AddPost.jsx
│   │   ├── EditPost.jsx
│   │   ├── AllPosts.jsx
│   │   ├── Post.jsx
│   │   ├── AccountSettings.jsx
│   │   └── ...
│   ├── store/          # Redux store setup and slices (Auth, Theme)
│   ├── App.jsx         # Main application component
│   ├── index.css       # Global styles
│   └── main.jsx        # Entry point of the React application
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── README.md           # Project documentation (this file)
```

## Getting Started

### Prerequisites

-   Node.js (LTS version recommended)
-   npm or yarn
-   An Appwrite instance with a configured project.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/perspective.git
    cd perspective
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or yarn install
    ```

3.  **Configure Appwrite**: Create a `.env` file in the root directory and add your Appwrite credentials:

    ```
    VITE_APPWRITE_URL=YOUR_APPWRITE_ENDPOINT
    VITE_APPWRITE_PROJECT_ID=YOUR_APPWRITE_PROJECT_ID
    VITE_APPWRITE_DATABASE_ID=YOUR_APPWRITE_DATABASE_ID
    VITE_APPWRITE_COLLECTION_ID=YOUR_APPWRITE_COLLECTION_ID
    VITE_APPWRITE_BUCKET_ID=YOUR_APPWRITE_BUCKET_ID
    ```

    *Make sure to replace the placeholder values with your actual Appwrite project details.*

### Running the Development Server

```bash
npm run dev
# or yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the application.

### Building for Production

```bash
npm run build
# or yarn build
```

This will build the application for production to the `dist` folder.

## Contributing

Contributions are welcome! Please fork the repository and submit pull requests.

## License

This project is licensed under the MIT License.
