import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Clock as ClockIcon, LogIn, LogOut } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ClockEntry {
  id: string;
  date: string;
  clockIn: string;
  clockOut: string | null;
  totalHours: number | null;
}

const Clock = () => {
  const { user } = useAuth();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [entries] = useState<ClockEntry[]>([
    { id: '1', date: '2025-01-09', clockIn: '08:30 AM', clockOut: '05:30 PM', totalHours: 9 },
    { id: '2', date: '2025-01-08', clockIn: '08:45 AM', clockOut: '05:15 PM', totalHours: 8.5 },
    { id: '3', date: '2025-01-07', clockIn: '09:00 AM', clockOut: '06:00 PM', totalHours: 9 },
  ]);

  const handleClockIn = () => {
    setIsClockedIn(true);
    toast({
      title: 'Clocked In',
      description: `Welcome! Clocked in at ${new Date().toLocaleTimeString()}`,
    });
  };

  const handleClockOut = () => {
    setIsClockedIn(false);
    toast({
      title: 'Clocked Out',
      description: `Goodbye! Clocked out at ${new Date().toLocaleTimeString()}`,
    });
  };

  setInterval(() => {
    setCurrentTime(new Date().toLocaleTimeString());
  }, 1000);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Time Clock</h1>
        <p className="text-muted-foreground mt-1">Track your working hours</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClockIcon />
              Current Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">{currentTime}</div>
            <p className="text-sm text-muted-foreground mt-2">
              {new Date().toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${isClockedIn ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span className="font-medium">
                {isClockedIn ? 'Currently Clocked In' : 'Not Clocked In'}
              </span>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleClockIn} 
                disabled={isClockedIn}
                className="flex-1"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Clock In
              </Button>
              <Button 
                onClick={handleClockOut} 
                disabled={!isClockedIn}
                variant="outline"
                className="flex-1"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Clock Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Entries</CardTitle>
          <CardDescription>Your clock in/out history</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Clock In</TableHead>
                <TableHead>Clock Out</TableHead>
                <TableHead>Total Hours</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell>{entry.clockIn}</TableCell>
                  <TableCell>{entry.clockOut || 'In Progress'}</TableCell>
                  <TableCell>{entry.totalHours ? `${entry.totalHours}h` : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Clock;
