# Full-Stack E-Commerce Platform (Amazon Clone)

A production-ready, full-stack e-commerce web application featuring robust authentication channels, role-based access control, a relational database core, and a dynamic shopping cart lifecycle.

## 🚀 Key Engineering Features

*   **Dual-Channel Authentication**: Secured using Spring Security with integrated stateless JSON Web Tokens (JWT) for native client registration, paired alongside social authentication using OAuth 2.0 via Google Sign-In.
*   **Relational Database Integrity**: Engineered a strict MySQL schema mapping Users to unique Carts and Cart Items, utilizing precise cascading deletion logic (`ON DELETE CASCADE`) to prevent data corruption or orphaned records during account purges.
*   **Role-Based Access Control (RBAC)**: Enforced backend endpoint authorization using Spring Method Security. Admin roles are isolated to allow product provisioning, inventory alterations, and metrics analysis, while client roles handle consumer workflows.
*   **Dynamic State Synchronization**: Designed a lightweight, asynchronous JavaScript frontend leveraging the Fetch API to synchronously communicate with Spring Boot RESTful controllers for live inventory queries, search filtering, and state recalculations without breaking user experience.

---

### 🛡️ Core Security Architecture

*   **Cryptographic Password Hashing**: Leveraged `BCryptPasswordEncoder` inside the Spring Security filter chain to securely salt and hash credentials prior to database commitment.
*   **Stateless Access Tokens**: Implemented secure token-based authorization via JWT, embedding custom claims and verifying signature integrity on every inbound REST request.

---

## 🛠️ Tech Stack & Architecture

*   **Frontend**: HTML5, CSS3 (Custom Flexbox layout), Vanilla JavaScript ES6
*   **Backend**: Java, Spring Boot, Spring Security, Spring Data JPA, JWT, OAuth 2.0
*   **Database**: MySQL, Hibernate ORM
*   **Testing & API Design**: Postman (REST API validation)

---

## 📂 Repository Structure

```text
📂 amazon-clone-project/
│
├── 📂 frontend/                  # Static user interface layer
│   ├── 📄 index.html             # Client landing and storefront dashboard
│   ├── 📄 *.html                 # Multiple application pages (cart, login, admin, etc.)
│   ├── 📄 *.css                  # Component and layout stylesheets
│   └── 📄 script.js              # Native DOM manipulation and API event listeners
│
└── 📂 backend/                   # Enterprise business logic layer
    ├── 📂 hotelbooking/          # Main Spring Boot application source directory
    │   ├── 📂 src/               # Code layers (Controllers, Services, Models, Repos)
    │   └── 📄 pom.xml            # Maven dependency management manifest
    └── 📄 schema.sql             # Exported database layout file from MySQL Workbench
```

---

## ⚙️ Local Setup & Installation

### Prerequisites
* Java Development Kit (JDK 17 or higher)
* Maven 3.x
* MySQL Server (Running on port 3306)

### 1. Database Initialization
Connect to your local MySQL instance using Workbench or CLI, create a database named `mydb`, and initialize the schema using the provided backup file:
```sql
CREATE DATABASE mydb;
USE mydb;
SOURCE backend/schema.sql;
```

### 2. Configure Environment Variables
To keep system production credentials safe and secure, this application extracts connection parameters directly from host environment variables. Configure the following keys on your operating system or local IDE runner profile:

*   `DB_PASSWORD` : Your local MySQL database root password.
*   `GOOGLE_CLIENT_ID` : Your Google Cloud Console authorized web client credential.
*   `GOOGLE_CLIENT_SECRET` : Your private Google OAuth2 client app token string.

### 3. Launching the Backend Server
Navigate to the root package containing your build configuration execution script and launch the application:
```bash
cd backend/hotelbooking
mvn spring-boot:run
```
The RESTful application server will bootstrap cleanly on default port `8080`.

### 4. Running the Frontend Layout
Open the `frontend/index.html` file using your web browser or initiate a local pipeline server using the VS Code **Live Server** extension to begin exploring client modules.
