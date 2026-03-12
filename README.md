# How to implement Monorepo

### Step 1:

Create the following structure:

```
├── 📁 apps
│   ├── 📁 admin        (Next.js app)
│   └── 📁 frontend     (Next.js app)
├── 📁 packages         (Shared packages i.e. ui, utils etc)
├── ⚙️ .gitignore
├── ⚙️ package.json
└── ⚙️ tsconfig.json
```

in `package.json` add:

```json
{
  "name": "monorepo",
  "private": true,
  "scripts": {
    "dev:all": "npm run dev --workspace frontend & npm run dev --workspace admin"
  },
  "workspaces": ["apps/*", "packages/*"]
}
```

### Step 2:

Install dependencies:
Goto `app/admin` and `app/frontend` and run:

```bash
npx create-next-app@latest ./
```

This will create a Next.js app in the respective directory.

### Step 3:

Add the following to the `tsconfig.json` file in the root directory:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./apps/*"]
    }
  }
}
```

### Step 4 (optional):

If you want to create common UI packages which can be used in both repos then create a `ui` package in the `packages` directory.

```bash
cd packages/ui
```

In the `packages/ui` directory, create a `button.tsx` file and export the button component.

Initially `Button.tsx` will show error like `Cannot use JSX unless the '--jsx' flag is provided.` In order to fix it, you need to update `tsconfig.json` file in the root directory.

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@monorepo/ui/*": ["packages/ui/*"], // add the path so resolve jsx error
      "@monorepo/utils/*": ["packages/utils/*"] // add the path so resolve jsx error
    },
    "jsx": "react-jsx",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  }
}
```

Create a `index.ts` file in the `packages/ui` directory and export the button component from there. and create `package.json` file in the `packages/ui` directory.

```json
// apps/packages/ui/package.json
{
  "name": "@monorepo/ui", // this name will be used to import in repos
  "version": "1.0.0",
  "main": "index.ts",
  "types": "index.ts",
  "dependencies": {
    "react": "^19.2.3"
  },
  "devDependencies": {
    "@types/react": "^19",
    "typescript": "^5"
  }
}
```

Now run `npm install` in the `root` directory.

Now you can use the button component in both apps. for example:

```tsx
// In apps/admin/app/page.tsx
import { Button } from "@monorepo/ui";

export default function Home() {
  return (
    <div>
      <Button>Click me</Button>
    </div>
  );
}
```

NOTE: Please refer to the code for better understanding.
You can also do the same thing for other packages like `utils`, `types`, etc.

### Step 5:

Now in order to run repos on different ports we will make few changes in the repos as well. In `apps/frontend/package.json` make below changes to run the `frontend` repo on PORT 3000.

```json
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p 3000",
    "lint": "eslint"
  }
// -p 3000 indicates that frontend repo will run on PORT:3000
```

and same will go for other repos with respective PORTs.
In `apps/admin/package.json` make below changes to run `admin` on PORT 3001.

```json
  "scripts": {
    "dev": "next dev -p 3001",
    "build": "next build",
    "start": "next start -p 3001",
    "lint": "eslint"
  }
```

### Step 6:

Run the following command in the `root` directiry to run both apps:

```bash
npm run dev:all
```
