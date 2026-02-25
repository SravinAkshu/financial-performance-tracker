import "../styles/ExpenseChart.css";
import { useState } from "react";

export default function ExpenseChart({ expenses }) {
  const [activeChart, setActiveChart] = useState("monthly");

  // Monthly data
  const getMonthlyData = () => {
    const monthlyExpenses = {};
    const last12Months = {};
    
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      last12Months[key] = 0;
    }

    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      if (key in last12Months) {
        last12Months[key] += expense.amount;
      }
    });

    return Object.entries(last12Months).map(([month, amount]) => ({ 
      month, 
      amount: parseFloat(amount.toFixed(2)) 
    }));
  };

  // Weekly data
  const getWeeklyData = () => {
    const weeklyExpenses = {};
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toLocaleDateString('en-US', { weekday: 'short' });
      weeklyExpenses[key] = 0;
    }

    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const today = new Date();
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      
      if (date >= weekAgo && date <= today) {
        const key = date.toLocaleDateString('en-US', { weekday: 'short' });
        if (key in weeklyExpenses) {
          weeklyExpenses[key] += expense.amount;
        }
      }
    });

    return Object.entries(weeklyExpenses).map(([day, amount]) => ({ 
      day, 
      amount: parseFloat(amount.toFixed(2)) 
    }));
  };

  // Category data
  const getCategoryData = () => {
    const categoryExpenses = {};
    
    expenses.forEach(expense => {
      categoryExpenses[expense.category] = (categoryExpenses[expense.category] || 0) + expense.amount;
    });

    return Object.entries(categoryExpenses)
      .map(([category, amount]) => ({ name: category, value: parseFloat(amount.toFixed(2)) }))
      .sort((a, b) => b.value - a.value);
  };

  const monthlyData = getMonthlyData();
  const weeklyData = getWeeklyData();
  const categoryData = getCategoryData();

  const maxMonthly = Math.max(...monthlyData.map(d => d.amount), 1);
  const maxWeekly = Math.max(...weeklyData.map(d => d.amount), 1);
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const COLORS = ['#00d4ff', '#0084ff', '#7c3aed', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="dashboard-content">
      {/* Top Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <p className="stat-label">Total Spent</p>
            <p className="stat-amount">₹{totalSpent.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <p className="stat-label">This Week</p>
            <p className="stat-amount">₹{weeklyData.reduce((sum, d) => sum + d.amount, 0).toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <p className="stat-label">Avg Daily</p>
            <p className="stat-amount">₹{(totalSpent / Math.max(expenses.length, 1)).toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <p className="stat-label">Total Entries</p>
            <p className="stat-amount">{expenses.length}</p>
          </div>
        </div>
      </div>

      {/* Chart Selection */}
      <div className="chart-tabs">
        <button 
          className={`chart-tab ${activeChart === 'weekly' ? 'active' : ''}`}
          onClick={() => setActiveChart('weekly')}
        >
          📅 Weekly Trend
        </button>
        <button 
          className={`chart-tab ${activeChart === 'monthly' ? 'active' : ''}`}
          onClick={() => setActiveChart('monthly')}
        >
          📊 Monthly Trend
        </button>
        <button 
          className={`chart-tab ${activeChart === 'category' ? 'active' : ''}`}
          onClick={() => setActiveChart('category')}
        >
          🏷️ By Category
        </button>
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        {activeChart === 'weekly' && (
          <div className="chart-card">
            <h3>Weekly Expenditure</h3>
            <div className="bar-chart">
              {weeklyData.map((data, i) => (
                <div key={i} className="chart-bar-wrapper">
                  <div className="bar-label">{data.day}</div>
                  <div className="bar-container">
                    <div 
                      className="bar" 
                      style={{ height: `${(data.amount / maxWeekly) * 250}px` }}
                    >
                      <span className="bar-value">₹{data.amount}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'monthly' && (
          <div className="chart-card">
            <h3>12-Month Expenditure</h3>
            <div className="bar-chart large">
              {monthlyData.map((data, i) => (
                <div key={i} className="chart-bar-wrapper">
                  <div className="bar-label">{data.month}</div>
                  <div className="bar-container">
                    <div 
                      className="bar" 
                      style={{ height: `${(data.amount / maxMonthly) * 250}px` }}
                    >
                      <span className="bar-value">₹{data.amount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'category' && (
          <div className="chart-card">
            <h3>Spending by Category</h3>
            <div className="category-chart">
              {categoryData.length > 0 ? (
                <>
                  <div className="donut-chart">
                    {categoryData.map((cat, i) => {
                      const total = categoryData.reduce((sum, c) => sum + c.value, 0);
                      const percentage = (cat.value / total) * 100;
                      const rotation = categoryData.slice(0, i).reduce((sum, c) => sum + (c.value / total) * 360, 0);
                      return (
                        <div 
                          key={i} 
                          className="donut-segment"
                          style={{
                            background: COLORS[i % COLORS.length],
                            '--rotation': `${rotation}deg`,
                            '--percentage': `${percentage}%`
                          }}
                          title={`${cat.name}: ₹${cat.value.toFixed(2)}`}
                        ></div>
                      );
                    })}
                  </div>
                  <div className="category-list">
                    {categoryData.map((cat, i) => {
                      const total = categoryData.reduce((sum, c) => sum + c.value, 0);
                      const percentage = ((cat.value / total) * 100).toFixed(1);
                      return (
                        <div key={i} className="category-row">
                          <div className="category-color" style={{ background: COLORS[i % COLORS.length] }}></div>
                          <div className="category-details">
                            <p className="category-name">{cat.name}</p>
                            <div className="category-progress">
                              <div className="progress-bar">
                                <div 
                                  className="progress-fill"
                                  style={{ width: `${percentage}%`, background: COLORS[i % COLORS.length] }}
                                ></div>
                              </div>
                            </div>
                          </div>
                          <div className="category-amount">
                            <p className="amount">₹{cat.value.toFixed(2)}</p>
                            <p className="percentage">{percentage}%</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="empty-chart">
                  <p>Add expenses to see category breakdown 📊</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Insights */}
      <div className="insights-section">
        <h3>💡 Insights</h3>
        <div className="insights-grid">
          {categoryData.length > 0 && (
            <div className="insight-card">
              <p className="insight-title">Top Spending Category</p>
              <p className="insight-value">{categoryData[0].name}</p>
              <p className="insight-detail">₹{categoryData[0].value.toFixed(2)}</p>
            </div>
          )}
          
          {expenses.length > 0 && (
            <div className="insight-card">
              <p className="insight-title">Average Transaction</p>
              <p className="insight-value">₹{(totalSpent / expenses.length).toFixed(2)}</p>
              <p className="insight-detail">{expenses.length} transactions</p>
            </div>
          )}

          {weeklyData.length > 0 && (
            <div className="insight-card">
              <p className="insight-title">Best Day This Week</p>
              <p className="insight-value">{weeklyData.reduce((min, d) => d.amount < min.amount ? d : min).day}</p>
              <p className="insight-detail">Lowest spending</p>
            </div>
          )}

          {monthlyData.length > 0 && (
            <div className="insight-card">
              <p className="insight-title">Highest Month</p>
              <p className="insight-value">{monthlyData.reduce((max, d) => d.amount > max.amount ? d : max).month}</p>
              <p className="insight-detail">₹{monthlyData.reduce((max, d) => d.amount > max.amount ? d : max).amount.toLocaleString()}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}