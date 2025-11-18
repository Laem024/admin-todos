# Development

Pasos para levantar la app en desarrollo.

1. Renombrar el archivo ".env.template" a ".env".
2. Reemplazar las variables de entorno.

3. Levantar la base de datos:

```bash
docker compose up -d
```

4. Ejecutar el SEED para [llenar la base de datos local](localhost:3000/api/seed)

# Prisma Commands

```bash
npx prisma init --output ../app/generated/prisma
```

copiar "import 'dotenv/config';" dentro de "prisma.config.ts"

```
npx prisma migrate dev --name init
```

# Prod

# Stage
