import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { cvAPI } from '../services/api';
import { useCVStore } from '../store/cvStore';

export default function Home() {
  const navigate = useNavigate();
  const { addCV } = useCVStore();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await cvAPI.upload(formData);
      addCV(response.data);
      navigate(`/analysis/${response.data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'CV yükleme başarısız oldu');
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          AI Destekli CV Analiz Aracı
        </h1>
        <p className="text-gray-600 mb-8">
          CV'nizi yükleyin ve AI ile güçlü/zayıf yönlerinizi keşfedin
        </p>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-300 hover:border-indigo-400'
          }`}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
              <p className="text-gray-600">Yükleniyor...</p>
            </div>
          ) : (
            <>
              <svg
                className="mx-auto h-12 w-12 text-gray-400 mb-4"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-lg text-gray-700 mb-2">
                {isDragActive
                  ? 'Dosyayı buraya bırakın'
                  : 'CV dosyanızı sürükleyip bırakın veya tıklayın'}
              </p>
              <p className="text-sm text-gray-500">
                PDF veya DOCX formatında (Max 10MB)
              </p>
            </>
          )}
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600 mb-2">1</div>
            <h3 className="font-semibold mb-1">CV Yükle</h3>
            <p className="text-sm text-gray-600">PDF veya DOCX formatında</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600 mb-2">2</div>
            <h3 className="font-semibold mb-1">AI Analiz</h3>
            <p className="text-sm text-gray-600">Otomatik analiz yapılır</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600 mb-2">3</div>
            <h3 className="font-semibold mb-1">Sonuçları Gör</h3>
            <p className="text-sm text-gray-600">Detaylı rapor alın</p>
          </div>
        </div>
      </div>
    </div>
  );
}

