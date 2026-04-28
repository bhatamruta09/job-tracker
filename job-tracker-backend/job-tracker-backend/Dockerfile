# Stage 1: Build the JAR using Maven
FROM maven:3.8.8-eclipse-temurin-17 AS builder
WORKDIR /app

# Copy pom.xml and download dependencies first (for caching)
COPY pom.xml .
COPY src ./src

# Package the application (skip tests for faster build if needed)
RUN mvn clean package -DskipTests

# Stage 2: Run the JAR with a lightweight JDK image
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app

# Copy the built JAR from the builder stage
COPY --from=builder /app/target/*.jar app.jar

# Expose the backend port (same as in docker-compose)
EXPOSE 8082

# Run the Spring Boot app
ENTRYPOINT ["java", "-jar", "app.jar"]