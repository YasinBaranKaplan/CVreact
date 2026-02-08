import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cvAPI } from '../services/api';
import { useCVStore } from '../store/cvStore';

export default function Dashboard() {
  const { cvs, setCVs } = useCVStore();

  useEffect(() => {
    const fetchCVs = async () => {
      try {
        const response = await cvAPI.getAll();
        setCVs(response.data);
      } catch (error) {
        console.error('CV listesi yüklenemedi:', error);
      }
    };

    fetchCVs();
  }, [setCVs]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Yüklediğiniz CV'ler ve analiz sonuçları</p>
        </div>

        {cvs.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 mb-4">Henüz CV yüklenmemiş</p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              CV Yükle
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <Link
                key={cv.id}
                to={`/analysis/${cv.id}`}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {cv.fileName}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {new Date(cv.uploadedAt).toLocaleDateString('tr-TR')}
                </p>
                <div className="flex items-center text-indigo-600">
                  <span className="text-sm font-medium">Analizi Görüntüle</span>
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

