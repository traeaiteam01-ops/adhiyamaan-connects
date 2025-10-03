import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Calendar, Users, TrendingUp, Plus } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

const AlumniDashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
            <p className="text-muted-foreground">Manage your profile and stay connected</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Quick Post
          </Button>
        </div>

        {/* Profile Completion */}
        <Card className="border-accent/20 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-lg">Complete Your Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Profile Completion</span>
                <span className="text-sm font-medium">75%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <p className="text-sm text-muted-foreground">
                Add your work experience and social links to complete your profile
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard
            title="Your Job Posts"
            value="3"
            icon={<Briefcase className="h-5 w-5" />}
            sublabel="2 active, 1 pending"
          />
          <StatCard
            title="Events Registered"
            value="5"
            icon={<Calendar className="h-5 w-5" />}
            sublabel="Next: Tech Meetup 2025"
          />
          <StatCard
            title="Network"
            value="142"
            icon={<Users className="h-5 w-5" />}
            sublabel="Alumni connections"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Post a Job
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Share job opportunities with your fellow alumni
              </p>
              <Button className="w-full">Create Job Posting</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Create Event
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Organize meetups and networking events
              </p>
              <Button className="w-full">Create Event</Button>
            </CardContent>
          </Card>
        </div>

        {/* Suggested Connections */}
        <Card>
          <CardHeader>
            <CardTitle>Suggested Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ConnectionCard
                name="Priya Sharma"
                role="Senior Developer at Google"
                department="CSE, 2019"
              />
              <ConnectionCard
                name="Rajesh Kumar"
                role="Product Manager at Microsoft"
                department="CSE, 2018"
              />
              <ConnectionCard
                name="Anjali Reddy"
                role="Data Scientist at Amazon"
                department="CSE, 2020"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

const StatCard = ({ title, value, icon, sublabel }: any) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">{sublabel}</p>
    </CardContent>
  </Card>
);

const ConnectionCard = ({ name, role, department }: any) => (
  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
        {name.charAt(0)}
      </div>
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
        <p className="text-xs text-muted-foreground">{department}</p>
      </div>
    </div>
    <Button variant="outline" size="sm">Connect</Button>
  </div>
);

export default AlumniDashboard;
