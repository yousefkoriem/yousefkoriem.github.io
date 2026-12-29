export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
}

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  disabled?: boolean;
  topics?: string[];
  pushed_at: string;
}

const GITHUB_USERNAME = "yousefkoriem";

/**
 * Profile/config/learning-template repositories excluded from the project list.
 */
const EXCLUDED_REPOS = new Set([
  "yousefkoriem",
  "yousefkoriem.github.io",
  "skills-introduction-to-github",
  "old",
  "new",
  "secondary",
  "Haven",
]);

/**
 * Concise fallback summaries for repositories that do not yet have a GitHub
 * description set. Live GitHub descriptions always take precedence.
 */
const REPO_DESCRIPTION_FALLBACKS: Record<string, string> = {
  "IEEE-AI-Chatbot":
    "Chatbot for answering questions based on knowledge about the IEEE Beni Suef Student Branch.",
  "AI4I-Predictive-Maintenance":
    "End-to-end PyTorch deep learning platform and Streamlit web app for industrial predictive maintenance on the UCI AI4I 2020 dataset.",
  "Machine-Learning-Project":
    "Applied machine learning project with notebooks, trained models, and an interactive Streamlit web app.",
  "Computer-Vision-Research":
    "Computer vision research on PPE monitoring paired with a Streamlit interactive inference application.",
  "Genetic-Algorithm-Projects":
    "Experiments and notebooks implementing genetic algorithms for optimization problems.",
  "Computer-Vision-Lab":
    "Hands-on computer vision laboratory notebooks and experiments.",
  "NN-Project1": "Neural network modeling and training experiments in Jupyter Notebook.",
  "NN-Project2": "Neural network architecture and evaluation experiments in Jupyter Notebook.",
  "NN-Project3": "Deep learning and neural network notebook experiments.",
  ZeroDebris:
    "Space debris simulation, analysis scripts, and web visualization project.",
  "Image-Processing-Project":
    "Python toolkit and notebooks implementing spatial smoothing, edge detection (Sobel, Prewitt, Laplace), and sharpening filters.",
  DEPI_R3_ML_Task:
    "Machine learning classification task completed as part of the Digital Egypt Pioneers Initiative (DEPI).",
  "Data-Structure-Header-Files":
    "Reusable C++ header-file implementations of core data structures.",
  "beyond-space": "Flutter/Dart space-themed mobile application.",
  "linux-beginners": "Shell scripts and starter notes for getting started with Linux.",
};

/**
 * Snapshot used only if the GitHub API is unreachable or rate-limited during a local build.
 */
const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "IEEE-AI-Chatbot",
    description: REPO_DESCRIPTION_FALLBACKS["IEEE-AI-Chatbot"],
    htmlUrl: "https://github.com/yousefkoriem/IEEE-AI-Chatbot",
    homepage: null,
    language: "Python",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-12-27T00:00:00Z",
  },
  {
    id: 2,
    name: "AI4I-Predictive-Maintenance",
    description: REPO_DESCRIPTION_FALLBACKS["AI4I-Predictive-Maintenance"],
    htmlUrl: "https://github.com/yousefkoriem/AI4I-Predictive-Maintenance",
    homepage: "https://yousefkoriem.github.io/AI4I-Predictive-Maintenance/",
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-12-24T00:00:00Z",
  },
  {
    id: 3,
    name: "Machine-Learning-Project",
    description: REPO_DESCRIPTION_FALLBACKS["Machine-Learning-Project"],
    htmlUrl: "https://github.com/yousefkoriem/Machine-Learning-Project",
    homepage: "https://machine-learning-project-cs-t1.streamlit.app/",
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-12-24T00:00:00Z",
  },
  {
    id: 4,
    name: "Computer-Vision-Research",
    description: REPO_DESCRIPTION_FALLBACKS["Computer-Vision-Research"],
    htmlUrl: "https://github.com/yousefkoriem/Computer-Vision-Research",
    homepage: "https://computer-vision-research-g3-wed.streamlit.app/",
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-12-23T00:00:00Z",
  },
  {
    id: 5,
    name: "Genetic-Algorithm-Projects",
    description: REPO_DESCRIPTION_FALLBACKS["Genetic-Algorithm-Projects"],
    htmlUrl: "https://github.com/yousefkoriem/Genetic-Algorithm-Projects",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-12-20T00:00:00Z",
  },
  {
    id: 6,
    name: "Computer-Vision-Lab",
    description: REPO_DESCRIPTION_FALLBACKS["Computer-Vision-Lab"],
    htmlUrl: "https://github.com/yousefkoriem/Computer-Vision-Lab",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-11-25T00:00:00Z",
  },
  {
    id: 7,
    name: "NN-Project2",
    description: REPO_DESCRIPTION_FALLBACKS["NN-Project2"],
    htmlUrl: "https://github.com/yousefkoriem/NN-Project2",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-05-18T00:00:00Z",
  },
  {
    id: 8,
    name: "NN-Project1",
    description: REPO_DESCRIPTION_FALLBACKS["NN-Project1"],
    htmlUrl: "https://github.com/yousefkoriem/NN-Project1",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-05-17T00:00:00Z",
  },
  {
    id: 9,
    name: "NN-Project3",
    description: REPO_DESCRIPTION_FALLBACKS["NN-Project3"],
    htmlUrl: "https://github.com/yousefkoriem/NN-Project3",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-05-16T00:00:00Z",
  },
  {
    id: 10,
    name: "ZeroDebris",
    description: REPO_DESCRIPTION_FALLBACKS["ZeroDebris"],
    htmlUrl: "https://github.com/yousefkoriem/ZeroDebris",
    homepage: null,
    language: "JavaScript",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-05-10T00:00:00Z",
  },
  {
    id: 11,
    name: "Image-Processing-Project",
    description: REPO_DESCRIPTION_FALLBACKS["Image-Processing-Project"],
    htmlUrl: "https://github.com/yousefkoriem/Image-Processing-Project",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2026-01-14T00:00:00Z",
  },
  {
    id: 12,
    name: "DEPI_R3_ML_Task",
    description: REPO_DESCRIPTION_FALLBACKS["DEPI_R3_ML_Task"],
    htmlUrl: "https://github.com/yousefkoriem/DEPI_R3_ML_Task",
    homepage: null,
    language: "Jupyter Notebook",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2025-09-08T00:00:00Z",
  },
  {
    id: 13,
    name: "CS251-Final-Project",
    description:
      "A project for Computer Graphics Syllabus, About a Table tennis with ball bouncing from square to another within field",
    htmlUrl: "https://github.com/yousefkoriem/CS251-Final-Project",
    homepage: null,
    language: "C++",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2025-05-17T00:00:00Z",
  },
  {
    id: 14,
    name: "Data-Structure-Header-Files",
    description: REPO_DESCRIPTION_FALLBACKS["Data-Structure-Header-Files"],
    htmlUrl: "https://github.com/yousefkoriem/Data-Structure-Header-Files",
    homepage: null,
    language: "C++",
    stars: 0,
    forks: 1,
    topics: [],
    pushedAt: "2025-03-12T00:00:00Z",
  },
  {
    id: 15,
    name: "beyond-space",
    description: REPO_DESCRIPTION_FALLBACKS["beyond-space"],
    htmlUrl: "https://github.com/yousefkoriem/beyond-space",
    homepage: null,
    language: "Dart",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2024-10-05T00:00:00Z",
  },
  {
    id: 16,
    name: "tasabuq-final",
    description: "Final Project for Tasabuq Web Development Course",
    htmlUrl: "https://github.com/yousefkoriem/tasabuq-final",
    homepage: "https://yousefkoriem.github.io/tasabuq-final/",
    language: "HTML",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2024-09-15T00:00:00Z",
  },
  {
    id: 17,
    name: "linux-beginners",
    description: REPO_DESCRIPTION_FALLBACKS["linux-beginners"],
    htmlUrl: "https://github.com/yousefkoriem/linux-beginners",
    homepage: null,
    language: "Shell",
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt: "2024-07-04T00:00:00Z",
  },
];

function normalizeHomepage(url: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function fetchGitHubRepositories(): Promise<GitHubRepo[]> {
  const endpoint = `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&per_page=100`;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "yousefkoriem-portfolio-builder",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(endpoint, { headers });
    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const rawRepos = (await response.json()) as GitHubApiRepo[];
    const repos = rawRepos
      .filter(
        (repo) =>
          !repo.fork &&
          !repo.archived &&
          !repo.disabled &&
          !EXCLUDED_REPOS.has(repo.name)
      )
      .sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      )
      .map((repo): GitHubRepo => {
        const cleanDescription =
          repo.description?.trim() ||
          REPO_DESCRIPTION_FALLBACKS[repo.name] ||
          `Public ${repo.language ?? "code"} repository on GitHub.`;

        return {
          id: repo.id,
          name: repo.name,
          description: cleanDescription,
          htmlUrl: repo.html_url,
          homepage: normalizeHomepage(repo.homepage),
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          topics: repo.topics ?? [],
          pushedAt: repo.pushed_at,
        };
      });

    return repos.length > 0 ? repos : FALLBACK_REPOS;
  } catch (error) {
    console.warn(
      "[github] Falling back to static repository list:",
      error instanceof Error ? error.message : error
    );
    return FALLBACK_REPOS;
  }
}
