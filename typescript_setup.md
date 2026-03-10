# Priority

## 1. initialize project

`npm init -y`

## 2. install dependencies

### typescript tsx

```shell
npm install -D typescript tsx @types/node
```

this will add `node_modules` and `package-lock.json`

### linting

```shell
npm install -D eslint @eslint/js typescript-eslint
```

## 3. Project Structure

```shell
project/
 ├── src/
 │    └── index.ts
 ├── package.json
 ├── tsconfig.json
 └── eslint.config.js
```

## 4. Configure package.json

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "lint": "eslint ."
  }
}
```

## 5. Minimal TS Config

create `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "types": ["node"],
    "outDir": "dist"
  },
  "include": ["src"]
}
```

## 6. Setup ESLint (modern flag config)

```ts
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [js.configs.recommended, ...tseslint.configs.recommended];
```

## 7. Run

```
npm install
```

```
npm run dev
```

# Optional

## dot env

```
npm install dotenv
```

then create `.env`

```
DB_HOST=localhost
API_KEY=yoursecretkey
# etc..
```

## Logger

```
npm install winston
```

```
npm install -D @types/winston
```

## express
```
npm install express
```

