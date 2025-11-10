import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  MessageSquare, 
  Users, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  Pill,
  Calendar
} from 'lucide-react';

const Analytics = () => {
  // Mock analytics data
  const stats = {
    totalMessages: 247,
    messagesThisWeek: 52,
    activePatients: 5,
    unreadChats: 3,
    avgResponseTime: '12 mins',
    medicationAdherence: '87%',
    appointmentCompletionRate: '92%',
    refillsProcessed: 18,
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Analytics & Reports</h1>
          <p className="text-muted-foreground">Track engagement and health outcomes</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Total Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalMessages}</div>
              <p className="text-xs text-success mt-2">
                <TrendingUp className="w-3 h-3 inline mr-1" />
                +{stats.messagesThisWeek} this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4" />
                Active Patients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.activePatients}</div>
              <p className="text-xs text-muted-foreground mt-2">
                Currently enrolled
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Avg Response Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.avgResponseTime}</div>
              <p className="text-xs text-success mt-2">
                <TrendingUp className="w-3 h-3 inline mr-1" />
                15% faster than last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Unread Chats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{stats.unreadChats}</div>
              <p className="text-xs text-muted-foreground mt-2">
                Require attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Health Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-success" />
                Medication Adherence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-success mb-2">{stats.medicationAdherence}</div>
              <p className="text-sm text-muted-foreground">
                Based on reminder acknowledgments
              </p>
              <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success" style={{ width: stats.medicationAdherence }} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Appointment Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary mb-2">{stats.appointmentCompletionRate}</div>
              <p className="text-sm text-muted-foreground">
                Patients who attended scheduled visits
              </p>
              <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: stats.appointmentCompletionRate }} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Pill className="w-5 h-5 text-accent" />
                Refills Processed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">{stats.refillsProcessed}</div>
              <p className="text-sm text-muted-foreground">
                This month
              </p>
              <div className="flex items-center gap-2 mt-4 text-sm">
                <span className="text-success">16 approved</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-destructive">2 declined</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message Activity Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Message Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Message trends over time</p>
                <p className="text-xs mt-1">Chart visualization would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Patient Engagement by Disease */}
        <Card>
          <CardHeader>
            <CardTitle>Engagement by Disease Group</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { disease: 'Diabetes Type 2', patients: 1, engagement: 85 },
                { disease: 'Hypertension', patients: 2, engagement: 92 },
                { disease: 'Asthma', patients: 1, engagement: 78 },
                { disease: 'HIV', patients: 1, engagement: 95 },
              ].map((item) => (
                <div key={item.disease}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-medium">{item.disease}</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        ({item.patients} patient{item.patients !== 1 ? 's' : ''})
                      </span>
                    </div>
                    <span className="text-sm font-semibold">{item.engagement}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all"
                      style={{ width: `${item.engagement}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
