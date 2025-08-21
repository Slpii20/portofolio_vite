import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
};

type PortfolioContextType = {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
};

const PortfolioContext = createContext<PortfolioContextType>({
  projects: [],
  setProjects: () => {},
});

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("projects");
    if (saved) setProjects(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  return (
    <PortfolioContext.Provider value={{ projects, setProjects }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
