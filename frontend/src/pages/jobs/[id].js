import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { jobsAPI } from '@/utils/api';

const typeLabels = {
  'full-time': '全职',
  'part-time': '兼职',
  'contract': '合同',
  'freelance': '自由职业',
  'internship': '实习',
};

export default function JobDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const loadJob = async () => {
      setLoading(true);
      try {
        const response = await jobsAPI.getById(id);
        if (response.data.success) {
          setJob(response.data.data);
        }
      } catch (err) {
        setError('职位不存在或已下架');
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const formatSalary = (min, max, currency) => {
    if (!min && !max) return '面议';
    const symbol = currency === 'USD' ? '$' : currency === 'CNY' ? '¥' : currency;
    if (min && max) return `${symbol}${min.toLocaleString()} - ${symbol}${max.toLocaleString()}`;
    if (min) return `${symbol}${min.toLocaleString()}+`;
    return `≤${symbol}${max.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
          <div className="h-5 bg-gray-200 rounded w-1/3 mb-8" />
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{error || '职位不存在'}</h2>
        <Link href="/" className="text-blue-600 hover:text-blue-700">
          ← 返回首页
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-600">首页</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{job.title}</span>
      </nav>

      {/* Job Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-gray-600">
                {job.company?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{job.title}</h1>
              <p className="text-lg text-gray-600 mt-1">{job.company}</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">
              {formatSalary(job.salary_min, job.salary_max, job.salary_currency)}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              发布于 {formatDate(job.published_at || job.created_at)}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200">
          {job.type && (
            <span className={`px-3 py-1 rounded-full text-sm font-medium type-${job.type}`}>
              {typeLabels[job.type] || job.type}
            </span>
          )}
          {job.category && (
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
              {job.category}
            </span>
          )}
          {job.is_remote && (
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
              🌍 远程工作
            </span>
          )}
          {job.location && (
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
              📍 {job.location}
            </span>
          )}
        </div>

        {/* Apply Button */}
        <div className="mt-6 flex gap-4">
          {job.apply_url && (
            <a
              href={job.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
            >
              立即申请
            </a>
          )}
          {job.apply_email && (
            <a
              href={`mailto:${job.apply_email}`}
              className="flex-1 md:flex-none px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-center font-medium"
            >
              发送邮件
            </a>
          )}
        </div>
      </div>

      {/* Job Description */}
      {job.description && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">职位描述</h2>
          <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
            {job.description}
          </div>
        </div>
      )}

      {/* Requirements */}
      {job.requirements && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">职位要求</h2>
          <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
            {job.requirements}
          </div>
        </div>
      )}

      {/* Benefits */}
      {job.benefits && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">福利待遇</h2>
          <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
            {job.benefits}
          </div>
        </div>
      )}

      {/* Back Link */}
      <div className="mt-8">
        <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
          ← 返回职位列表
        </Link>
      </div>
    </div>
  );
}
