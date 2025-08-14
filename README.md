# Engage Solutions Web Page - El Colibrí Artesano

This is the repository for the project "El Colibrí Artesano," an e-commerce platform developed as part of the CI-0137 Web Applications course. The objective of the system is to connect clients with independent artisans, facilitating the purchase and sale of handmade products.

## Technologies Used

- **Languages:** JavaScript (Next.js, React), C# (.NET), Python (FastAPI)
- **Frontend:** Next.js, React, Tailwind CSS, Flowbite, FontAwesome
- **Backend:** FastAPI (Python), JWT-based Auth, validations, and REST endpoints
- **Database:** MongoDB (document-oriented model)
- **Deployment:** Vercel (frontend), local server using Poetry (backend)


## Installation and Development Environment

### Local Development with HTTPS (SSL)

To run the project locally with a secure connection (HTTPS), you need to generate a local certificate.

### Prerequisites

- [mkcert](https://github.com/FiloSottile/mkcert)
- [Chocolatey](https://chocolatey.org/) (for Windows users)

### General Requirements

- Node.js v20.x or higher
- Python 3.10+
- MongoDB (local or cloud)
- Poetry (to manage backend dependencies)

### Frontend Setup

```bash
cd ./client/
npm install
npm run dev
```

### Backend Setup

```bash
cd ./server/
poetry install
poetry run uvicorn main:app --reload
```

### Setup (First time only)

1.  **Install mkcert**.
    -   On Windows (with Chocolatey): `choco install mkcert`
    -   On macOS (with Homebrew): `brew install mkcert`
    -   On Linux: Follow the [official instructions](https://github.com/FiloSottile/mkcert#installation).

2.  **Install the local Certificate Authority (CA):**
    ```bash
    mkcert -install
    ```

3.  **Generate the certificate files:**
    From the root of the project, run:
    ```bash
    mkcert localhost 127.0.0.1 ::1
    ```
    This will create `localhost+2.pem` (certificate) and `localhost+2-key.pem` (private key) files in the project root.


### Running the Application with HTTPS

Once the certificates are generated, you can run the development servers.

1.  **Start the Frontend (Next.js Client):**
    Navigate to the `client` directory and run:
    ```bash
    npm run dev:https
    ```
    The client will be available at `https://localhost:3000`.

2.  **Start the Backend (FastAPI Server):**
    Navigate to the `server` directory and run:
    ```bash
    uvicorn main:app --reload --ssl-keyfile ../localhost+2-key.pem --ssl-certfile ../localhost+2.pem
    ```
    The server will be available at `https://localhost:8000`.

---

## Security Implemented

- Password hashing using the bcrypt algorithm
- Authentication via secure JWT tokens with expiration
- Input validation in both frontend (React) and backend (FastAPI)
- HTTPS enforced through Vercel's free SSL certificate

## Visual Design

The design was created in [Figma](https://www.figma.com/design/NtlCVlG8kPk2R3Kl3YMP4G/PrototipoProyectoAplicacionesWeb?node-id=82-508\&t=D0ctTy8IwmAn6KiH-1), using a minimalist palette that emphasizes product visuals.

Frameworks and Libraries:

- [Tailwind CSS](https://tailwindcss.com/): utility-first CSS
- [Flowbite](https://flowbite.com/): prebuilt UI components
- [FontAwesome](https://fontawesome.com/): icon library

## Deployment

The frontend is deployed on Vercel:

- [https://colibri-artesano.vercel.app](https://colibri-artesano.vercel.app)
- Based on the `main` branch

The backend runs locally but can be deployed using platforms like **Render**, **Railway**, or **Azure App Services** for production use.

## MongoDB Database

Main collections:

- `users`: user data including token, role, and address
- `products`: inventory, description, price, images, stock
- `orders`: purchase history, status, date
- `reviews`: product reviews (optional)

## Authentication

JWT-based authentication:

- Login generates a signed token
- Token stored in localStorage/cookies and used for private route access
- Short expiration (30 min) with manual refresh

---

## Technical Research and Security

See the attached PDF file: `Investigacion_PuestaProduccion_Seguridad_ColibriArtesano.pdf`

Includes:

- Additional web security schemes
- Installation guide
- Architecture recommendations
- Initial database scripts
- Key configuration files
