// DesignDetail.js
import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

function EvaluationDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const item = location.state?.item;

  // If no item data, show error
  if (!item) {
    return (
      <div className="p-6 max-w-2xl mx-auto font-sans">
        <button
          onClick={() => navigate('/')}
          className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
        >
          ← Back
        </button>
        <div className="bg-red-50 border border-red-200 rounded p-4">
          <p className="text-red-700">Can not get data. Please go back and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <button
        onClick={() => navigate('/')}
        className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
      >
        ← Back
      </button>

      <div className="bg-white border rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {item.name}
          </h1>
          <span className="inline-block px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800">
            ID: {item.id}
          </span>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-600 bg-gray-50 p-4 rounded">
              {item.description || 'No description available'}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Document</h3>
            <div className="bg-gray-50 p-4 rounded">
              <a className="text-gray-600">
                {item.document || 'No link available'}
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Evaluation</h3>
            <div className="bg-gray-50 p-4 rounded">
              <p className="text-sm text-gray-600 overflow-auto">
                {item.result}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EvaluationDetail;