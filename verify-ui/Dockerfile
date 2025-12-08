FROM node:18-alpine AS builder

WORKDIR /app

# install dependencies
COPY package.json package-lock.json ./
RUN npm ci --silent

# copy source and build
COPY . .
RUN npm run build

FROM nginx:stable-alpine

ARG nginx_dir=/usr/share/nginx
ENV nginx_dir=${nginx_dir}

# copy built files and nginx config
COPY --from=builder /app/build ${nginx_dir}/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY configure_start.sh /docker-entrypoint.d/configure_start.sh
# Ensure script has LF endings and is executable (strip CRLF if present)
RUN if command -v dos2unix >/dev/null 2>&1; then \
			dos2unix /docker-entrypoint.d/configure_start.sh || true; \
		else \
			sed -i 's/\r$//' /docker-entrypoint.d/configure_start.sh || true; \
		fi && chmod +x /docker-entrypoint.d/configure_start.sh

EXPOSE 8000

CMD ["nginx", "-g", "daemon off;"]
