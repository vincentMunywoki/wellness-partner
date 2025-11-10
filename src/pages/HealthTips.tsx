import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Lightbulb, Plus, Send, Clock } from 'lucide-react';
import { MOCK_HEALTH_TIPS } from '@/lib/mockData';
import { toast } from 'sonner';

const HealthTips = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    language: 'english',
    diseaseGroup: '',
    scheduledDate: '',
    scheduledTime: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Health tip scheduled successfully');
    setShowForm(false);
    setFormData({
      title: '',
      content: '',
      language: 'english',
      diseaseGroup: '',
      scheduledDate: '',
      scheduledTime: '',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'default';
      case 'scheduled': return 'secondary';
      case 'draft': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Health Tips Broadcaster</h1>
            <p className="text-muted-foreground">Create and schedule health tips for patients</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4 mr-2" />
            New Health Tip
          </Button>
        </div>

        {/* Create Form */}
        {showForm && (
          <Card className="border-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                Create New Health Tip
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Managing Diabetes During Ramadan"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select
                      value={formData.language}
                      onValueChange={(value) => setFormData({ ...formData, language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="swahili">Swahili</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diseaseGroup">Disease Group</Label>
                    <Select
                      value={formData.diseaseGroup}
                      onValueChange={(value) => setFormData({ ...formData, diseaseGroup: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select disease group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="diabetes">Diabetes Type 2</SelectItem>
                        <SelectItem value="hypertension">Hypertension</SelectItem>
                        <SelectItem value="asthma">Asthma</SelectItem>
                        <SelectItem value="hiv">HIV</SelectItem>
                        <SelectItem value="epilepsy">Epilepsy</SelectItem>
                        <SelectItem value="all">All Patients</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="scheduledDate">Schedule Date</Label>
                    <Input
                      id="scheduledDate"
                      type="date"
                      value={formData.scheduledDate}
                      onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="scheduledTime">Schedule Time</Label>
                    <Input
                      id="scheduledTime"
                      type="time"
                      value={formData.scheduledTime}
                      onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    placeholder="Enter the health tip content..."
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={6}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Keep messages clear and actionable. Use simple language.
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">
                    <Send className="w-4 h-4 mr-2" />
                    Schedule Health Tip
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Scheduled Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Scheduled & Sent Health Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Language</TableHead>
                  <TableHead>Disease Group</TableHead>
                  <TableHead>Scheduled Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_HEALTH_TIPS.map((tip) => (
                  <TableRow key={tip.id}>
                    <TableCell className="font-medium">{tip.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {tip.language}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {tip.diseaseGroup.join(', ')}
                    </TableCell>
                    <TableCell>
                      {new Date(tip.scheduledDate).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(tip.status)}>
                        {tip.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {tip.status === 'draft' && (
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        )}
                        {tip.status === 'scheduled' && (
                          <Button size="sm" variant="outline">
                            Reschedule
                          </Button>
                        )}
                        <Button size="sm" variant="ghost">
                          View
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default HealthTips;
