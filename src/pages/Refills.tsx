import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Pill, CheckCircle2, XCircle, Clock, User } from 'lucide-react';
import { MOCK_REFILLS, MOCK_PATIENTS } from '@/lib/mockData';
import { toast } from 'sonner';
import { useState } from 'react';

const Refills = () => {
  const [notes, setNotes] = useState<Record<string, string>>({});

  const getPatientName = (patientId: string) => {
    return MOCK_PATIENTS.find(p => p.id === patientId)?.name || 'Unknown';
  };

  const handleApprove = (refillId: string) => {
    toast.success('Refill request approved');
  };

  const handleDecline = (refillId: string) => {
    toast.error('Refill request declined');
  };

  const pendingRefills = MOCK_REFILLS.filter(r => r.status === 'pending');
  const processedRefills = MOCK_REFILLS.filter(r => r.status !== 'pending');

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Medication Refill Requests</h1>
          <p className="text-muted-foreground">Review and approve patient refill requests</p>
        </div>

        {/* Pending Refills */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-warning" />
              Pending Requests
              <Badge variant="destructive" className="ml-2">{pendingRefills.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pendingRefills.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Pill className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No pending refill requests</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingRefills.map((refill) => (
                  <div key={refill.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span className="font-semibold">{getPatientName(refill.patientId)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Pill className="w-4 h-4" />
                          <span>{refill.medication}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Requested: {new Date(refill.requestDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                    
                    {refill.notes && (
                      <div className="mb-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground mb-1">Patient Notes:</p>
                        <p className="text-sm">{refill.notes}</p>
                      </div>
                    )}

                    <Textarea
                      placeholder="Add clinical notes (optional)..."
                      value={notes[refill.id] || ''}
                      onChange={(e) => setNotes({ ...notes, [refill.id]: e.target.value })}
                      rows={2}
                      className="mb-3"
                    />

                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleApprove(refill.id)}
                        className="flex-1"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button 
                        variant="destructive"
                        onClick={() => handleDecline(refill.id)}
                        className="flex-1"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Decline
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Processed Refills */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Processed Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Request Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processedRefills.map((refill) => (
                  <TableRow key={refill.id}>
                    <TableCell className="font-medium">{getPatientName(refill.patientId)}</TableCell>
                    <TableCell>{refill.medication}</TableCell>
                    <TableCell>{new Date(refill.requestDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={refill.status === 'approved' ? 'default' : 'destructive'}>
                        {refill.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {refill.notes || '-'}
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

export default Refills;
