import { createClient } from "redis";
import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import cluster from "cluster";
import os from "os";

const numCPUs = 3;

if (cluster.isPrimary) {
  console.log(`Master ${process.pid} is running`);

  // Fork workers.
  for (let i = 0; i < numCPUs; i++) {
    const worker = cluster.fork();
    console.log(`Worker ${worker.process.pid} started`);
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    console.log("Starting a new worker");
    const newWorker = cluster.fork();
    console.log(`Worker ${newWorker.process.pid} started`);
  });
} else {
  const client = createClient({
    url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`
  });
  const pubClient = createClient({
    url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`
  });

  async function processSubmission(submission: any) {
    const { code, language, roomId, submissionId, input } =
      JSON.parse(submission);
    console.log(
      `Processing submission for room id: ${roomId}, submission id: ${submissionId}`
    );

    // Create unique directory for code execution
    const absoluteCodeDir = path.resolve(`./tmp/user-${Date.now()}`);
    await fs.mkdir(absoluteCodeDir, { recursive: true });

    let codeFilePath = "";
    let dockerCommand = "";
    const inputFilePath = path.join(absoluteCodeDir, "input.txt");

    try {
      // Write input file
      await fs.writeFile(inputFilePath, input, "utf8");

      // Generate code file and Docker command based on language
      switch (language) {
        case "javascript":
          codeFilePath = path.join(absoluteCodeDir, "userCode.js");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp node:18 sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && node userCode.js input.txt"`;
          break;

        case "python":
          codeFilePath = path.join(absoluteCodeDir, "userCode.py");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp python:3.9 sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && python userCode.py input.txt"`;
          break;

        case "cpp":
          codeFilePath = path.join(absoluteCodeDir, "userCode.cpp");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp gcc:11 sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && g++ userCode.cpp -o a.out && ./a.out < input.txt"`;
          break;

        case "rust":
          codeFilePath = path.join(absoluteCodeDir, "userCode.rs");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp rust:latest sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && rustc userCode.rs -o a.out && ./a.out < input.txt"`;
          break;

        case "java":
          codeFilePath = path.join(absoluteCodeDir, "UserCode.java");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp eclipse-temurin:17 sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && javac UserCode.java && java UserCode < input.txt"`;
          break;

        case "go":
          codeFilePath = path.join(absoluteCodeDir, "userCode.go");
          await fs.writeFile(codeFilePath, code);
          dockerCommand = `docker run --rm --memory="256m" --cpus="1.0" --pids-limit 100 -v worker_tmp_data:/app/tmp golang:1.18 sh -c "cd /app/tmp/${path.basename(absoluteCodeDir)} && go run userCode.go < input.txt"`;
          break;

        default:
          throw new Error("Unsupported language");
      }
    } catch (error) {
      console.error("Failed to prepare code file or Docker command:", error);
      return;
    }

    // Execute Docker command
    exec(dockerCommand, async (error, stdout, stderr) => {
      let result = stdout || stderr;
      if (error) {
        result = `Error: ${error.message}`;
      }
      console.log(`Result for room ${roomId}: ${result}`);

      try {
        await pubClient.publish(roomId, result);
      } catch (err) {
        console.error("Failed to publish result to Redis:", err);
      }

      // Clean up by removing the created directory
      try {
        await fs.rm(absoluteCodeDir, { recursive: true, force: true });
      } catch (cleanupError) {
        console.error("Failed to clean up directory:", cleanupError);
      }
    });
  }

  async function main() {
    try {
      await client.connect();
      await pubClient.connect();
      console.log("Redis Client Connected");

      while (true) {
        const submission = await client.brPop("problems", 0);
        console.log("Processing submission...");
        if (submission) {
          await processSubmission(submission.element);
        }
      }
    } catch (error) {
      console.error("Failed to connect to Redis:", error);
    }
  }

  main();
}