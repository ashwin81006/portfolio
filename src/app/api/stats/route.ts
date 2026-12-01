import { NextResponse } from "next/server";
import { LeetCode } from "leetcode-query";

export const revalidate = 3600; // 1 hour

export async function GET() {
  try {
    let leetcodeSolved = 142; // Fallback
    let githubRepos = 16; // Fallback

    try {
      const leetcode = new LeetCode();
      const user = await leetcode.user("ASHWIN878");
      
      if (user?.matchedUser?.submitStats?.acSubmissionNum) {
        const allStats = user.matchedUser.submitStats.acSubmissionNum.find(stat => stat.difficulty === "All");
        if (allStats?.count) {
          leetcodeSolved = allStats.count;
        }
      }
    } catch (e) {
      console.error("Failed to fetch LeetCode stats via leetcode-query:", e);
    }

    try {
      const ghRes = await fetch("https://api.github.com/users/ashwin81006", { next: { revalidate: 3600 } });
      if (ghRes.ok) {
        const ghData = await ghRes.json();
        if (ghData.public_repos !== undefined) {
          githubRepos = ghData.public_repos;
        }
      }
    } catch (e) {
      console.error("Failed to fetch GitHub stats:", e);
    }

    return NextResponse.json({
      leetcodeSolved,
      githubRepos
    });
    
  } catch (error) {
    return NextResponse.json(
      { leetcodeSolved: 142, githubRepos: 16 }, // Fallbacks
      { status: 500 }
    );
  }
}
