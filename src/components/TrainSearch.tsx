import React, { useState } from 'react';
import { Search, ArrowLeftRight, Calendar } from 'lucide-react';
import { SearchParams } from '@/types/train';

interface TrainSearchProps {
  onSearch?: (params: SearchParams) => void;
}

export default function TrainSearch({ onSearch }: TrainSearchProps) {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0],
    trainClass: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchParams.from && searchParams.to) {
      onSearch(searchParams);
    }
  };

  const swapStations = () => {
    setSearchParams(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  return (
    <div className="card p-6 max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Station Selection */}
        <div className="grid md:grid-cols-2 gap-4 relative">
          <div>
            <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-2">
              From
            </label>
            <input
              type="text"
              id="from"
              className="input"
              placeholder="Enter departure station"
              value={searchParams.from}
              onChange={(e) => setSearchParams(prev => ({ ...prev, from: e.target.value }))}
              required
            />
          </div>
          
          {/* Swap Button */}
          <div className="absolute left-1/2 top-8 transform -translate-x-1/2 z-10">
            <button
              type="button"
              onClick={swapStations}
              className="bg-white border-2 border-primary-200 rounded-full p-2 hover:border-primary-400 hover:bg-primary-50 transition-all duration-200"
              title="Swap stations"
            >
              <ArrowLeftRight className="h-4 w-4 text-primary-600" />
            </button>
          </div>

          <div>
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
              To
            </label>
            <input
              type="text"
              id="to"
              className="input"
              placeholder="Enter destination station"
              value={searchParams.to}
              onChange={(e) => setSearchParams(prev => ({ ...prev, to: e.target.value }))}
              required
            />
          </div>
        </div>

        {/* Date and Class Selection */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Journey Date
            </label>
            <div className="relative">
              <input
                type="date"
                id="date"
                className="input pr-10"
                value={searchParams.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSearchParams(prev => ({ ...prev, date: e.target.value }))}
                required
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label htmlFor="trainClass" className="block text-sm font-medium text-gray-700 mb-2">
              Class (Optional)
            </label>
            <select
              id="trainClass"
              className="input"
              value={searchParams.trainClass}
              onChange={(e) => setSearchParams(prev => ({ ...prev, trainClass: e.target.value }))}
            >
              <option value="">All Classes</option>
              <option value="1A">First AC (1A)</option>
              <option value="2A">Second AC (2A)</option>
              <option value="3A">Third AC (3A)</option>
              <option value="SL">Sleeper (SL)</option>
              <option value="CC">AC Chair Car (CC)</option>
              <option value="2S">Second Sitting (2S)</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="btn-primary px-8 py-3 text-base"
            disabled={!searchParams.from || !searchParams.to}
          >
            <Search className="h-5 w-5 mr-2" />
            Search Trains
          </button>
        </div>
      </form>
    </div>
  );
}
