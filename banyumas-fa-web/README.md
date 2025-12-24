# Banyumas Football Association Web Application

This project is a web application that provides information about the Banyumas Football Association. It consists of a client-side application built with React and a server-side application using Node.js and Express.

## Project Structure

```
banyumas-fa-web
├── client
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── TeamCard.tsx
│   │   ├── pages
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Teams.tsx
│   │   │   └── Contact.tsx
│   │   ├── styles
│   │   │   └── globals.css
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── server
│   ├── src
│   │   ├── index.ts
│   │   ├── routes
│   │   │   ├── teams.ts
│   │   │   └── info.ts
│   │   ├── controllers
│   │   │   └── teamsController.ts
│   │   ├── models
│   │   │   └── team.ts
│   │   └── utils
│   │       └── db.ts
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the client directory and install dependencies:
   ```
   cd banyumas-fa-web/client
   npm install
   ```

3. Navigate to the server directory and install dependencies:
   ```
   cd ../server
   npm install
   ```

### Running the Application

1. Start the server:
   ```
   cd banyumas-fa-web/server
   npm start
   ```

2. In a new terminal, start the client application:
   ```
   cd banyumas-fa-web/client
   npm run dev
   ```

3. Open your browser and go to `http://localhost:3000` to view the application.

## Features

- Home page with an overview of the Banyumas Football Association.
- About page with detailed information about the association.
- Teams page listing all teams associated with the association.
- Contact page with a form for inquiries.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.