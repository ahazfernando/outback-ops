import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

const Settings = () => {
  const [selectedUser, setSelectedUser] = useState('');
  
  const handleGrantPermission = () => {
    toast({
      title: 'Permission Granted',
      description: 'IT team member now has access to Lead Tracking.',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">System configuration and permissions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>IT Team Permissions</CardTitle>
          <CardDescription>
            Grant special access to IT team members for Lead Tracking
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="user">Select IT User</Label>
            <Select value={selectedUser} onValueChange={setSelectedUser}>
              <SelectTrigger>
                <SelectValue placeholder="Choose IT team member" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="it1">IT Team Member 1</SelectItem>
                <SelectItem value="it2">IT Team Member 2</SelectItem>
                <SelectItem value="it3">IT Team Member 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="permission">Permission Level</Label>
            <Select defaultValue="none">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Access</SelectItem>
                <SelectItem value="read">Read Only</SelectItem>
                <SelectItem value="crud">Full CRUD Access</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleGrantPermission} disabled={!selectedUser}>
            Grant Permission
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Role Management</CardTitle>
          <CardDescription>View and manage user roles in the system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-accent rounded-md">
              <strong>Admin:</strong> Full access to all modules including settings
            </div>
            <div className="p-3 bg-accent rounded-md">
              <strong>Operations Team:</strong> Full CRUD access to Lead Tracking and employee management
            </div>
            <div className="p-3 bg-accent rounded-md">
              <strong>IT Team:</strong> Denied by default, requires admin approval for specific access
            </div>
            <div className="p-3 bg-accent rounded-md">
              <strong>Employee:</strong> Access to Clock In/Out and personal information only
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Configuration</CardTitle>
          <CardDescription>General system settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" defaultValue="We Will Australia" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Select defaultValue="aest">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aest">AEST (Sydney)</SelectItem>
                <SelectItem value="acst">ACST (Adelaide)</SelectItem>
                <SelectItem value="awst">AWST (Perth)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
