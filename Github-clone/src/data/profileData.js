// This file holds all the profile details and repository lists in simple JavaScript arrays/objects.
// Keeping data separate makes the components clean and easy to understand.

export const initialProfile = {
  name: "Jiya Arora",
  username: "jiya-arora1610",
  pronouns: "she/her",
  followers: 1,
  following: 2,
  email: "dancer.jk16@gmail.com",
  // You can replace "/avatar.svg" with your own photo placed inside the "public" folder
  avatar: "/avatar.svg",
};

// The 6 pinned repositories shown on the Overview tab
export const popularRepositories = [
  {
    id: 1,
    name: "HTML-project",
    visibility: "Public",
    description: "",
    language: "HTML",
    languageColor: "#e34c26",
  },
  {
    id: 2,
    name: "C_Lab_Practicals",
    visibility: "Public",
    description: "Chitkara CSE Sem 2: C Programming",
    language: "C",
    languageColor: "#555555",
  },
  {
    id: 3,
    name: "OOP-Assignment-1",
    visibility: "Public",
    description: "",
    language: "Java",
    languageColor: "#b07219",
  },
  {
    id: 4,
    name: "Assignment-2",
    visibility: "Public",
    description: "",
    language: "Java",
    languageColor: "#b07219",
  },
  {
    id: 5,
    name: "FEE-Assignments",
    visibility: "Public",
    description: "",
    language: "JavaScript",
    languageColor: "#f1e05a",
  },
  {
    id: 6,
    name: "UniMart",
    visibility: "Public",
    description: "",
    language: "Java",
    languageColor: "#b07219",
  },
];

// All 8 repositories shown when the user clicks the "Repositories" tab
export const allRepositories = [
  ...popularRepositories,
  {
    id: 7,
    name: "React-Github-Clone",
    visibility: "Public",
    description: "GitHub profile page UI built with basic React and CSS",
    language: "JavaScript",
    languageColor: "#f1e05a",
  },
  {
    id: 8,
    name: "DSA-Practice",
    visibility: "Public",
    description: "Basic Data Structures and Algorithms programs",
    language: "C++",
    languageColor: "#f34b7d",
  },
];

// 1 starred repository for the "Stars" tab
export const starredRepositories = [
  {
    id: 101,
    name: "facebook/react",
    visibility: "Public",
    description: "The library for web and native user interfaces.",
    language: "JavaScript",
    languageColor: "#f1e05a",
  },
];
