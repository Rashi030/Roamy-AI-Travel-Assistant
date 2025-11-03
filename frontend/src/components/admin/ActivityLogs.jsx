import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiClock, 
  HiUser, 
  HiSearch, 
  HiDownload, 
  HiRefresh,
  HiX,
  HiFilter,
  HiChevronDown,
  HiChevronUp
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';

const ActivityLogs = ({ isOpen, onClose }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    action: '',
    admin: '',
    startDate: '',
    endDate: ''
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalLogs: 0
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchLogs();
      fetchStats();
    }
  }, [isOpen, filters, pagination.currentPage]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const response = await apiService.getActivityLogs(
        pagination.currentPage,
        20,
        filters.search,
        filters.action,
        filters.admin,
        filters.startDate,
        filters.endDate
      );
      
      if (response.success) {
        setLogs(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
      toast.error('Failed to fetch activity logs');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await apiService.getActivityLogStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      action: '',
      admin: '',
      startDate: '',
      endDate: ''
    });
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const handleExport = async () => {
    try {
      await apiService.exportActivityLogs(filters.startDate, filters.endDate);
      toast.success('Activity logs exported successfully!');
    } catch (error) {
      console.error('Error exporting logs:', error);
      toast.error('Failed to export activity logs');
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    
    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  };

  const getActionColor = (action) => {
    if (action.includes('created') || action.includes('Added')) return 'text-green-500';
    if (action.includes('updated') || action.includes('edited')) return 'text-blue-500';
    if (action.includes('deleted') || action.includes('removed')) return 'text-red-500';
    if (action.includes('discount') || action.includes('pricing')) return 'text-yellow-500';
    return 'text-gray-500';
  };

  const getActionIcon = (action) => {
    if (action.includes('created') || action.includes('Added')) return '➕';
    if (action.includes('updated') || action.includes('edited')) return '✏️';
    if (action.includes('deleted') || action.includes('removed')) return '🗑️';
    if (action.includes('discount') || action.includes('pricing')) return '💰';
    return '📝';
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-full w-96 bg-gray-800 dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-700 dark:border-gray-600">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center">
            <HiClock className="w-5 h-5 mr-2 text-blue-400" />
            Activity Logs
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExport}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              title="Export Logs"
            >
              <HiDownload className="w-4 h-4" />
            </button>
            <button
              onClick={fetchLogs}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              title="Refresh"
            >
              <HiRefresh className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            >
              <HiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="bg-gray-700 dark:bg-gray-800 rounded-lg p-2">
              <div className="text-xs text-gray-400">Total Logs</div>
              <div className="text-sm font-bold text-white">{stats.totalLogs}</div>
            </div>
            <div className="bg-gray-700 dark:bg-gray-800 rounded-lg p-2">
              <div className="text-xs text-gray-400">Today</div>
              <div className="text-sm font-bold text-white">{stats.todayLogs}</div>
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-gray-700 dark:border-gray-600">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center justify-between w-full p-2 bg-gray-700 dark:bg-gray-800 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
        >
          <span className="text-sm text-gray-300 flex items-center">
            <HiFilter className="w-4 h-4 mr-2" />
            Filters
          </span>
          {showFilters ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-3 space-y-3"
            >
              <div>
                <input
                  type="text"
                  placeholder="Search logs..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 dark:bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Action"
                  value={filters.action}
                  onChange={(e) => handleFilterChange('action', e.target.value)}
                  className="px-3 py-2 bg-gray-700 dark:bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Admin"
                  value={filters.admin}
                  onChange={(e) => handleFilterChange('admin', e.target.value)}
                  className="px-3 py-2 bg-gray-700 dark:bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  className="px-3 py-2 bg-gray-700 dark:bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  className="px-3 py-2 bg-gray-700 dark:bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={clearFilters}
                className="w-full px-3 py-2 bg-gray-600 dark:bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-500 dark:hover:bg-gray-600 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Logs List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : logs.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <HiClock className="w-12 h-12 text-gray-600 mx-auto mb-2" />
              <p className="text-gray-400">No activity logs found</p>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-700 dark:bg-gray-800 rounded-lg p-3 border border-gray-600 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getActionIcon(log.action)}</span>
                    <span className={`text-sm font-medium ${getActionColor(log.action)}`}>
                      {log.action}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {formatDateTime(log.createdAt)}
                  </span>
                </div>
                
                <p className="text-sm text-gray-300 mb-2">
                  {log.description}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center space-x-1">
                    <HiUser className="w-3 h-3" />
                    <span>{log.admin_name}</span>
                  </div>
                  {log.affected_item_name && (
                    <span className="truncate max-w-32">
                      {log.affected_item_name}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="p-4 border-t border-gray-700 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                disabled={pagination.currentPage === 1}
                className="px-3 py-1 bg-gray-700 dark:bg-gray-800 text-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                disabled={pagination.currentPage === pagination.totalPages}
                className="px-3 py-1 bg-gray-700 dark:bg-gray-800 text-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ActivityLogs;

