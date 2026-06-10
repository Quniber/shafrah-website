FROM nginx:alpine

# Serve the prebuilt prerendered dist/ produced locally by `npm run prerender`.
# Nginx config: try exact file first, then directory index (so /about serves
# /about/index.html for prerendered routes), then fall back to /index.html
# for client-side routes.
COPY dist /usr/share/nginx/html

RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / {\n    try_files $uri $uri/index.html $uri/ /index.html;\n  }\n}\n' \
  > /etc/nginx/conf.d/default.conf

EXPOSE 80
