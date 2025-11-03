import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiPlus, 
  HiTrash, 
  HiX, 
  HiFilter, 
  HiDownload, 
  HiCalendar,
  HiLocationMarker,
  HiCurrencyRupee,
  HiTag,
  HiDocumentText,
  HiPencil
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';

const ExpenseTracker = ({ isOpen, onClose }) => {
  // State for form inputs
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food & Dining',
    description: '',
    location: '',
    date: new Date().toLocaleDateString('en-GB')
  });

  // State for expenses list
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  
  // State for filters
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDateRange, setFilterDateRange] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Categories for dropdown
  const categories = [
    'Food & Dining',
    'Travel & Transport',
    'Shopping',
    'Bills & Utilities',
    'Entertainment',
    'Healthcare',
    'Education',
    'Others'
  ];

  // Load expenses from API on component mount
  useEffect(() => {
    loadExpenses();
  }, []);

  // Load expenses from API
  const loadExpenses = async () => {
    try {
      const response = await apiService.getExpenses();
      if (response.success) {
        setExpenses(response.data.expenses || []);
        setFilteredExpenses(response.data.expenses || []);
      }
    } catch (error) {
      console.error('Error loading expenses:', error);
      toast.error('Failed to load expenses');
    }
  };

  // Apply filters
  useEffect(() => {
    let filtered = [...expenses];

    // Filter by category
    if (filterCategory !== 'All') {
      filtered = filtered.filter(expense => expense.category === filterCategory);
    }

    // Filter by date range
    if (filterDateRange !== 'All') {
      const today = new Date();
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();

      filtered = filtered.filter(expense => {
        const expenseDate = new Date(expense.date.split('-').reverse().join('-'));
        const expenseMonth = expenseDate.getMonth();
        const expenseYear = expenseDate.getFullYear();

        switch (filterDateRange) {
          case 'This Month':
            return expenseMonth === currentMonth && expenseYear === currentYear;
          case 'Last Month':
            const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
            const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
            return expenseMonth === lastMonth && expenseYear === lastMonthYear;
          case 'This Year':
            return expenseYear === currentYear;
          default:
            return true;
        }
      });
    }

    setFilteredExpenses(filtered);
  }, [expenses, filterCategory, filterDateRange]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle adding new expense
  const handleAddExpense = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.amount || formData.amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (!formData.description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    try {
      const expenseData = {
        amount: parseFloat(formData.amount),
        category: formData.category.toLowerCase().replace(' & ', '_').replace(' ', '_'),
        description: formData.description.trim(),
        location: formData.location.trim(),
        date: formData.date,
        paymentMethod: 'card',
        tags: null,
        isReimbursable: false
      };

      const response = await apiService.addExpense(expenseData);
      if (response.success) {
        // Reload expenses from API
        await loadExpenses();
        
        // Reset form
        setFormData({
          amount: '',
          category: 'Food & Dining',
          description: '',
          location: '',
          date: new Date().toLocaleDateString('en-GB')
        });

        toast.success('Expense added successfully!');
      } else {
        toast.error(response.message || 'Failed to add expense');
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      toast.error('Failed to add expense');
    }
  };

  // Handle deleting expense
  const handleDeleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        const response = await apiService.deleteExpense(id);
        if (response.success) {
          await loadExpenses(); // Reload expenses from API
          toast.success('Expense deleted successfully!');
        } else {
          toast.error(response.message || 'Failed to delete expense');
        }
      } catch (error) {
        console.error('Error deleting expense:', error);
        toast.error('Failed to delete expense');
      }
    }
  };

  // Handle cancel/reset form
  const handleCancel = () => {
    setFormData({
      amount: '',
      category: 'Food & Dining',
      description: '',
      location: '',
      date: new Date().toLocaleDateString('en-GB')
    });
    toast.info('Form reset');
  };

  // Calculate total amount
  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + (parseFloat(expense.amount) || 0), 0);

  // Export to CSV using API
  const handleExportCSV = async () => {
    try {
      const filters = {
        category: filterCategory !== 'All' ? filterCategory.toLowerCase().replace(' & ', '_').replace(' ', '_') : undefined
      };
      
      await apiService.exportExpenses(filters);
      toast.success('Expenses exported to CSV!');
    } catch (error) {
      console.error('Error exporting expenses:', error);
      toast.error('Failed to export expenses');
    }
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'Food & Dining': '🍽️',
      'Travel & Transport': '🚗',
      'Shopping': '🛍️',
      'Bills & Utilities': '💡',
      'Entertainment': '🎬',
      'Healthcare': '🏥',
      'Education': '📚',
      'Others': '📦'
    };
    return icons[category] || '📦';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gray-900 rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Expense Tracker</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200"
          >
            <HiX className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Add Expense Form */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Add New Expense</h3>
            
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <HiCurrencyRupee className="inline w-4 h-4 mr-1" />
                    Amount
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <HiTag className="inline w-4 h-4 mr-1" />
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {getCategoryIcon(category)} {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <HiDocumentText className="inline w-4 h-4 mr-1" />
                    Description
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="What was this expense for?"
                    className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <HiLocationMarker className="inline w-4 h-4 mr-1" />
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Where did you spend?"
                    className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Date */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <HiCalendar className="inline w-4 h-4 mr-1" />
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4">
                <button
                  type="submit"
                  className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                  <HiPlus className="w-4 h-4 mr-2" />
                  Add Expense
                </button>
                
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Filters and Export */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <HiFilter className="w-4 h-4 mr-2" />
                Filters
              </button>
              
              {showFilters && (
                <div className="flex items-center space-x-2">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                  >
                    <option value="All">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  
                  <select
                    value={filterDateRange}
                    onChange={(e) => setFilterDateRange(e.target.value)}
                    className="px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                  >
                    <option value="All">All Time</option>
                    <option value="This Month">This Month</option>
                    <option value="Last Month">Last Month</option>
                    <option value="This Year">This Year</option>
                  </select>
                </div>
              )}
            </div>

            <button
              onClick={handleExportCSV}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
            >
              <HiDownload className="w-4 h-4 mr-2" />
              Export CSV
            </button>
          </div>

          {/* Expenses List */}
          <div className="bg-gray-800 rounded-lg overflow-hidden">
            {filteredExpenses.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <HiDocumentText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No expenses recorded yet.</p>
                <p className="text-sm">Add your first expense to get started!</p>
              </div>
            ) : (
              <>
                {/* Table Header */}
                <div className="bg-gray-700 px-6 py-3">
                  <div className="grid grid-cols-6 gap-4 text-sm font-medium text-gray-300">
                    <div>Amount</div>
                    <div>Category</div>
                    <div>Description</div>
                    <div>Location</div>
                    <div>Date</div>
                    <div>Action</div>
                  </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-700">
                  <AnimatePresence>
                    {filteredExpenses.map((expense) => (
                      <motion.div
                        key={expense.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="px-6 py-4 hover:bg-gray-750 transition-colors duration-200"
                      >
                        <div className="grid grid-cols-6 gap-4 items-center">
                          <div className="text-green-400 font-semibold">
                            ₹{(parseFloat(expense.amount) || 0).toFixed(2)}
                          </div>
                          <div className="flex items-center">
                            <span className="mr-2">{getCategoryIcon(expense.category)}</span>
                            <span className="text-gray-300">{expense.category}</span>
                          </div>
                          <div className="text-gray-300">{expense.description}</div>
                          <div className="text-gray-400">{expense.location || '-'}</div>
                          <div className="text-gray-400">{expense.date}</div>
                          <div>
                            <button
                              onClick={() => handleDeleteExpense(expense.id)}
                              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                            >
                              <HiTrash className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>

          {/* Total Amount */}
          {filteredExpenses.length > 0 && (
            <div className="mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <HiCurrencyRupee className="w-6 h-6 text-green-400 mr-2" />
                  <span className="text-lg font-semibold text-green-400">Total Spent:</span>
                </div>
                <span className="text-2xl font-bold text-green-400">
                  ₹{totalAmount.toFixed(2)}
                </span>
              </div>
              <p className="text-sm text-gray-400 mt-1">
                {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''} 
                {filterCategory !== 'All' && ` in ${filterCategory}`}
                {filterDateRange !== 'All' && ` (${filterDateRange})`}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ExpenseTracker;




