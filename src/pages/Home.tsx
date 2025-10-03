import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GraduationCap, Users, Briefcase, Calendar, Bell, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Adhiyamaan College of Engineering
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Alumni Information System
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with fellow alumni, explore career opportunities, and stay updated with the latest news and events from ACE.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/login">
                Sign In <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/register">Join Alumni Network</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Alumni Directory"
              description="Connect with thousands of alumni across the globe"
            />
            <FeatureCard
              icon={<Briefcase className="h-8 w-8" />}
              title="Job Opportunities"
              description="Explore and post career opportunities"
            />
            <FeatureCard
              icon={<Calendar className="h-8 w-8" />}
              title="Events & Reunions"
              description="Stay updated with upcoming events and reunions"
            />
            <FeatureCard
              icon={<Bell className="h-8 w-8" />}
              title="News & Updates"
              description="Get the latest news from the institution"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="5000+" label="Alumni Members" />
            <StatCard number="150+" label="Companies" />
            <StatCard number="50+" label="Countries" />
            <StatCard number="100+" label="Active Jobs" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Connect?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our growing community of alumni and unlock endless opportunities
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/register">Get Started Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
    <div className="text-primary mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const StatCard = ({ number, label }: { number: string; label: string }) => (
  <div>
    <div className="text-4xl font-bold mb-2">{number}</div>
    <div className="text-primary-foreground/80">{label}</div>
  </div>
);

export default Home;
