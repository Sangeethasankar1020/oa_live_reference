import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, Star, CheckCircle } from 'lucide-react';

const WebinarDetail: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link 
          to="/webinars" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Webinars
        </Link>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Webinar Details - ID: {id}
          </h1>
          <p className="text-gray-600">
            This is a placeholder for detailed webinar information. 
            In a full implementation, this would fetch and display specific webinar details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebinarDetail;