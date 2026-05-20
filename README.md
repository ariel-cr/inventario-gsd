# Inventario Simple

Monorepo para una app de inventario con:

- `apps/web`: frontend en Next.js
- `apps/api`: backend en NestJS
- MongoDB para persistencia real

## Requisitos

- Node.js 22+
- npm 10+
- Docker o una instancia local de MongoDB

## Variables de entorno

Usa `.env.example` como base:

```bash
cp .env.example .env
```

## Levantar MongoDB local

```bash
docker compose up -d
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar backend

```bash
npm run dev:api
```

## Ejecutar frontend

```bash
npm run dev:web
```

## Flujo full-stack esperado

1. Levanta MongoDB
2. Ejecuta `npm run dev:api`
3. Ejecuta `npm run dev:web`
4. Abre `http://localhost:3000/productos`
5. Usa `Nuevo producto` para crear un producto y vuelve al catalogo

Si la base esta vacia, el backend cargara productos demo automaticamente.

# inventario-gsd
