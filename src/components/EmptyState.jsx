import React from 'react';
import { Search } from 'lucide-react';

export const EmptyState = ({ message, description }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center">
      <div className="flex justify-center mb-4">
        <Search className="w-12 h-12 text-slate-400" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{message}</h3>
      {description && (
        <p className="text-slate-400">{description}</p>
      )}
    </div>
  );
};