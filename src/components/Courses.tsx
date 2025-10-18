import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { BookOpen, Users, Calendar, FileText } from "lucide-react";

export function Courses() {
  const courses = [
    {
      code: "CS 142",
      name: "Introduction to Computer Programming",
      instructor: "Dr. Johnson",
      credits: 3,
      schedule: "MWF 9:00-9:50 AM",
      location: "TMCB 1170",
      progress: 65,
      nextClass: "Monday, 9:00 AM",
      upcomingAssignments: 2,
      grade: "92%",
    },
    {
      code: "MATH 112",
      name: "Calculus I",
      instructor: "Prof. Anderson",
      credits: 4,
      schedule: "MWF 11:00-11:50 AM",
      location: "ESC 120",
      progress: 58,
      nextClass: "Monday, 11:00 AM",
      upcomingAssignments: 1,
      grade: "88%",
    },
    {
      code: "ENGL 316",
      name: "Technical Writing",
      instructor: "Dr. Martinez",
      credits: 3,
      schedule: "TTh 2:00-3:15 PM",
      location: "JFSB 2122",
      progress: 72,
      nextClass: "Tuesday, 2:00 PM",
      upcomingAssignments: 3,
      grade: "95%",
    },
    {
      code: "REL 121",
      name: "Book of Mormon",
      instructor: "Brother Smith",
      credits: 2,
      schedule: "TTh 9:30-10:20 AM",
      location: "JSB 140",
      progress: 70,
      nextClass: "Tuesday, 9:30 AM",
      upcomingAssignments: 1,
      grade: "90%",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>My Courses</h2>
          <p className="text-[#666666] mt-1">Fall 2025 Semester</p>
        </div>
        <Badge variant="outline" className="border-[#002E5D] text-[#002E5D]">
          {courses.length} Courses
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#002E5D] rounded-lg">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-[#002E5D]">{course.code}</p>
                  <p className="text-[#141414] mt-1">{course.name}</p>
                  <p className="text-[#666666] mt-1">{course.instructor}</p>
                </div>
              </div>
              <Badge className="bg-[#10A170] text-white border-0">{course.grade}</Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-[#666666]">
                <Calendar className="h-4 w-4" />
                <span>{course.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-[#666666]">
                <Users className="h-4 w-4" />
                <span>{course.location} • {course.credits} Credits</span>
              </div>
              <div className="flex items-center gap-2 text-[#666666]">
                <FileText className="h-4 w-4" />
                <span>{course.upcomingAssignments} assignments due soon</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#666666]">Course Progress</span>
                <span className="text-[#002E5D]">{course.progress}%</span>
              </div>
              <div className="h-2 bg-[#f5f5f5] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0047BA] transition-all"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button className="flex-1 bg-[#002E5D] hover:bg-[#0047BA]">View Course</Button>
              <Button variant="outline" className="border-[#002E5D] text-[#002E5D]">
                Resources
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
