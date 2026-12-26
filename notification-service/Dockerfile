
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B clean package -DskipTests

FROM eclipse-temurin:17-jre

# Install the latest security updates for the base image
RUN apt-get update && \
    apt-get upgrade -y && \
    rm -rf /var/lib/apt/lists/*

# Remove unused tool that has security issues
RUN rm -f /usr/bin/pebble

WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

# Create a non-root user and group
RUN groupadd --system spring && \
    useradd --system --gid spring spring && \
    chown -R spring:spring /app

# Run application as non-root user
USER spring

EXPOSE 8085
ENTRYPOINT ["java", "-jar", "app.jar"]
