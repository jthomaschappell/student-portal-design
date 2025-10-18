import { Bell, User, Search, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Header() {
  return (
    <header className="bg-[#002E5D] text-white border-b border-[#002E5D]">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-white hover:bg-[#0047BA] lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <h1 className="text-white">BYU Student Portal</h1>
          </div>
        </div>
        
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
            <Input 
              placeholder="Search courses, assignments..." 
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-white hover:bg-[#0047BA] relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-[#E61744] rounded-full"></span>
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-[#0047BA]">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
