import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

export function Schedule() {
  const schedule = [
    {
      day: "Monday",
      classes: [
        { time: "9:00 AM", duration: "50 min", course: "CS 142", location: "TMCB 1170", color: "bg-[#0047BA]" },
        { time: "11:00 AM", duration: "50 min", course: "MATH 112", location: "ESC 120", color: "bg-[#1FB3D1]" },
      ],
    },
    {
      day: "Tuesday",
      classes: [
        { time: "9:30 AM", duration: "50 min", course: "REL 121", location: "JSB 140", color: "bg-[#FFB700]" },
        { time: "2:00 PM", duration: "75 min", course: "ENGL 316", location: "JFSB 2122", color: "bg-[#10A170]" },
      ],
    },
    {
      day: "Wednesday",
      classes: [
        { time: "9:00 AM", duration: "50 min", course: "CS 142", location: "TMCB 1170", color: "bg-[#0047BA]" },
        { time: "11:00 AM", duration: "50 min", course: "MATH 112", location: "ESC 120", color: "bg-[#1FB3D1]" },
      ],
    },
    {
      day: "Thursday",
      classes: [
        { time: "9:30 AM", duration: "50 min", course: "REL 121", location: "JSB 140", color: "bg-[#FFB700]" },
        { time: "2:00 PM", duration: "75 min", course: "ENGL 316", location: "JFSB 2122", color: "bg-[#10A170]" },
      ],
    },
    {
      day: "Friday",
      classes: [
        { time: "9:00 AM", duration: "50 min", course: "CS 142", location: "TMCB 1170", color: "bg-[#0047BA]" },
        { time: "11:00 AM", duration: "50 min", course: "MATH 112", location: "ESC 120", color: "bg-[#1FB3D1]" },
      ],
    },
  ];

  const timeSlots = [
    "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>Weekly Schedule</h2>
        <p className="text-[#666666] mt-1">Fall 2025 Semester</p>
      </div>

      {/* Desktop Calendar View */}
      <Card className="p-6 hidden lg:block overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-6 gap-4 mb-4">
            <div className="text-[#666666]">Time</div>
            {schedule.map((day) => (
              <div key={day.day} className="text-center">
                <p className="text-[#002E5D]">{day.day}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-6 gap-4 min-h-[80px]">
                <div className="text-[#666666] pt-2">{time}</div>
                {schedule.map((day) => {
                  const classAtTime = day.classes.find(cls => cls.time === time);
                  return (
                    <div key={`${day.day}-${time}`}>
                      {classAtTime && (
                        <div className={`${classAtTime.color} text-white p-3 rounded-lg`}>
                          <p className="text-white mb-1">{classAtTime.course}</p>
                          <p className="text-white/90">{classAtTime.location}</p>
                          <p className="text-white/80 mt-1">{classAtTime.duration}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Mobile List View */}
      <div className="lg:hidden space-y-4">
        {schedule.map((day) => (
          <Card key={day.day} className="p-6">
            <h3 className="text-[#002E5D] mb-4">{day.day}</h3>
            <div className="space-y-3">
              {day.classes.map((cls, index) => (
                <div key={index} className="flex items-start gap-4 p-3 bg-[#f5f5f5] rounded-lg">
                  <div className="flex-shrink-0 w-20">
                    <p className="text-[#002E5D]">{cls.time}</p>
                    <p className="text-[#666666]">{cls.duration}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-3 h-3 rounded-full ${cls.color}`}></div>
                      <p className="text-[#141414]">{cls.course}</p>
                    </div>
                    <p className="text-[#666666]">{cls.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Legend */}
      <Card className="p-6">
        <h3 className="mb-4">Course Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#0047BA]"></div>
            <span className="text-[#141414]">CS 142</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#1FB3D1]"></div>
            <span className="text-[#141414]">MATH 112</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#10A170]"></div>
            <span className="text-[#141414]">ENGL 316</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#FFB700]"></div>
            <span className="text-[#141414]">REL 121</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
