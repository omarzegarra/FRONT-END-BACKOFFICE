#!/bin/sh
# entrypoint.sh
 
# Arranca tu app Node en background
node server.js &
 
# Arranca nginx en primer plano
nginx -g 'daemon off;'