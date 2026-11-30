import React from 'react';
import { UserRole, Project, PaymentStatus } from '../types';

interface DashboardProps {
  role?: UserRole;
  projects: Project[];
}

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  return (
    <div className="space-y-6">
      {/* Work History / Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {projects.slice(0, 4).map((project) => (
            <div key={project.id} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
              <div className={`mt-1 w-2 h-2 rounded-full ${
                project.status === 'Completed' ? 'bg-green-500' : 
                project.status === 'In Progress' ? 'bg-blue-500' : 'bg-yellow-500'
              }`} />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-semibold text-gray-800">{project.title}</h4>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      project.paymentStatus === PaymentStatus.PAID ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                      {project.paymentStatus === PaymentStatus.PAID ? 'Paid' : 'Unpaid'}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{project.status} • {project.date}</p>
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-sm text-gray-400">No recent activity.</p>}
        </div>
        <button className="w-full mt-6 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
          View All History
        </button>
      </div>
    </div>
  );
};

export default Dashboard;