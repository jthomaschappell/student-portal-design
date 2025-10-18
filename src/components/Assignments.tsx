import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Calendar, Clock, AlertCircle } from "lucide-react";

export function Assignments() {
  const assignments = [
    {
      id: 1,
      title: "Lab 5: Data Structures",
      course: "CS 142",
      dueDate: "Oct 18, 2025",
      dueTime: "11:59 PM",
      points: 100,
      status: "urgent",
      type: "Lab",
      description: "Implement linked lists, stacks, and queues",
      completed: false,
    },
    {
      id: 2,
      title: "Essay Revision",
      course: "ENGL 316",
      dueDate: "Oct 19, 2025",
      dueTime: "11:59 PM",
      points: 150,
      status: "upcoming",
      type: "Essay",
      description: "Revise technical writing assignment based on feedback",
      completed: false,
    },
    {
      id: 3,
      title: "Calculus Problem Set 8",
      course: "MATH 112",
      dueDate: "Oct 20, 2025",
      dueTime: "11:59 PM",
      points: 50,
      status: "upcoming",
      type: "Homework",
      description: "Chapter 5: Integration techniques",
      completed: false,
    },
    {
      id: 4,
      title: "Reading Response Ch. 4-6",
      course: "ENGL 316",
      dueDate: "Oct 22, 2025",
      dueTime: "11:59 PM",
      points: 50,
      status: "normal",
      type: "Reading",
      description: "Respond to reading questions",
      completed: false,
    },
    {
      id: 5,
      title: "Scripture Study Journal",
      course: "REL 121",
      dueDate: "Oct 23, 2025",
      dueTime: "11:59 PM",
      points: 25,
      status: "normal",
      type: "Journal",
      description: "Weekly scripture study reflections",
      completed: false,
    },
  ];

  const completedAssignments = [
    {
      id: 6,
      title: "Lab 4: Arrays and Objects",
      course: "CS 142",
      completedDate: "Oct 15, 2025",
      points: 100,
      score: 95,
      type: "Lab",
    },
    {
      id: 7,
      title: "Midterm Exam",
      course: "MATH 112",
      completedDate: "Oct 14, 2025",
      points: 200,
      score: 176,
      type: "Exam",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "urgent":
        return "bg-[#E61744] text-white";
      case "upcoming":
        return "bg-[#FFB700] text-[#8C3A00]";
      default:
        return "bg-[#1FB3D1] text-white";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "urgent":
        return "Due Today";
      case "upcoming":
        return "Due Soon";
      default:
        return "Upcoming";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Assignments</h2>
        <p className="text-[#666666] mt-1">Track and manage your coursework</p>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="bg-[#f5f5f5]">
          <TabsTrigger value="pending" className="data-[state=active]:bg-[#002E5D] data-[state=active]:text-white">
            Pending ({assignments.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-[#002E5D] data-[state=active]:text-white">
            Completed ({completedAssignments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {assignments.map((assignment) => (
            <Card key={assignment.id} className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox className="mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[#141414]">{assignment.title}</p>
                        <Badge variant="outline" className="border-[#002E5D] text-[#002E5D]">
                          {assignment.type}
                        </Badge>
                        <Badge className={getStatusColor(assignment.status)}>
                          {getStatusLabel(assignment.status)}
                        </Badge>
                      </div>
                      <p className="text-[#0047BA] mt-1">{assignment.course}</p>
                      <p className="text-[#666666] mt-2">{assignment.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-[#666666] flex-wrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{assignment.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{assignment.dueTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{assignment.points} points</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button className="bg-[#002E5D] hover:bg-[#0047BA]">View Details</Button>
                    <Button variant="outline" className="border-[#002E5D] text-[#002E5D]">
                      Submit
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 mt-6">
          {completedAssignments.map((assignment) => (
            <Card key={assignment.id} className="p-6 bg-[#f5f5f5]">
              <div className="flex items-start gap-4">
                <Checkbox checked disabled className="mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[#141414]">{assignment.title}</p>
                        <Badge variant="outline" className="border-[#002E5D] text-[#002E5D]">
                          {assignment.type}
                        </Badge>
                        <Badge className="bg-[#10A170] text-white">
                          Graded
                        </Badge>
                      </div>
                      <p className="text-[#0047BA] mt-1">{assignment.course}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[#10A170]">
                        {assignment.score}/{assignment.points}
                      </p>
                      <p className="text-[#666666]">
                        {Math.round((assignment.score / assignment.points) * 100)}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[#666666] mt-3">
                    <Calendar className="h-4 w-4" />
                    <span>Completed: {assignment.completedDate}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
