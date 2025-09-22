import React from 'react';

export const TableSkeleton = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="bg-slate-800/50 rounded-xl p-4 animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-slate-700 rounded-full" />
            <div className="w-12 h-12 bg-slate-700 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-700 rounded w-32" />
              <div className="h-3 bg-slate-700 rounded w-16" />
            </div>
            <div className="space-y-2 text-right">
              <div className="h-4 bg-slate-700 rounded w-24" />
              <div className="h-3 bg-slate-700 rounded w-16 ml-auto" />
            </div>
            <div className="space-y-2 text-right">
              <div className="h-4 bg-slate-700 rounded w-20" />
            </div>
            <div className="space-y-2 text-right">
              <div className="h-4 bg-slate-700 rounded w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 animate-pulse">
      <div className="h-6 bg-slate-700 rounded w-32 mb-4" />
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-slate-700 rounded-full" />
            <div className="flex-1">
              <div className="h-4 bg-slate-700 rounded w-20 mb-1" />
              <div className="h-3 bg-slate-700 rounded w-12" />
            </div>
            <div className="text-right">
              <div className="h-4 bg-slate-700 rounded w-16 mb-1" />
              <div className="h-3 bg-slate-700 rounded w-10 ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};