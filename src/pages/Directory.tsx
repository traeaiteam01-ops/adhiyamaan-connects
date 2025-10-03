import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Linkedin, Github, Twitter, MapPin, Briefcase, UserPlus } from 'lucide-react';
import { mockAlumni, type Alumni } from '@/lib/mockData';
import { toast } from 'sonner';

const Directory = () => {
  const { isAuthenticated } = useAuth();
  const [alumni, setAlumni] = useState<Alumni[]>(mockAlumni);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterYear, setFilterYear] = useState<string>('all');

  const filteredAlumni = alumni.filter(person => {
    if (person.status !== 'approved') return false;
    
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.currentCompany?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.currentPosition?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || person.department === filterDepartment;
    const matchesYear = filterYear === 'all' || person.graduationYear.toString() === filterYear;
    
    return matchesSearch && matchesDepartment && matchesYear;
  });

  const handleConnect = (alumniId: string) => {
    toast.success('Connection request sent!');
  };

  const Layout = isAuthenticated ? DashboardLayout : 'div';

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Alumni Directory</h1>
          <p className="text-muted-foreground">Connect with fellow alumni from ACE</p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search alumni..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Computer Science & Engineering">CSE</SelectItem>
                  <SelectItem value="Electronics & Communication">ECE</SelectItem>
                  <SelectItem value="Electrical & Electronics">EEE</SelectItem>
                  <SelectItem value="Mechanical Engineering">Mechanical</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterYear} onValueChange={setFilterYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Graduation Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  <SelectItem value="2020">2020</SelectItem>
                  <SelectItem value="2019">2019</SelectItem>
                  <SelectItem value="2018">2018</SelectItem>
                  <SelectItem value="2017">2017</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredAlumni.length} of {alumni.filter(a => a.status === 'approved').length} alumni
        </div>

        {/* Alumni Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAlumni.length === 0 ? (
            <Card className="md:col-span-2 lg:col-span-3">
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">No alumni found matching your criteria</p>
              </CardContent>
            </Card>
          ) : (
            filteredAlumni.map((person) => (
              <Card key={person.id} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold flex-shrink-0">
                      {person.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg truncate">{person.name}</CardTitle>
                      <p className="text-sm text-muted-foreground truncate">
                        {person.currentPosition}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {person.currentCompany}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Briefcase className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate">{person.department}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Badge variant="outline" className="text-xs">
                        Class of {person.graduationYear}
                      </Badge>
                      {person.location && (
                        <>
                          <MapPin className="h-3 w-3" />
                          <span className="text-xs truncate">{person.location}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {person.bio && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{person.bio}</p>
                  )}

                  {person.skills && person.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {person.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {person.skills.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{person.skills.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2 border-t">
                    <div className="flex gap-1 flex-1">
                      {person.linkedin && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Linkedin className="h-4 w-4" />
                        </Button>
                      )}
                      {person.github && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                      {person.twitter && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Twitter className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    {isAuthenticated && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleConnect(person.id)}
                      >
                        <UserPlus className="h-3 w-3 mr-1" />
                        Connect
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Directory;
