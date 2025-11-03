const express = require('express');
const { Op } = require('sequelize');
const ActivityLog = require('../models/ActivityLog');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect);
router.use(authorize('admin'));

// @desc    Get activity logs with pagination and filtering
// @route   GET /api/admin/activity-logs
// @access  Private/Admin
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 50, 
      search = '', 
      action = '', 
      admin = '', 
      startDate = '', 
      endDate = '' 
    } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { description: { [Op.like]: `%${search}%` } },
        { action: { [Op.like]: `%${search}%` } },
        { affected_item_name: { [Op.like]: `%${search}%` } }
      ];
    }

    if (action) {
      whereClause.action = { [Op.like]: `%${action}%` };
    }

    if (admin) {
      whereClause.admin_name = { [Op.like]: `%${admin}%` };
    }

    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    } else if (startDate) {
      whereClause.createdAt = {
        [Op.gte]: new Date(startDate)
      };
    } else if (endDate) {
      whereClause.createdAt = {
        [Op.lte]: new Date(endDate)
      };
    }

    const { count, rows: logs } = await ActivityLog.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [{
        model: require('../models/User'),
        as: 'admin',
        attributes: ['id', 'name', 'email', 'avatar_url']
      }]
    });

    res.json({
      success: true,
      data: logs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalLogs: count,
        hasNext: offset + parseInt(limit) < count,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get activity logs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching activity logs'
    });
  }
});

// @desc    Get activity log statistics
// @route   GET /api/admin/activity-logs/stats
// @access  Private/Admin
router.get('/stats', async (req, res) => {
  try {
    const totalLogs = await ActivityLog.count();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayLogs = await ActivityLog.count({
      where: {
        createdAt: {
          [Op.gte]: today
        }
      }
    });

    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekLogs = await ActivityLog.count({
      where: {
        createdAt: {
          [Op.gte]: thisWeek
        }
      }
    });

    // Get most active admins
    const activeAdmins = await ActivityLog.findAll({
      attributes: [
        'admin_name',
        [ActivityLog.sequelize.fn('COUNT', ActivityLog.sequelize.col('id')), 'activity_count']
      ],
      group: ['admin_name'],
      order: [[ActivityLog.sequelize.fn('COUNT', ActivityLog.sequelize.col('id')), 'DESC']],
      limit: 5
    });

    // Get most common actions
    const commonActions = await ActivityLog.findAll({
      attributes: [
        'action',
        [ActivityLog.sequelize.fn('COUNT', ActivityLog.sequelize.col('id')), 'action_count']
      ],
      group: ['action'],
      order: [[ActivityLog.sequelize.fn('COUNT', ActivityLog.sequelize.col('id')), 'DESC']],
      limit: 5
    });

    res.json({
      success: true,
      data: {
        totalLogs,
        todayLogs,
        weekLogs,
        activeAdmins,
        commonActions
      }
    });
  } catch (error) {
    console.error('Get activity log stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching activity log statistics'
    });
  }
});

// @desc    Export activity logs as CSV
// @route   GET /api/admin/activity-logs/export
// @access  Private/Admin
router.get('/export', async (req, res) => {
  try {
    const { startDate = '', endDate = '' } = req.query;

    const whereClause = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const logs = await ActivityLog.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      include: [{
        model: require('../models/User'),
        as: 'admin',
        attributes: ['name', 'email']
      }]
    });

    // Convert to CSV
    const csvHeader = 'Date,Time,Admin,Action,Description,Affected Item,Old Values,New Values,IP Address\n';
    const csvRows = logs.map(log => {
      const date = new Date(log.createdAt);
      const dateStr = date.toLocaleDateString('en-GB');
      const timeStr = date.toLocaleTimeString('en-GB');
      
      return [
        dateStr,
        timeStr,
        `"${log.admin_name}"`,
        `"${log.action}"`,
        `"${log.description || ''}"`,
        `"${log.affected_item_name || ''}"`,
        `"${JSON.stringify(log.old_values || {})}"`,
        `"${JSON.stringify(log.new_values || {})}"`,
        `"${log.ip_address || ''}"`
      ].join(',');
    }).join('\n');

    const csvContent = csvHeader + csvRows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=activity_logs.csv');
    res.send(csvContent);
  } catch (error) {
    console.error('Export activity logs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while exporting activity logs'
    });
  }
});

// @desc    Clear old activity logs (older than specified days)
// @route   DELETE /api/admin/activity-logs/cleanup
// @access  Private/Admin
router.delete('/cleanup', async (req, res) => {
  try {
    const { days = 30 } = req.body;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const deletedCount = await ActivityLog.destroy({
      where: {
        createdAt: {
          [Op.lt]: cutoffDate
        }
      }
    });

    res.json({
      success: true,
      message: `Cleaned up ${deletedCount} old activity logs`,
      deletedCount
    });
  } catch (error) {
    console.error('Cleanup activity logs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cleaning up activity logs'
    });
  }
});

module.exports = router;

