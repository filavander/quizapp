		FROM node:latest AS builder

		WORKDIR /quizapp

		# Copy lockfiles first for better caching
		COPY package.json package-lock.json ./

		# Correct command for npm "frozen" installs
		RUN npm ci

		COPY . .

		RUN chmod +x ./node_modules/.bin/vite

		RUN npm run build

		# === nginx stage ===
		FROM nginx:alpine AS runner

		WORKDIR /usr/share/nginx/html/

		# Clean the default nginx content first (optional but recommended)
		RUN rm -rf ./*

		COPY --from=builder /quizapp/dist .

		EXPOSE 80

		CMD ["nginx", "-g", "daemon off;"]
