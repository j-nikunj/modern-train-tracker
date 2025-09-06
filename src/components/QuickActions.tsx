import React, { useState } from 'react';
import { Ticket, MapPin, Clock, Search } from 'lucide-react';

export default function QuickActions() {
  const [pnrNumber, setPnrNumber] = useState('');
  const [trainNumber, setTrainNumber] = useState('');

  const handlePNRSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (pnrNumber.length === 10) {
      // Handle PNR search
      console.log('Searching PNR:', pnrNumber);
    }
  };

  const handleTrainStatusSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trainNumber) {
      // Handle train status search
      console.log('Searching train status:', trainNumber);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {/* PNR Status Check */}
      <div className="card p-6">
        <div className="flex items-center mb-4">
          <div className="bg-primary-100 rounded-full p-3 mr-4">
            <Ticket className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">PNR Status</h3>
            <p className="text-sm text-gray-600">Check your ticket confirmation status</p>
          </div>
        </div>
        
        <form onSubmit={handlePNRSearch} className="space-y-4">
          <div>
            <label htmlFor="pnr" className="block text-sm font-medium text-gray-700 mb-2">
              PNR Number
            </label>
            <input
              type="text"
              id="pnr"
              className="input"
              placeholder="Enter 10-digit PNR number"
              value={pnrNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                setPnrNumber(value);
              }}
              maxLength={10}
              pattern="[0-9]{10}"
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full"
            disabled={pnrNumber.length !== 10}
          >
            <Search className="h-4 w-4 mr-2" />
            Check Status
          </button>
        </form>
      </div>

      {/* Live Train Status */}
      <div className="card p-6">
        <div className="flex items-center mb-4">
          <div className="bg-success-100 rounded-full p-3 mr-4">
            <MapPin className="h-6 w-6 text-success-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Live Train Status</h3>
            <p className="text-sm text-gray-600">Track real-time train location</p>
          </div>
        </div>
        
        <form onSubmit={handleTrainStatusSearch} className="space-y-4">
          <div>
            <label htmlFor="trainNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Train Number/Name
            </label>
            <input
              type="text"
              id="trainNumber"
              className="input"
              placeholder="e.g., 12345 or Rajdhani Express"
              value={trainNumber}
              onChange={(e) => setTrainNumber(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full"
            disabled={!trainNumber.trim()}
          >
            <Clock className="h-4 w-4 mr-2" />
            Track Train
          </button>
        </form>
      </div>
    </div>
  );
}
