import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { analysisAPI, cvAPI } from '../services/api';
import { useAnalysisStore } from '../store/analysisStore';
import { useCVStore } from '../store/cvStore';
import { Analysis as AnalysisType } from '../types';

export default function Analysis() {
  const { cvId } = useParams<{ cvId: string }>();
  const { analysis, setAnalysis } = useAnalysisStore();
  const { currentCV, setCurrentCV } = useCVStore();
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!cvId) return;

      try {
        // Fetch CV details
        const cvResponse = await cvAPI.getById(cvId);
        setCurrentCV(cvResponse.data);

        // Try to fetch existing analysis
        try {
          const analysisResponse = await analysisAPI.getByCvId(cvId);
          setAnalysis(analysisResponse.data);
        } catch {
          // No analysis yet, will need to create one
        }
      } catch (error) {
        console.error('Veri yüklenemedi:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [cvId, setCurrentCV, setAnalysis]);

  const handleAnalyze = async () => {
    if (!cvId) return;

    setAnalyzing(true);
    try {
      const response = await analysisAPI.analyze(cvId);
      setAnalysis(response.data);
    } catch (error) {
      console.error('Analiz başarısız:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            to="/dashboard"
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block"
          >
            ← Dashboard'a Dön
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            CV Analiz Sonuçları
          </h1>
          {currentCV && (
            <p className="text-gray-600">{currentCV.fileName}</p>
          )}
        </div>

        {!analysis ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 mb-6">
              Bu CV için henüz analiz yapılmamış
            </p>
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {analyzing ? 'Analiz yapılıyor...' : 'Analiz Başlat'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Strengths */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Güçlü Yönler
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analysis.strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="p-3 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <p className="text-gray-800">{strength}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Geliştirilmesi Gereken Yönler
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analysis.weaknesses.map((weakness, index) => (
                  <div
                    key={index}
                    className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
                  >
                    <p className="text-gray-800">{weakness}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Tespit Edilen Beceriler
              </h2>
              <div className="flex flex-wrap gap-2">
                {analysis.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Deneyim
                </h3>
                <p className="text-2xl font-bold text-indigo-600">
                  {analysis.experience} Yıl
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Eğitim
                </h3>
                <ul className="space-y-2">
                  {analysis.education.map((edu, index) => (
                    <li key={index} className="text-gray-700">
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

