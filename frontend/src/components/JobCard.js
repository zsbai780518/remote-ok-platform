import Link from 'next/link';

const typeLabels = {
  'full-time': '全职',
  'part-time': '兼职',
  'contract': '合同',
  'freelance': '自由职业',
  'internship': '实习',
};

export default function JobCard({ job }) {
  const formatSalary = (min, max, currency) => {
    if (!min && !max) return '面议';
    const symbol = currency === 'USD' ? '$' : currency === 'CNY' ? '¥' : currency;
    if (min && max) return `${symbol}${min.toLocaleString()} - ${symbol}${max.toLocaleString()}`;
    if (min) return `${symbol}${min.toLocaleString()}+`;
    return `≤${symbol}${max.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60));

    if (diff < 1) return '刚刚';
    if (diff < 24) return `${diff} 小时前`;
    if (diff < 168) return `${Math.floor(diff / 24)} 天前`;
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <Link href={`/jobs/${job.id}`} className="block">
      <article className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          {/* Left: Job Info */}
          <div className="flex-1">
            <div className="flex items-start gap-4">
              {/* Company Logo Placeholder */}
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-gray-600">
                  {job.company?.charAt(0).toUpperCase()}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors truncate">
                  {job.title}
                </h3>
                <p className="text-gray-600 mt-1">{job.company}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {job.type && (
                    <span className={`px-3 py-1 rounded-full text-xs font-medium type-${job.type}`}>
                      {typeLabels[job.type] || job.type}
                    </span>
                  )}
                  {job.category && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {job.category}
                    </span>
                  )}
                  {job.is_remote && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      🌍 远程
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Salary & Date */}
          <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 md:ml-6 md:pl-6 md:border-l md:border-gray-200">
            <span className="text-sm font-medium text-gray-900">
              {formatSalary(job.salary_min, job.salary_max, job.salary_currency)}
            </span>
            <span className="text-xs text-gray-500">
              {formatDate(job.published_at || job.created_at)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
