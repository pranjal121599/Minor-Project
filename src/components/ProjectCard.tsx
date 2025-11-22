import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Project } from "@/lib/mockData";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const percentage = Math.round((project.raisedAmount / project.goalAmount) * 100);
  const daysAgo = Math.floor(
    (Date.now() - new Date(project.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Link to={`/project/${project.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        {project.imageUrl && (
          <div className="aspect-video overflow-hidden">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="line-clamp-2">{project.title}</CardTitle>
            <Badge variant="secondary">{project.category}</Badge>
          </div>
          <CardDescription className="line-clamp-2">{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-secondary">
                ${project.raisedAmount.toLocaleString()}
              </span>
              <span className="text-muted-foreground">
                of ${project.goalAmount.toLocaleString()}
              </span>
            </div>
            <Progress value={percentage} className="h-2" />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{percentage}% funded</span>
            <span>{daysAgo} days ago</span>
          </div>
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground">
          by {project.ownerName}
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProjectCard;
