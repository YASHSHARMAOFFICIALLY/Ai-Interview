import axios from "axios";

export async function scrapeGithub(username: string) {
  const userRepo = await axios.get(
    `https://api.github.com/users/${username}/repos`,
  );
  return userRepo.data.map((x: any) => ({
    description: x.description,
    name: x.name,
    fullName: x.full_name,
    starCount: x.stargazers_count,
  }));
}
