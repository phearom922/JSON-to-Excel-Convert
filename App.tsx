
import React, { useState } from 'react';
import { SceneObject } from './types';
import { convertJsonToExcel } from './services/excelService';

const App: React.FC = () => {
  const [jsonData, setJsonData] = useState<SceneObject[] | null>(null);
  const [epNumber, setEpNumber] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        const parsed = JSON.parse(result);
        
        if (Array.isArray(parsed)) {
          setJsonData(parsed);
        } else if (typeof parsed === 'object' && parsed !== null) {
          setJsonData([parsed]);
        } else {
          setError("ទម្រង់ JSON មិនត្រឹមត្រូវ។ រំពឹងទុកជា Array ឬ Object។");
        }
      } catch (err) {
        setError("កំហុសក្នុងការអានឯកសារ JSON។ សូមពិនិត្យមើលថាតើវាជា JSON ត្រឹមត្រូវដែរឬទេ។");
        console.error(err);
      }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    if (jsonData) {
      convertJsonToExcel(jsonData, epNumber);
    }
  };

  const clearData = () => {
    setJsonData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-2">
            កម្មវិធីបម្លែង <span className="text-indigo-600">JSON ទៅជា Excel</span>
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            បញ្ចូលឯកសារ JSON នៃឈុតឆាករបស់អ្នក ហើយបម្លែងវាទៅជាតារាង Excel សម្រាប់ផលិតកម្ម។
          </p>
          <div className="mt-4 inline-block px-4 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold border border-indigo-100">
            Powered by <span className="text-indigo-900">PHEAROM</span>
          </div>
        </div>

        {/* Upload & Config Area */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 transition-all">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-1">
              <label htmlFor="ep-number" className="block text-sm font-semibold text-gray-700 mb-2">
                លេខភាគ (EP)
              </label>
              <input
                type="number"
                id="ep-number"
                value={epNumber}
                onChange={(e) => setEpNumber(parseInt(e.target.value) || 0)}
                className="block w-full px-4 py-3 rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-lg border bg-gray-50"
              />
            </div>
            
            <div className="md:col-span-2 flex flex-col justify-end">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                បញ្ចូលឯកសារ JSON
              </label>
              <div 
                className={`relative border-2 border-dashed rounded-xl p-4 transition-colors ${
                  isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
                }`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files[0];
                  if (file) processFile(file);
                }}
              >
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex items-center justify-center space-x-2 text-gray-500">
                  <svg className="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="font-medium">ចុចដើម្បីបញ្ចូល ឬ អូសឯកសារដាក់ទីនេះ</span>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg flex items-center">
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {jsonData && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-800">
                  បានបញ្ចូល៖ <span className="text-indigo-600">{jsonData.length} ឈុតឆាក</span>
                </h3>
                <div className="flex space-x-3">
                  <button
                    onClick={clearData}
                    className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    សម្អាត
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-200 transition-all flex items-center"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    ទាញយក Excel
                  </button>
                </div>
              </div>

              {/* Preview Table */}
              <div className="overflow-hidden border border-gray-200 rounded-xl shadow-inner">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ep</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">scenes</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">prompt (JSON Object)</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {jsonData.slice(0, 10).map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{epNumber}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            scenes-{String(index + 1).padStart(2, '0')}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-400 font-mono truncate max-w-xs">
                            {JSON.stringify(item)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                              រង់ចាំ
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
             <span className="text-4xl font-black rotate-12 inline-block">PHEAROM</span>
          </div>
          <div className="mb-4 md:mb-0 relative z-10">
            <h4 className="text-lg font-bold">របៀបប្រើប្រាស់</h4>
            <p className="text-indigo-200 text-sm max-w-md mt-2">
              កម្មវិធីនេះនឹងបម្លែងទិន្នន័យ JSON ទៅតាមជួរឈរ Excel នីមួយៗ។ រាល់ទិន្នន័យដើមនឹងត្រូវបានបញ្ចូលទៅក្នុងជួរឈរ <code className="bg-indigo-800 px-1 rounded">prompt</code> ដើម្បីងាយស្រួលប្រើប្រាស់បន្ត។
            </p>
            <div className="mt-4 text-xs font-medium text-indigo-300 italic">
              Developed & Powered by PHEAROM
            </div>
          </div>
          <div className="flex space-x-4 relative z-10">
            <div className="text-center p-3 bg-indigo-800 rounded-xl w-24 border border-indigo-700">
              <div className="text-2xl font-bold">១</div>
              <div className="text-[10px] uppercase tracking-wider text-indigo-300">បញ្ចូល</div>
            </div>
            <div className="text-center p-3 bg-indigo-800 rounded-xl w-24 border border-indigo-700">
              <div className="text-2xl font-bold">២</div>
              <div className="text-[10px] uppercase tracking-wider text-indigo-300">ទម្រង់</div>
            </div>
            <div className="text-center p-3 bg-indigo-800 rounded-xl w-24 border border-indigo-700">
              <div className="text-2xl font-bold">៣</div>
              <div className="text-[10px] uppercase tracking-wider text-indigo-300">EXCEL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
