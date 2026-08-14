FROM node:22-alpine
WORKDIR /app
# Deliberately fails — this branch exists to test that a build failure is reported clearly
# and never touches whatever was already live.
RUN echo "simulating a broken build step" && exit 1
CMD ["node", "-e", "console.log('unreachable')"]
