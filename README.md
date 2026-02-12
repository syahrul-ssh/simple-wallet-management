## Tech Stack

- **Node.js**
- **NestJS**
- **TypeScript**
- **PostgreSql**

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Setting up .env file

```
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USER=root
DB_PASSWORD=password123
DB_NAME=wallet_db

JWT_SECRET=be_sure_this_very_secure
JWT_EXPIRES_IN='1d'
```

### 3. Set up the database

```bash
npm run migration:run
```

### 7. Start the application

```bash
npm run start:dev
```

### 8. API Collection

![API Collection](Simple_Wallet_Management.postman_collection.json)