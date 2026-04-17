import { useState } from 'react';

const categories = [
  '全部',
  '工程开发',
  '产品设计',
  '市场营销',
  '运营增长',
  '客户支持',
  '销售业务',
  '人力资源',
  '财务管理',
  '其他',
];

const types = [
  { value: '', label: '全部类型' },
  { value: 'full-time', label: '全职' },
  { value: 'part-time', label: '兼职' },
  { value: 'contract', label: '合同' },
  { value: 'freelance', label: '自由职业' },
  { value: 'internship', label: '实习' },
];

export default function JobFilters({ onFilterChange, initialFilters = {} }) {
  const [search, setSearch] = useState(initialFilters.search || '');
  const [selectedType, setSelectedType] = useState(initialFilters.type || '');
  const [selectedCategory, setSelectedCategory] = useState(initialFilters.category || '');
  const [remoteOnly, setRemoteOnly] = useState(initialFilters.remote !== undefined ? initialFilters.remote : true);

  const handleSearch = () => {
    onFilterChange({
      search: search.trim() || undefined,
      type: selectedType || undefined,
      category: selectedCategory || undefined,
      remote: remoteOnly ? 'true' : undefined,
    });
  };

  const handleReset = () => {
    setSearch('');
    setSelectedType('');
    setSelectedCategory('');
    setRemoteOnly(true);
    onFilterChange({});
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="搜索职位、公司或关键词..."
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          搜索
        </button>

        <button
          onClick={handleReset}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          重置
        </button>
      </div>

      {/* Filter Options */}
      <div className="mt-6 flex flex-col md:flex-row gap-4">
        {/* Type Filter */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">职位类型</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">职位类别</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat === '全部' ? '' : cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Remote Only Toggle */}
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">仅远程职位</span>
          </label>
        </div>
      </div>
    </div>
  );
}
