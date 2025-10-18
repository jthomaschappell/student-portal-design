import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { User, Bell, Lock, Palette } from "lucide-react";

export function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h2>Settings</h2>
        <p className="text-[#666666] mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <User className="h-5 w-5 text-[#002E5D]" />
          <h3>Profile Information</h3>
        </div>

        <div className="flex items-center gap-6 mb-6">
          <Avatar className="h-20 w-20 bg-[#002E5D] text-white">
            <AvatarFallback className="bg-[#002E5D] text-white text-xl">
              SM
            </AvatarFallback>
          </Avatar>
          <div>
            <Button className="bg-[#002E5D] hover:bg-[#0047BA]">Change Photo</Button>
            <p className="text-[#666666] mt-2">JPG, PNG or GIF, max 2MB</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Sarah" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Mitchell" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="sarah.mitchell@byu.edu" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" defaultValue="(801) 555-0123" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="major">Major</Label>
            <Input id="major" defaultValue="Computer Science" />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID</Label>
              <Input id="studentId" defaultValue="123456789" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Academic Year</Label>
              <Input id="year" defaultValue="Junior" disabled />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <Button className="bg-[#002E5D] hover:bg-[#0047BA]">Save Changes</Button>
          <Button variant="outline" className="border-[#002E5D] text-[#002E5D]">
            Cancel
          </Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="h-5 w-5 text-[#002E5D]" />
          <h3>Notifications</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Assignment Reminders</p>
              <p className="text-[#666666]">Get notified about upcoming deadlines</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Grade Updates</p>
              <p className="text-[#666666]">Receive notifications when grades are posted</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Class Announcements</p>
              <p className="text-[#666666]">Stay updated with course announcements</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Study Group Invites</p>
              <p className="text-[#666666]">Get notified about study group activities</p>
            </div>
            <Switch />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Email Notifications</p>
              <p className="text-[#666666]">Receive email summaries of portal activity</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Lock className="h-5 w-5 text-[#002E5D]" />
          <h3>Security</h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input id="currentPassword" type="password" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input id="newPassword" type="password" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input id="confirmPassword" type="password" />
          </div>
        </div>

        <Button className="bg-[#002E5D] hover:bg-[#0047BA] mt-6">
          Update Password
        </Button>
      </Card>

      {/* Display Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Palette className="h-5 w-5 text-[#002E5D]" />
          <h3>Display Preferences</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Compact View</p>
              <p className="text-[#666666]">Show more content in less space</p>
            </div>
            <Switch />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">Show Completed Assignments</p>
              <p className="text-[#666666]">Display completed tasks in assignment list</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#141414]">24-Hour Time Format</p>
              <p className="text-[#666666]">Use 24-hour clock instead of AM/PM</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>
    </div>
  );
}
