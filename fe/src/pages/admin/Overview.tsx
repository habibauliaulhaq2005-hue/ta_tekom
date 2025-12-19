import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Users, Download, Clock, TrendingUp } from 'lucide-react';
import SidebarAdmin from '../../components/SidebarAdmin';
import { adminAPI, taAPI } from '../../services/api';

interface Statistics {
  totalUsers: number;
  totalPublished: number;
  totalPending: number;
  totalDownloads: number;
}

interface PublishedTA {
  id: number;
  judul: string;
  nama: string;
  downloads: number;
}

interface PendingSubmission {
  id: number;
  judul: string;
  nama: string;
  created_at: string;
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Statistics>({
    totalUsers: 0,
    totalPublished: 0,
    totalPending: 0,
    totalDownloads: 0
  });
  const [mostDownloaded, setMostDownloaded] = useState<PublishedTA[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<PendingSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch statistics
      const statsResponse = await adminAPI.getStatistics();
      if (statsResponse.success) {
        const statistics = statsResponse.data.statistics || statsResponse.data;
        setStats({
          totalUsers: statistics.totalUsers || 0,
          totalPublished: statistics.totalPublished || 0,
          totalPending: statistics.totalPending || 0,
          totalDownloads: statistics.totalDownloads || 0
        });
      }

      // Fetch most downloaded projects
      const taResponse = await taAPI.getAll();
      if (taResponse.success) {
        const sorted = [...taResponse.data.tugasAkhir]
          .sort((a, b) => b.downloads - a.downloads)
          .slice(0, 5);
        setMostDownloaded(sorted);
      }

      // Fetch pending approvals
      const pendingResponse = await adminAPI.getPendingPengajuan();
      if (pendingResponse.success) {
        setPendingApprovals(pendingResponse.data.pengajuan.slice(0, 5));
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Projects',
      value: stats.totalPublished,
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-100',
    },
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      iconBg: 'bg-blue-100',
    },
    {
      label: 'Total Downloads',
      value: stats.totalDownloads,
      icon: Download,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      iconBg: 'bg-purple-100',
    },
    {
      label: 'Pending Approval',
      value: stats.totalPending,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-100',
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <SidebarAdmin />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat data...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAdmin />

      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600">
              Monitor and manage the T-KOM TA platform
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.iconBg} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Content Grid - Side by Side */}
          <div className="grid grid-cols-2 gap-6">
            {/* Most Downloaded Projects */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Most Downloaded Projects</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {mostDownloaded.length > 0 ? (
                  mostDownloaded.map((project, index) => (
                    <div key={project.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-sm font-semibold text-green-700">#{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {project.judul}
                          </h3>
                          <p className="text-xs text-gray-600 mt-1">{project.nama}</p>
                        </div>
                        <div className="flex items-center gap-1 text-green-600">
                          <Download className="w-4 h-4" />
                          <span className="text-sm font-semibold">{project.downloads}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    No published projects yet
                  </div>
                )}
              </div>
            </div>

            {/* Pending Approvals */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Pending Approvals</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {pendingApprovals.length > 0 ? (
                  pendingApprovals.map((submission) => (
                    <div key={submission.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {submission.judul}
                          </h3>
                          <p className="text-xs text-gray-600 mt-1">{submission.nama}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                            Pending
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    No pending approvals
                  </div>
                )}
              </div>
              {pendingApprovals.length > 0 && (
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <Link
                    to="/admin/pengajuan"
                    className="text-sm text-green-800 hover:text-green-900 font-medium"
                  >
                    View all pending approvals →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}