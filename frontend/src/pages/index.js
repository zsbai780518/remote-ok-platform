import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import JobCard from '@/components/JobCard';
import JobFilters from '@/components/JobFilters';
import { jobsAPI } from '@/utils/api';

export default function Home() {
  const router = useRouter();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 0 });
  const [filters, setFilters] = useState({});

  // 从 URL 查询参数初始化筛选条件
  useEffect(() => {
    const { type, category, search, remote } = router.query;
    if (type || category || search) {
      setFilters({
        type: type || undefined,
        category: category || undefined,
        search: search || undefined,
        remote: remote || undefined,
      });
    }
  }, [router.query]);

  // 加载职位列表
  const loadJobs = async (page = 1, currentFilters = filters) => {
    setLoading(true);
    try {
      const response = await jobsAPI.getList({
        page,
        limit: 20,
        ...currentFilters,
      });

      if (response.data.success) {
        setJobs(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      console.error('加载职位失败:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs(1, filters);
  }, [filters]);

  // 处理筛选变化
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 }));

    // 更新 URL
    const query = {};
    if (newFilters.search) query.search = newFilters.search;
    if (newFilters.type) query.type = newFilters.type;
    if (newFilters.category) query.category = newFilters.category;
    if (newFilters.remote) query.remote = newFilters.remote;
    router.push({ pathname: '/', query }, undefined, { shallow: true });
  };

  // 处理分页
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    loadJobs(newPage);
    setPagination((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          找到你的 <span className="text-green-500">远程工作</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          全球最好的远程工作机会，随时随地开始你的数字游民生活
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <JobFilters onFilterChange={handleFilterChange} initialFilters={filters} />
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-gray-600">
          找到 <span className="font-semibold text-gray-900">{pagination.total}</span> 个职位
        </p>
      </div>

      {/* Job List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-lg" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                  <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 rounded-full w-20" />
                    <div className="h-6 bg-gray-200 rounded-full w-24" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : jobs.length > 0 ? (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">没有找到匹配的职位</h3>
          <p className="text-gray-600">试试调整筛选条件或搜索关键词</p>
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="mt-8 flex justify-center items-center gap-2">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            ← 上一页
          </button>

          <span className="px-4 py-2 text-gray-600">
            {pagination.page} / {pagination.pages}
          </span>

          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            下一页 →
          </button>
        </div>
      )}
    </div>
  );
}
