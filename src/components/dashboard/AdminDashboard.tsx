import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Calendar, FileText, CheckCircle, Clock } from 'lucide-react';
import DashboardLayout from './DashboardLayout';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening with the alumni network</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Alumni"
            value="5,234"
            icon={<Users className="h-5 w-5" />}
            trend="+12% from last month"
          />
          <StatCard
            title="Active Jobs"
            value="127"
            icon={<Briefcase className="h-5 w-5" />}
            trend="+8 this week"
          />
          <StatCard
            title="Upcoming Events"
            value="15"
            icon={<Calendar className="h-5 w-5" />}
            trend="5 this month"
          />
          <StatCard
            title="Pending Approvals"
            value="23"
            icon={<Clock className="h-5 w-5" />}
            trend="Needs attention"
            variant="warning"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ActionCard
            title="Approve Jobs"
            description="12 job postings pending approval"
            icon={<Briefcase className="h-6 w-6" />}
            action="Review Now"
          />
          <ActionCard
            title="Approve Events"
            description="7 events waiting for approval"
            icon={<Calendar className="h-6 w-6" />}
            action="Review Now"
          />
          <ActionCard
            title="Manage Alumni"
            description="View and manage alumni profiles"
            icon={<Users className="h-6 w-6" />}
            action="View Directory"
          />
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem
                icon={<CheckCircle className="h-5 w-5 text-green-600" />}
                title="Job posted by Sarah Johnson"
                time="2 hours ago"
              />
              <ActivityItem
                icon={<CheckCircle className="h-5 w-5 text-green-600" />}
                title="Event created: Alumni Meetup 2025"
                time="5 hours ago"
              />
              <ActivityItem
                icon={<Users className="h-5 w-5 text-blue-600" />}
                title="New registration: Michael Chen"
                time="1 day ago"
              />
              <ActivityItem
                icon={<FileText className="h-5 w-5 text-purple-600" />}
                title="News article published"
                time="2 days ago"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

const StatCard = ({ title, value, icon, trend, variant = 'default' }: any) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className={`text-xs mt-1 ${variant === 'warning' ? 'text-amber-600' : 'text-muted-foreground'}`}>
        {trend}
      </p>
    </CardContent>
  </Card>
);

const ActionCard = ({ title, description, icon, action }: any) => (
  <Card className="hover:shadow-md transition-shadow cursor-pointer">
    <CardHeader>
      <div className="flex items-center gap-4">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">{icon}</div>
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </CardHeader>
  </Card>
);

const ActivityItem = ({ icon, title, time }: any) => (
  <div className="flex items-start gap-4">
    <div className="mt-1">{icon}</div>
    <div className="flex-1">
      <p className="font-medium">{title}</p>
      <p className="text-sm text-muted-foreground">{time}</p>
    </div>
  </div>
);

export default AdminDashboard;
