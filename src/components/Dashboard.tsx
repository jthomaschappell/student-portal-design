import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Clock, CheckCircle2, AlertCircle, BookOpen } from "lucide-react";

export function Dashboard() {
  const upcomingClasses = [
    { name: "Computer Science 142", time: "9:00 AM - 9:50 AM", location: "TMCB 1170", status: "today" },
    { name: "Mathematics 112", time: "11:00 AM - 11:50 AM", location: "ESC 120", status: "today" },
    { name: "English 316", time: "2:00 PM - 3:15 PM", location: "JFSB 2122", status: "today" },
  ];

  const assignments = [
    { title: "Lab 5: Data Structures", course: "CS 142", due: "Today, 11:59 PM", status: "urgent" },
    { title: "Essay Revision", course: "ENGL 316", due: "Tomorrow", status: "upcoming" },
    { title: "Calculus Problem Set 8", course: "MATH 112", due: "Oct 20", status: "upcoming" },
    { title: "Reading Response Ch. 4-6", course: "ENGL 316", due: "Oct 22", status: "normal" },
  ];

  const announcements = [
    { title: "Office Hours Extended", course: "CS 142", time: "2 hours ago" },
    { title: "Midterm Exam Schedule Posted", course: "MATH 112", time: "5 hours ago" },
    { title: "Guest Speaker Next Week", course: "ENGL 316", time: "1 day ago" },
  ];

  const currentGrades = [
    { course: "CS 142", grade: "92%", letter: "A-", color: "bg-[#10A170]" },
    { course: "MATH 112", grade: "88%", letter: "B+", color: "bg-[#1FB3D1]" },
    { course: "ENGL 316", grade: "95%", letter: "A", color: "bg-[#10A170]" },
    { course: "REL 121", grade: "90%", letter: "A-", color: "bg-[#10A170]" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#002E5D] to-[#0047BA] text-white p-6 rounded-lg">
        <h2 className="text-white mb-2">Welcome back, Sarah!</h2>
        <p className="text-white/90">You have 3 classes today and 4 assignments due this week.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#002E5D]" />
              <h3>Today's Schedule</h3>
            </div>
            <p className="text-[#666666]">Saturday, October 18</p>
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((cls, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-[#f5f5f5] rounded-lg">
                <div className="flex-shrink-0 w-16 text-center">
                  <p className="text-[#002E5D]">{cls.time.split(" - ")[0]}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#141414]">{cls.name}</p>
                  <div className="flex items-center gap-2 mt-1 text-[#666666]">
                    <Clock className="h-4 w-4" />
                    <span>{cls.time}</span>
                    <span className="mx-1">•</span>
                    <span>{cls.location}</span>
                  </div>
                </div>
                <Badge variant="outline" className="border-[#10A170] text-[#10A170]">
                  {cls.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#f5f5f5] rounded-lg">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#0047BA]" />
                <span>Enrolled Courses</span>
              </div>
              <span className="text-[#002E5D]">4</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#FFF9E6] rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-[#8C3A00]" />
                <span>Due Soon</span>
              </div>
              <span className="text-[#8C3A00]">2</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#E8F7F1] rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-[#006141]" />
                <span>Completed</span>
              </div>
              <span className="text-[#006141]">12</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Assignments */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Upcoming Assignments</h3>
            <Button variant="ghost" className="text-[#0047BA]">View All</Button>
          </div>
          <div className="space-y-3">
            {assignments.map((assignment, index) => (
              <div key={index} className="flex items-start justify-between p-3 border border-border rounded-lg hover:bg-[#f5f5f5] transition-colors">
                <div className="flex-1">
                  <p className="text-[#141414]">{assignment.title}</p>
                  <p className="text-[#666666] mt-1">{assignment.course}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className={assignment.status === "urgent" ? "text-[#E61744]" : "text-[#666666]"}>
                    {assignment.due}
                  </p>
                  {assignment.status === "urgent" && (
                    <Badge variant="destructive" className="mt-1 bg-[#E61744]">Urgent</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Announcements */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Recent Announcements</h3>
            <Button variant="ghost" className="text-[#0047BA]">View All</Button>
          </div>
          <div className="space-y-3">
            {announcements.map((announcement, index) => (
              <div key={index} className="p-3 border border-border rounded-lg hover:bg-[#f5f5f5] transition-colors">
                <p className="text-[#141414]">{announcement.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-[#666666]">{announcement.course}</p>
                  <p className="text-[#666666]">{announcement.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Current Grades */}
      <Card className="p-6">
        <h3 className="mb-4">Current Grades</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentGrades.map((grade, index) => (
            <div key={index} className="p-4 border border-border rounded-lg">
              <p className="text-[#141414] mb-2">{grade.course}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-[#002E5D]">{grade.grade}</span>
                <Badge className={`${grade.color} text-white border-0`}>{grade.letter}</Badge>
              </div>
              <div className="mt-3 h-2 bg-[#f5f5f5] rounded-full overflow-hidden">
                <div className={`h-full ${grade.color}`} style={{ width: grade.grade }}></div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
