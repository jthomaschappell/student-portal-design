import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Input } from "./ui/input";
import { Mail, MessageCircle, Search } from "lucide-react";

export function Classmates() {
  const classmates = [
    { name: "Alex Johnson", initials: "AJ", courses: ["CS 142", "MATH 112"], email: "alex@byu.edu" },
    { name: "Emily Davis", initials: "ED", courses: ["CS 142", "ENGL 316"], email: "emily@byu.edu" },
    { name: "Michael Chen", initials: "MC", courses: ["MATH 112", "REL 121"], email: "michael@byu.edu" },
    { name: "Sarah Williams", initials: "SW", courses: ["ENGL 316"], email: "sarah@byu.edu" },
    { name: "David Martinez", initials: "DM", courses: ["CS 142"], email: "david@byu.edu" },
    { name: "Jessica Brown", initials: "JB", courses: ["MATH 112", "ENGL 316"], email: "jessica@byu.edu" },
    { name: "Ryan Taylor", initials: "RT", courses: ["CS 142", "REL 121"], email: "ryan@byu.edu" },
    { name: "Amanda Garcia", initials: "AG", courses: ["ENGL 316", "REL 121"], email: "amanda@byu.edu" },
  ];

  const studyGroups = [
    {
      name: "CS 142 Study Group",
      course: "CS 142",
      members: 5,
      nextMeeting: "Monday, 7:00 PM",
      location: "Library, Room 204",
    },
    {
      name: "Calculus Help Session",
      course: "MATH 112",
      members: 8,
      nextMeeting: "Wednesday, 6:00 PM",
      location: "ESC Tutoring Center",
    },
    {
      name: "Writing Workshop",
      course: "ENGL 316",
      members: 4,
      nextMeeting: "Thursday, 5:00 PM",
      location: "JFSB 3203",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>Classmates</h2>
        <p className="text-[#666666] mt-1">Connect with your peers</p>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#666666]" />
          <Input
            placeholder="Search classmates by name or course..."
            className="pl-10"
          />
        </div>
      </Card>

      {/* Study Groups */}
      <div>
        <h3 className="mb-4">Study Groups</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {studyGroups.map((group, index) => (
            <Card key={index} className="p-6">
              <div className="mb-4">
                <p className="text-[#141414]">{group.name}</p>
                <p className="text-[#0047BA] mt-1">{group.course}</p>
              </div>
              <div className="space-y-2 text-[#666666] mb-4">
                <p>{group.members} members</p>
                <p>Next: {group.nextMeeting}</p>
                <p>{group.location}</p>
              </div>
              <Button className="w-full bg-[#002E5D] hover:bg-[#0047BA]">Join Group</Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Classmates List */}
      <div>
        <h3 className="mb-4">Your Classmates</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {classmates.map((classmate, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 bg-[#002E5D] text-white">
                  <AvatarFallback className="bg-[#002E5D] text-white">
                    {classmate.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-[#141414]">{classmate.name}</p>
                  <div className="flex items-center gap-1 mt-1 flex-wrap">
                    {classmate.courses.map((course, idx) => (
                      <span
                        key={idx}
                        className="text-[#666666] bg-[#f5f5f5] px-2 py-0.5 rounded"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="text-[#002E5D]">
                    <MessageCircle className="h-5 w-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-[#002E5D]">
                    <Mail className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
