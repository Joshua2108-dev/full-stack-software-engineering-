// 1. Interface
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

// 2. constant
const joshua: CohortMember = {
  name: "Joshua Justin",
  location: "Nairobi, Kenya",
  goals: [
    "Master full-stack MERN software engineering",
    "Build scalable web applications and cloud solutions",
    "Collaborate effectively with fellow developers in the cohort",
  ],
  githubUrl: "https://github.com/joshua2108-dev",
};

// 3. The introduce function and console.log 
function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
}

console.log(introduce(joshua));