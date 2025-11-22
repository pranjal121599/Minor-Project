import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { getProjectById } from "@/lib/localStorage";
import { ArrowLeftIcon, HeartIcon, ShareIcon, UserIcon, CalendarIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ProjectDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Link to="/projects">
            <Button variant="outline">Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  const percentage = Math.round((project.raisedAmount / project.goalAmount) * 100);
  const daysAgo = Math.floor(
    (Date.now() - new Date(project.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  const handleSupport = () => {
    toast({
      title: "Support Feature",
      description: "In a real app, this would open a payment flow to support this project.",
    });
  };

  const handleShare = () => {
    toast({
      title: "Link Copied",
      description: "Project link copied to clipboard!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Link to="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {project.imageUrl && (
              <div className="aspect-video overflow-hidden rounded-lg">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-3xl md:text-4xl font-bold">{project.title}</h1>
                <Badge variant="secondary" className="shrink-0">{project.category}</Badge>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4" />
                  <span>{project.ownerName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  <span>{daysAgo} days ago</span>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl font-semibold mb-4">About This Project</h2>
                <p className="text-foreground/80 leading-relaxed">{project.description}</p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">Project Goals</h3>
                <p className="text-foreground/80 leading-relaxed">
                  This project aims to make a meaningful impact in the {project.category.toLowerCase()} sector. 
                  With your support, we can bring this innovative idea to life and benefit the entire campus community.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">How Funds Will Be Used</h3>
                <ul className="list-disc pl-6 space-y-2 text-foreground/80">
                  <li>Research and development: 40%</li>
                  <li>Materials and equipment: 30%</li>
                  <li>Marketing and outreach: 15%</li>
                  <li>Team expenses: 15%</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="pt-6 space-y-6">
                <div>
                  <div className="text-3xl font-bold text-secondary mb-1">
                    ${project.raisedAmount.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    pledged of ${project.goalAmount.toLocaleString()} goal
                  </div>
                  <Progress value={percentage} className="h-2 mb-2" />
                  <div className="text-sm text-muted-foreground">
                    {percentage}% funded
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleSupport}
                  >
                    <HeartIcon className="mr-2 h-5 w-5" />
                    Support This Project
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={handleShare}
                  >
                    <ShareIcon className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>

                <div className="pt-6 border-t space-y-4">
                  <div>
                    <div className="text-2xl font-bold mb-1">42</div>
                    <div className="text-sm text-muted-foreground">Backers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold mb-1">30</div>
                    <div className="text-sm text-muted-foreground">Days to go</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
