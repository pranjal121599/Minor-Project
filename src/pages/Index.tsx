import { Button } from "@/components/ui/button";
import { RocketIcon, PlayIcon, TrendingUpIcon, UsersIcon, AwardIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { mockProjects } from "@/lib/mockData";
import { useEffect } from "react";
import { getProjects, saveProjects } from "@/lib/localStorage";

const Index = () => {
  // Initialize mock data on first load
  useEffect(() => {
    const existingProjects = getProjects();
    if (existingProjects.length === 0) {
      saveProjects(mockProjects);
    }
  }, []);

  const featuredProjects = mockProjects.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Fund Your Dream Project
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Where student innovation meets community support. Turn your ideas into reality with CampusRaise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/start-project">
                <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <RocketIcon className="mr-2 h-5 w-5" />
                  Launch Project
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <PlayIcon className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative image overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80')] bg-cover bg-center mix-blend-overlay"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <TrendingUpIcon className="h-10 w-10 text-secondary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">$125K+</div>
              <div className="text-muted-foreground">Funds Raised</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <RocketIcon className="h-10 w-10 text-secondary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">200+</div>
              <div className="text-muted-foreground">Projects Funded</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <UsersIcon className="h-10 w-10 text-secondary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">1,500+</div>
              <div className="text-muted-foreground">Student Backers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground text-lg">
              Discover amazing student innovations seeking support
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/projects">
              <Button variant="outline" size="lg">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">
              Three simple steps to bring your project to life
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Your Project</h3>
              <p className="text-muted-foreground">
                Share your innovative idea with compelling details and visuals
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Build Your Community</h3>
              <p className="text-muted-foreground">
                Connect with supporters who believe in your vision
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Bring It to Life</h3>
              <p className="text-muted-foreground">
                Receive funding and turn your dream into reality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary via-secondary/90 to-primary">
        <div className="container mx-auto px-4 text-center">
          <AwardIcon className="h-16 w-16 text-secondary-foreground mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Ready to Make an Impact?
          </h2>
          <p className="text-lg text-secondary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are turning their innovative ideas into funded projects
          </p>
          <Link to="/start-project">
            <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Start Your Project Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 CampusRaise. Empowering student innovation.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
