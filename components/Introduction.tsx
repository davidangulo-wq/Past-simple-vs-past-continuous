import React from 'react';
import { ArrowRight, Clock, PlayCircle, CheckCircle2, AlertCircle } from 'lucide-react';

interface IntroductionProps {
  onStart: () => void;
}

const Introduction: React.FC<IntroductionProps> = ({ onStart }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-in fade-in zoom-in duration-500">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-center text-white">
          <h1 className="text-4xl font-extrabold mb-4">Past Simple vs Past Continuous</h1>
          <p className="text-indigo-100 text-lg">Master the timeline of the past!</p>
        </div>

        <div className="p-8 grid md:grid-cols-2 gap-8">
          {/* Past Simple Section */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-blue-900">Past Simple</h2>
            </div>
            <p className="text-blue-800 font-medium mb-4">Completed actions in the past.</p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>For finished actions at a specific time. <br/><em>"I <strong>watched</strong> TV yesterday."</em></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>For a sequence of events. <br/><em>"He <strong>arrived</strong>, <strong>sat</strong> down, and <strong>ordered</strong>."</em></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>Keywords: <strong>yesterday, last week, ago, in 1990</strong>.</span>
              </li>
            </ul>
          </div>

          {/* Past Continuous Section */}
          <div className="bg-purple-50 rounded-xl p-6 border border-purple-100">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-8 h-8 text-purple-600" />
              <h2 className="text-2xl font-bold text-purple-900">Past Continuous</h2>
            </div>
            <p className="text-purple-800 font-medium mb-4">Actions in progress in the past.</p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                <span>For an action happening at a specific moment. <br/><em>"At 8pm I <strong>was studying</strong>."</em></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                <span>For an interrupted action (with 'when'). <br/><em>"I <strong>was sleeping</strong> when you called."</em></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                <span>Keywords: <strong>while, as, at that moment</strong>.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="px-8 pb-8">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r mb-8">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
              <div>
                <h3 className="font-bold text-yellow-800">Quick Tip!</h3>
                <p className="text-yellow-700 text-sm">
                  Often they go together: <strong>Long Action (Continuous)</strong> interrupted by <strong>Short Action (Simple)</strong>.
                  <br/>
                  Example: <em>"While I <strong>was walking</strong>, I <strong>saw</strong> a bird."</em>
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={onStart}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-[1.01] flex items-center justify-center gap-3 text-lg"
          >
            <PlayCircle className="w-6 h-6" />
            Start Activity (20 Questions)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Introduction;