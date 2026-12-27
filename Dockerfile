# syntax=docker/dockerfile:1
# Build dist/ in the CI workspace before running the image build.
FROM nginx:alpine
COPY deploy/web.conf /etc/nginx/conf.d/default.conf
COPY dist/ /site/
EXPOSE 8080
