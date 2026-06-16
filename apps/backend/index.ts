import express from "express";
import { PreInterviewBody } from "./types";
import axios from "axios";
import cors from "cors";
import { scrapeGithub } from "./scrapper/github";
import { prisma } from "./db";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/v1/pre-interview", async (req, res) => {
  const { success, data } = PreInterviewBody.safeParse(req.body);
  if (!success) {
    res.status(411).json({
      message: "Incorrect Body",
    });
    return;
  }

  const githuburl = data.github.endsWith("/")
    ? data.github.slice(0, -1)
    : data.github;
  // const linkedinurl = data.linkedin.endsWith("/")
  //   ? data.linkedin.slice(0, -1)
  //   : data.linkedin;

  const githubusername = githuburl.split("/").pop();
  // const linkedinusername = linkedinurl.split("/").pop();

  if (!githubusername) {
    res.status(411).json({
      message: "Invalid GitHub URL",
    });
    return;
  }

  const githubData = await scrapeGithub(githubusername);

  const interview = await prisma.interview.create({
    data: {
      githubMetadata: JSON.stringify(githubData),
      status: "pre",
    },
  });
  res.json({ id: interview.id });
  console.log(githubData);
  res.json({ github: githubData });
});

app.listen(3001);
