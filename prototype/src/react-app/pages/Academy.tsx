import { BookOpen, Video, Clock, HelpCircle } from "lucide-react";

import { useState } from "react";

import SystemHelpModal from "../components/SystemHelpModal";



const upcomingEvents = [

  { id: 1, topic: "Bot Optimization Masterclass", time: "Today 3:00 PM UTC", status: "LIVE SOON" },

  { id: 2, topic: "Advanced Marketing Strategies", time: "Tomorrow 2:00 PM UTC", status: "SCHEDULED" },

  { id: 3, topic: "Team Building Workshop", time: "Friday 4:00 PM UTC", status: "SCHEDULED" },

];



const courses = [

  { id: 1, title: "Getting Started with BitNexus", duration: "45 min", level: "Beginner" },

  { id: 2, title: "Social Media Marketing Mastery", duration: "2 hrs", level: "Intermediate" },

  { id: 3, title: "Advanced Bot Configuration", duration: "90 min", level: "Advanced" },

  { id: 4, title: "Building Your Downline", duration: "60 min", level: "Intermediate" },

];



export default function AcademyPage() {

  const [showHelpModal, setShowHelpModal] = useState(false);



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Academy

        </h1>

        <p className="text-gray-400">Learn & Master the System</p>

      </div>



      {/* Live Events Schedule */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl">

        <div className="flex items-center gap-2 mb-4">

          <Video className="w-6 h-6 text-purple-400" />

          <h2 className="text-lg font-bold text-purple-400">Live Events</h2>

        </div>



        <div className="space-y-3">

          {upcomingEvents.map((event) => (

            <div

              key={event.id}

              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30 hover:border-purple-500/30 transition-all"

            >

              <div className="flex items-start justify-between mb-2">

                <div className="flex-1">

                  <h3 className="text-white font-semibold mb-1">{event.topic}</h3>

                  <div className="flex items-center gap-2 text-sm text-gray-400">

                    <Clock className="w-4 h-4" />

                    <span>{event.time}</span>

                  </div>

                </div>

                {event.status === "LIVE SOON" && (

                  <span className="px-2 py-1 bg-red-500/20 rounded text-red-400 text-xs font-semibold animate-pulse">

                    {event.status}

                  </span>

                )}

              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-2 rounded-lg transition-all text-sm mt-3">

                Join Zoom Room

              </button>

            </div>

          ))}

        </div>

      </div>



      {/* Course Library */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <div className="flex items-center gap-2">

            <BookOpen className="w-6 h-6 text-cyan-400" />

            <h2 className="text-lg font-bold text-cyan-400">Course Library</h2>

          </div>

          <button className="text-cyan-400 text-sm hover:underline">View All</button>

        </div>



        <div className="space-y-3">

          {courses.map((course) => (

            <div

              key={course.id}

              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all"

            >

              <div className="flex items-start justify-between mb-2">

                <h3 className="text-white font-semibold flex-1">{course.title}</h3>

                <span className={`px-2 py-1 rounded text-xs font-semibold ${

                  course.level === "Beginner" ? "bg-green-500/20 text-green-400" :

                  course.level === "Intermediate" ? "bg-yellow-500/20 text-yellow-400" :

                  "bg-red-500/20 text-red-400"

                }`}>

                  {course.level}

                </span>

              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">

                <Clock className="w-4 h-4" />

                <span>{course.duration}</span>

              </div>

            </div>

          ))}

        </div>



        <button className="w-full bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all mt-4">

          Browse All Courses

        </button>

      </div>



      {/* Help Button */}

      <button 

        onClick={() => setShowHelpModal(true)}

        className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"

      >

        <HelpCircle className="w-5 h-5" />

        <span>How-To Guide</span>

      </button>



      {/* System Help Modal */}

      <SystemHelpModal 

        isOpen={showHelpModal}

        onClose={() => setShowHelpModal(false)}

      />

    </div>

  );

}

