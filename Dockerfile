FROM nginx:alpine
COPY index.html sort.js /usr/share/nginx/html/
EXPOSE 80
