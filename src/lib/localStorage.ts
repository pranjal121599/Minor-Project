import { Project, User } from "./mockData";

const STORAGE_KEYS = {
  PROJECTS: "campusraise_projects",
  CURRENT_USER: "campusraise_current_user",
  USERS: "campusraise_users",
};

// Projects
export const getProjects = (): Project[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return stored ? JSON.parse(stored) : [];
};

export const saveProjects = (projects: Project[]): void => {
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
};

export const addProject = (project: Project): void => {
  const projects = getProjects();
  projects.unshift(project);
  saveProjects(projects);
};

export const getProjectById = (id: string): Project | undefined => {
  const projects = getProjects();
  return projects.find((p) => p.id === id);
};

// Users
export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return stored ? JSON.parse(stored) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const getUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.USERS);
  return stored ? JSON.parse(stored) : [];
};

export const saveUsers = (users: User[]): void => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const registerUser = (name: string, email: string, password: string): User => {
  const users = getUsers();
  
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  const newUser: User = {
    id: `user${Date.now()}`,
    name,
    email,
    role: "student",
  };

  users.push(newUser);
  saveUsers(users);
  
  return newUser;
};

export const loginUser = (email: string, password: string): User => {
  const users = getUsers();
  const user = users.find((u) => u.email === email);
  
  if (!user) {
    throw new Error("Invalid email or password");
  }
  
  return user;
};

export const logout = (): void => {
  setCurrentUser(null);
};
