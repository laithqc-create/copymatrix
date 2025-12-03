import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Adam9368@",
  database: process.env.DB_NAME || "copier",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Initialize database schema
export async function initializeDatabase() {
  const connection = await pool.getConnection();

  try {
    // Users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        plan ENUM('free', 'professional', 'enterprise') DEFAULT 'professional',
        license_key VARCHAR(255) UNIQUE,
        trial_days_left INT DEFAULT 14,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX (email)
      )
    `);

    // Telegram channels table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS telegram_channels (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        channel_name VARCHAR(255) NOT NULL,
        channel_username VARCHAR(255),
        channel_id VARCHAR(255),
        total_signals INT DEFAULT 0,
        win_rate DECIMAL(5, 2) DEFAULT 0,
        roi DECIMAL(8, 2) DEFAULT 0,
        total_members INT DEFAULT 0,
        status ENUM('monitoring', 'paused', 'inactive') DEFAULT 'monitoring',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX (user_id)
      )
    `);

    // Parsing rules table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS parsing_rules (
        id INT AUTO_INCREMENT PRIMARY KEY,
        channel_id INT NOT NULL,
        keywords VARCHAR(500),
        symbols VARCHAR(500),
        tp_levels VARCHAR(100),
        ignore_forwarded BOOLEAN DEFAULT TRUE,
        ignore_no_sl BOOLEAN DEFAULT TRUE,
        language VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (channel_id) REFERENCES telegram_channels(id) ON DELETE CASCADE,
        INDEX (channel_id)
      )
    `);

    // Trading rules table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS trading_rules (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        lot_size_mode ENUM('auto', 'manual', 'percent') DEFAULT 'auto',
        risk_percentage DECIMAL(5, 2) DEFAULT 2,
        trailing_stop_enabled BOOLEAN DEFAULT TRUE,
        trailing_stop_percentage DECIMAL(5, 2) DEFAULT 5,
        break_even_enabled BOOLEAN DEFAULT TRUE,
        risk_per_trade DECIMAL(8, 2),
        profit_per_trade DECIMAL(8, 2),
        daily_drawdown_max DECIMAL(10, 2),
        daily_profit_target DECIMAL(10, 2),
        partial_close_percentage DECIMAL(5, 2) DEFAULT 30,
        news_filter_enabled BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX (user_id)
      )
    `);

    // Live signals table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS live_signals (
        id INT AUTO_INCREMENT PRIMARY KEY,
        channel_id INT NOT NULL,
        signal_type ENUM('buy', 'sell', 'close') NOT NULL,
        currency_pair VARCHAR(50),
        entry_price DECIMAL(12, 5),
        stop_loss DECIMAL(12, 5),
        tp1 DECIMAL(12, 5),
        tp2 DECIMAL(12, 5),
        status ENUM('pending', 'active', 'closed', 'cancelled') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (channel_id) REFERENCES telegram_channels(id) ON DELETE CASCADE,
        INDEX (channel_id),
        INDEX (created_at)
      )
    `);

    // Affiliate referrals table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS affiliate_referrals (
        id INT AUTO_INCREMENT PRIMARY KEY,
        referrer_id INT NOT NULL,
        referred_user_id INT,
        referral_code VARCHAR(255) UNIQUE,
        commission_rate DECIMAL(5, 2) DEFAULT 30,
        status ENUM('pending', 'active', 'inactive') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (referrer_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (referred_user_id) REFERENCES users(id) ON DELETE SET NULL,
        INDEX (referrer_id)
      )
    `);

    // Commission payouts table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS commission_payouts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        affiliate_id INT NOT NULL,
        month_year VARCHAR(7),
        commission_amount DECIMAL(10, 2),
        referred_users INT DEFAULT 0,
        active_users INT DEFAULT 0,
        payout_status ENUM('pending', 'processed', 'cancelled') DEFAULT 'pending',
        payout_date TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (affiliate_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX (affiliate_id)
      )
    `);

    // Support tickets table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS support_tickets (
        id INT AUTO_INCREMENT PRIMARY KEY,
        ticket_id VARCHAR(50) UNIQUE,
        user_id INT NOT NULL,
        subject VARCHAR(255),
        message TEXT,
        status ENUM('open', 'in-progress', 'resolved', 'closed') DEFAULT 'open',
        priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
        assigned_to INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        resolved_at TIMESTAMP NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
        INDEX (user_id),
        INDEX (status)
      )
    `);

    // Admin logs table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admin_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        admin_id INT NOT NULL,
        action VARCHAR(255),
        target_type VARCHAR(100),
        target_id INT,
        details JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (admin_id) REFERENCES users(id),
        INDEX (admin_id),
        INDEX (created_at)
      )
    `);

    // Sessions table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        token VARCHAR(500) UNIQUE,
        expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX (user_id),
        INDEX (token)
      )
    `);

    console.log("✅ Database schema initialized successfully");
  } catch (error) {
    console.error("❌ Database initialization error:", error);
    throw error;
  } finally {
    await connection.release();
  }
}

export default pool;
