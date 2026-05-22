FROM openjdk:17-jdk-slim

WORKDIR /app

# 复制Maven配置和源代码
COPY pom.xml .
COPY src ./src

# 安装Maven
RUN apt-get update && \
    apt-get install -y maven && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# 构建应用
RUN mvn clean package -DskipTests

# 暴露端口
EXPOSE 8080

# 启动应用
CMD ["java", "-jar", "target/computer-recycle-1.0.0.jar"]
