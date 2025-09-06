import React from 'react';
import Head from 'next/head';
import { Train, Search, MapPin, Clock } from 'lucide-react';
import TrainSearch from '@/components/TrainSearch';
import QuickActions from '@/components/QuickActions';

export default function Home() {
  return (
    <>
      <Head>
        <title>Modern Train Tracker</title>
        <meta
          name="description"
          content="Track trains, check PNR status, and find train routes with a modern, clean interface"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-2">
                <Train className="h-8 w-8 text-primary-600" />
                <h1 className="text-xl font-bold text-gray-900">
                  Modern Train Tracker
                </h1>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a
                  href="#search"
                  className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                >
                  Search Trains
                </a>
                <a
                  href="#pnr"
                  className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                >
                  PNR Status
                </a>
                <a
                  href="#live"
                  className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                >
                  Live Status
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Train, Track Your Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get real-time train information, check PNR status, and plan your
              journey with our modern, intuitive interface.
            </p>
          </div>

          {/* Search Section */}
          <div id="search" className="mb-16">
            <TrainSearch />
          </div>

          {/* Quick Actions */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
              Quick Actions
            </h3>
            <QuickActions />
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Smart Search
              </h3>
              <p className="text-gray-600">
                Find trains between any two stations with advanced filtering
                options.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-success-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Live Tracking
              </h3>
              <p className="text-gray-600">
                Get real-time updates on train locations and estimated arrival
                times.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-warning-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Clock className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                PNR Status
              </h3>
              <p className="text-gray-600">
                Check your ticket status and get instant updates on seat
                confirmation.
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-600">
              <p>&copy; 2024 Modern Train Tracker. Built with modern web technologies.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
