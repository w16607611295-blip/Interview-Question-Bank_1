-- Memoria 数据库建表语句
-- 适用于 MySQL 8.0+

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS memoria_db
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE memoria_db;

-- 创建 jobs 表
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_job_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建 flashcards 表
CREATE TABLE IF NOT EXISTS flashcards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question TEXT NOT NULL,
    framework TEXT NOT NULL,
    answer TEXT DEFAULT '',
    mastery VARCHAR(20) DEFAULT 'untested',
    job_id INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_job_id (job_id),
    INDEX idx_mastery (mastery)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入示例数据（可选）
INSERT INTO jobs (name) VALUES 
    ('产品经理'),
    ('前端开发')
ON DUPLICATE KEY UPDATE name=name;

INSERT INTO flashcards (question, framework, answer, mastery, job_id) VALUES 
    ('什么是产品思维？', '用户为中心\n价值创造\n闭环验证', '产品思维是一种以用户需求为核心的思维方式，强调通过用户洞察发现问题，通过产品设计解决问题，并持续迭代优化。', 'untested', 1),
    ('如何做用户调研？', '明确目标\n选择方法\n数据分析\n产出洞察', '用户调研可以通过问卷、访谈、可用性测试等方式进行，关键是要明确调研目标，选择合适的方法，确保数据的代表性，最终转化为可执行的产品洞察。', 'untested', 1),
    ('什么是 React Hooks？', '状态管理\n副作用处理\n自定义钩子', 'React Hooks 是 React 16.8 引入的特性，允许在函数组件中使用状态和其他 React 特性，主要包括 useState、useEffect、useContext 等。', 'untested', 2),
    ('如何优化前端性能？', '减少重渲染\n代码分割\n懒加载\n缓存', '前端性能优化可以从多个维度入手：减少不必要的重渲染、使用 React.memo 和 useMemo、代码分割和懒加载、合理使用浏览器缓存、优化图片资源等。', 'untested', 2)
ON DUPLICATE KEY UPDATE question=VALUES(question);
