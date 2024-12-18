FROM harbor.convcloud.cn:18081/library/nginx:1.27.3

MAINTAINER LANGK

COPY nginx_bash.conf /etc/nginx/conf/nginx.conf

COPY nginx.conf /etc/nginx/conf/conf.d/default.conf

COPY dist/ /usr/share/nginx/html/

EXPOSE 80
