import { useEffect, useState } from 'react';
import api from './services/api';

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHello();
  }, []);

  const fetchHello = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/hello');
      setMessage(response.data.message);
    } catch (error) {
      console.error('API 호출 실패:', error);
      setMessage('서버와 연결할 수 없습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          B2B 가공업 매칭 플랫폼
        </h1>

        {loading && <p className="text-gray-600">로딩 중...</p>}

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            <p className="font-bold">백엔드 응답:</p>
            <p>{message}</p>
          </div>
        )}

        <button
          onClick={fetchHello}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          서버에 요청 보내기
        </button>
      </div>
    </div>
  );
}

export default App;