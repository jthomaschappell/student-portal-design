import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TrendingUp, TrendingDown } from "lucide-react";

export function Grades() {
  const courses = [
    {
      code: "CS 142",
      name: "Introduction to Computer Programming",
      currentGrade: 92,
      letterGrade: "A-",
      trend: "up",
      assignments: [
        { name: "Lab 1", score: 95, total: 100, weight: "10%" },
        { name: "Lab 2", score: 88, total: 100, weight: "10%" },
        { name: "Lab 3", score: 92, total: 100, weight: "10%" },
        { name: "Lab 4", score: 95, total: 100, weight: "10%" },
        { name: "Midterm", score: 180, total: 200, weight: "25%" },
      ],
      breakdown: [
        { category: "Labs", weight: "40%", score: "92%" },
        { category: "Midterm", weight: "25%", score: "90%" },
        { category: "Final Project", weight: "35%", score: "Pending" },
      ],
    },
    {
      code: "MATH 112",
      name: "Calculus I",
      currentGrade: 88,
      letterGrade: "B+",
      trend: "up",
      assignments: [
        { name: "Homework 1-5", score: 235, total: 250, weight: "25%" },
        { name: "Quiz 1", score: 45, total: 50, weight: "10%" },
        { name: "Quiz 2", score: 42, total: 50, weight: "10%" },
        { name: "Midterm", score: 176, total: 200, weight: "30%" },
      ],
      breakdown: [
        { category: "Homework", weight: "25%", score: "94%" },
        { category: "Quizzes", weight: "20%", score: "87%" },
        { category: "Midterm", weight: "30%", score: "88%" },
        { category: "Final", weight: "25%", score: "Pending" },
      ],
    },
    {
      code: "ENGL 316",
      name: "Technical Writing",
      currentGrade: 95,
      letterGrade: "A",
      trend: "stable",
      assignments: [
        { name: "Essay 1", score: 93, total: 100, weight: "20%" },
        { name: "Essay 2", score: 97, total: 100, weight: "20%" },
        { name: "Peer Review", score: 48, total: 50, weight: "10%" },
        { name: "Draft Submissions", score: 95, total: 100, weight: "15%" },
      ],
      breakdown: [
        { category: "Essays", weight: "60%", score: "95%" },
        { category: "Participation", weight: "10%", score: "96%" },
        { category: "Draft Work", weight: "15%", score: "95%" },
        { category: "Final Portfolio", weight: "15%", score: "Pending" },
      ],
    },
    {
      code: "REL 121",
      name: "Book of Mormon",
      currentGrade: 90,
      letterGrade: "A-",
      trend: "down",
      assignments: [
        { name: "Reading Quizzes", score: 88, total: 100, weight: "30%" },
        { name: "Scripture Journal", score: 90, total: 100, weight: "30%" },
        { name: "Midterm", score: 92, total: 100, weight: "20%" },
      ],
      breakdown: [
        { category: "Quizzes", weight: "30%", score: "88%" },
        { category: "Journal", weight: "30%", score: "90%" },
        { category: "Midterm", weight: "20%", score: "92%" },
        { category: "Final", weight: "20%", score: "Pending" },
      ],
    },
  ];

  const getGradeColor = (grade: number) => {
    if (grade >= 93) return "bg-[#10A170]";
    if (grade >= 90) return "bg-[#10A170]";
    if (grade >= 87) return "bg-[#1FB3D1]";
    if (grade >= 83) return "bg-[#1FB3D1]";
    if (grade >= 80) return "bg-[#FFB700]";
    return "bg-[#E61744]";
  };

  const overallGPA = 3.72;

  return (
    <div className="space-y-6">
      <div>
        <h2>Grades</h2>
        <p className="text-[#666666] mt-1">Fall 2025 Semester</p>
      </div>

      {/* Overall GPA Card */}
      <Card className="p-6 bg-gradient-to-r from-[#002E5D] to-[#0047BA] text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80">Current Semester GPA</p>
            <h2 className="text-white mt-2">{overallGPA.toFixed(2)}</h2>
          </div>
          <div className="text-right">
            <p className="text-white/80">Total Credits</p>
            <p className="text-white mt-2">12 Credits</p>
          </div>
        </div>
      </Card>

      {/* Grades by Course */}
      <div className="space-y-4">
        {courses.map((course, index) => (
          <Card key={index} className="p-6">
            <Tabs defaultValue="overview">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="text-[#002E5D]">{course.code}</p>
                    {course.trend === "up" && <TrendingUp className="h-4 w-4 text-[#10A170]" />}
                    {course.trend === "down" && <TrendingDown className="h-4 w-4 text-[#E61744]" />}
                  </div>
                  <p className="text-[#141414] mt-1">{course.name}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[#002E5D]">{course.currentGrade}%</p>
                  <Badge className={`${getGradeColor(course.currentGrade)} text-white mt-1 border-0`}>
                    {course.letterGrade}
                  </Badge>
                </div>
              </div>

              <Progress value={course.currentGrade} className="mb-4" />

              <TabsList className="bg-[#f5f5f5]">
                <TabsTrigger value="overview" className="data-[state=active]:bg-[#002E5D] data-[state=active]:text-white">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="assignments" className="data-[state=active]:bg-[#002E5D] data-[state=active]:text-white">
                  Assignments
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-4">
                <div className="space-y-3">
                  {course.breakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-[#f5f5f5] rounded-lg">
                      <div>
                        <p className="text-[#141414]">{item.category}</p>
                        <p className="text-[#666666]">Weight: {item.weight}</p>
                      </div>
                      <p className="text-[#002E5D]">{item.score}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="assignments" className="mt-4">
                <div className="space-y-3">
                  {course.assignments.map((assignment, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-[#f5f5f5] rounded-lg">
                      <div className="flex-1">
                        <p className="text-[#141414]">{assignment.name}</p>
                        <p className="text-[#666666]">Weight: {assignment.weight}</p>
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <p className="text-[#002E5D]">
                          {assignment.score}/{assignment.total}
                        </p>
                        <p className="text-[#666666]">
                          {Math.round((assignment.score / assignment.total) * 100)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        ))}
      </div>

      {/* Grade Scale Reference */}
      <Card className="p-6">
        <h3 className="mb-4">Grade Scale</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="p-3 border border-border rounded-lg">
            <p className="text-[#141414]">A: 93-100%</p>
          </div>
          <div className="p-3 border border-border rounded-lg">
            <p className="text-[#141414]">A-: 90-92%</p>
          </div>
          <div className="p-3 border border-border rounded-lg">
            <p className="text-[#141414]">B+: 87-89%</p>
          </div>
          <div className="p-3 border border-border rounded-lg">
            <p className="text-[#141414]">B: 83-86%</p>
          </div>
          <div className="p-3 border border-border rounded-lg">
            <p className="text-[#141414]">B-: 80-82%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
