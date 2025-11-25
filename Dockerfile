# Docker image that serves the built Vue component library via Nginx.
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run docs:build

FROM nginx:alpine

# Copy the VitePress production assets produced in docs/.vitepress/dist.
COPY --from=build /app/docs/.vitepress/dist/ /usr/share/nginx/html

# Expose port 80 so container can serve HTTP traffic.
EXPOSE 80

# Start Nginx in the foreground to keep the container alive.
CMD ["nginx", "-g", "daemon off;"]

