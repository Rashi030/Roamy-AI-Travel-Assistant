const ActivityLog = require('../models/ActivityLog');

class ActivityLogger {
  /**
   * Log an admin activity
   * @param {Object} params - Log parameters
   * @param {number} params.adminId - Admin user ID
   * @param {string} params.adminName - Admin user name
   * @param {string} params.action - Action performed
   * @param {string} params.description - Detailed description
   * @param {string} params.affectedItemType - Type of item affected
   * @param {number} params.affectedItemId - ID of affected item
   * @param {string} params.affectedItemName - Name of affected item
   * @param {Object} params.oldValues - Previous values
   * @param {Object} params.newValues - New values
   * @param {string} params.ipAddress - IP address
   * @param {string} params.userAgent - User agent
   */
  static async logActivity({
    adminId,
    adminName,
    action,
    description,
    affectedItemType = null,
    affectedItemId = null,
    affectedItemName = null,
    oldValues = null,
    newValues = null,
    ipAddress = null,
    userAgent = null
  }) {
    try {
      await ActivityLog.create({
        admin_id: adminId,
        admin_name: adminName,
        action,
        description,
        affected_item_type: affectedItemType,
        affected_item_id: affectedItemId,
        affected_item_name: affectedItemName,
        old_values: oldValues,
        new_values: newValues,
        ip_address: ipAddress,
        user_agent: userAgent
      });
    } catch (error) {
      console.error('Failed to log activity:', error);
      // Don't throw error to avoid breaking the main functionality
    }
  }

  /**
   * Log package-related activities
   */
  static async logPackageActivity(adminId, adminName, action, packageData, oldData = null, req = null) {
    await this.logActivity({
      adminId,
      adminName,
      action: `Package ${action}`,
      description: `${action} package: ${packageData.name}`,
      affectedItemType: 'package',
      affectedItemId: packageData.id,
      affectedItemName: packageData.name,
      oldValues: oldData,
      newValues: packageData,
      ipAddress: req?.ip || req?.connection?.remoteAddress,
      userAgent: req?.get('User-Agent')
    });
  }

  /**
   * Log user-related activities
   */
  static async logUserActivity(adminId, adminName, action, userData, oldData = null, req = null) {
    await this.logActivity({
      adminId,
      adminName,
      action: `User ${action}`,
      description: `${action} user: ${userData.name || userData.email}`,
      affectedItemType: 'user',
      affectedItemId: userData.id,
      affectedItemName: userData.name || userData.email,
      oldValues: oldData,
      newValues: userData,
      ipAddress: req?.ip || req?.connection?.remoteAddress,
      userAgent: req?.get('User-Agent')
    });
  }

  /**
   * Log pricing-related activities
   */
  static async logPricingActivity(adminId, adminName, action, description, details = null, req = null) {
    await this.logActivity({
      adminId,
      adminName,
      action: `Pricing ${action}`,
      description,
      affectedItemType: 'pricing',
      oldValues: details?.oldValues,
      newValues: details?.newValues,
      ipAddress: req?.ip || req?.connection?.remoteAddress,
      userAgent: req?.get('User-Agent')
    });
  }

  /**
   * Log system activities
   */
  static async logSystemActivity(adminId, adminName, action, description, req = null) {
    await this.logActivity({
      adminId,
      adminName,
      action: `System ${action}`,
      description,
      affectedItemType: 'system',
      ipAddress: req?.ip || req?.connection?.remoteAddress,
      userAgent: req?.get('User-Agent')
    });
  }
}

module.exports = ActivityLogger;

