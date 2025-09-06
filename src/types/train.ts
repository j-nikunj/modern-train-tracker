export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
}

export interface TrainRoute {
  trainNumber: string;
  trainName: string;
  source: Station;
  destination: Station;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  distance: number;
  runningDays: string[];
  classes: TrainClass[];
}

export interface TrainClass {
  classCode: string;
  className: string;
  available: number;
  waiting: number;
  fare: number;
}

export interface TrainStatus {
  trainNumber: string;
  trainName: string;
  currentStation?: Station;
  nextStation?: Station;
  delay: number; // in minutes
  status: 'ON_TIME' | 'DELAYED' | 'CANCELLED' | 'RUNNING' | 'TERMINATED';
  lastUpdated: string;
  estimatedArrival?: string;
}

export interface SearchParams {
  from: string;
  to: string;
  date: string;
  trainClass?: string;
}

export interface PNRStatus {
  pnrNumber: string;
  trainNumber: string;
  trainName: string;
  journeyDate: string;
  boardingStation: Station;
  destinationStation: Station;
  passengers: Passenger[];
  currentStatus: string;
  chartStatus: boolean;
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'M' | 'F' | 'T';
  seatNumber?: string;
  coachPosition?: string;
  currentStatus: 'CNF' | 'WL' | 'RAC' | 'CAN';
}
