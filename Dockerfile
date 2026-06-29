FROM nginx:alpine
LABEL maintainer="your-email@example.com"
LABEL description="Demo static website"
# Remove default nginx content
RUN rm -rf /usr/share/nginx/html/*
# Copy website files
COPY website/ /usr/share/nginx/html/
# Expose port 80
EXPOSE 80
# Start nginx
CMD ["nginx", "-g", "daemon off;"]
