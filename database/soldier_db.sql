-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 04, 2026 at 09:17 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `soldier_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `leave_applications`
--

CREATE TABLE `leave_applications` (
  `id` int(11) NOT NULL,
  `soldier_id` int(11) NOT NULL,
  `leave_type` varchar(50) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `reason` text NOT NULL,
  `status` varchar(20) DEFAULT 'Pending',
  `applied_on` timestamp NOT NULL DEFAULT current_timestamp(),
  `reviewed_by_admin` int(11) DEFAULT NULL,
  `reviewed_on` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `leave_applications`
--

INSERT INTO `leave_applications` (`id`, `soldier_id`, `leave_type`, `start_date`, `end_date`, `reason`, `status`, `applied_on`, `reviewed_by_admin`, `reviewed_on`) VALUES
(86, 145, 'Medical Leave', '2026-07-25', '2026-07-30', 'jaydip', 'Rejected', '2026-07-13 13:55:00', 7, '2026-07-13 14:54:21'),
(87, 145, 'Medical Leave', '2026-07-25', '2026-07-30', 'hskhk', 'Rejected', '2026-07-13 13:56:21', 7, '2026-07-17 09:47:39'),
(92, 145, 'Medical Leave', '2026-07-22', '2026-07-24', 'efddd', 'Rejected', '2026-07-22 08:31:10', 7, '2026-07-23 06:23:48');

-- --------------------------------------------------------

--
-- Table structure for table `missions`
--

CREATE TABLE `missions` (
  `mission_id` int(11) NOT NULL,
  `mission_name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `location` varchar(150) DEFAULT NULL,
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('Planned','Active','Completed','Cancelled') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `missions`
--

INSERT INTO `missions` (`mission_id`, `mission_name`, `description`, `location`, `start_date`, `end_date`, `status`, `created_at`) VALUES
(13, 'Operation Eagle Eye', 'Recon mission in easter sector', 'Border Post 2', '2025-12-02', '2026-06-03', 'Completed', '2025-10-25 07:18:07'),
(14, 'Operation Slient Night', 'Night surveillance patrol', 'Training Camp', '2026-05-05', '2027-03-02', 'Active', '2025-10-25 07:19:18'),
(15, 'Operation Iron Shield', 'Defensive operation traning', 'Training Camp', '2026-02-06', '2026-03-07', 'Completed', '2025-10-25 07:20:19'),
(16, 'Operation Desert Storm', 'Desert region security patrol', 'Base Alpha', '2025-10-25', '2025-11-23', 'Completed', '2025-10-25 07:21:27'),
(17, 'Operation skyfall', 'Air reconnaissance', 'Base Bravo', '2025-12-12', '2026-02-01', 'Completed', '2025-10-25 07:22:21'),
(18, 'Operation Red dawn', 'Rapid response drill', 'Headquarters', '2026-05-05', '2026-06-01', 'Completed', '2025-10-25 07:23:17'),
(19, 'Operation Night Watch', 'Border night surveillance', 'Border Post 2', '2026-02-23', '2026-05-05', 'Completed', '2025-10-25 07:24:17'),
(20, 'Operation Silver Arrow', 'Targeted strike training', 'Base Bravo', '2026-05-05', '2026-10-10', 'Completed', '2025-10-25 07:25:43'),
(21, 'abc', 'sd', 'Border Post 1', '2025-11-21', '2025-11-28', 'Completed', '2025-11-20 11:37:55'),
(23, 'jkj', 'kjkj', 'Headquarters', '2026-07-31', '2026-08-07', 'Completed', '2026-07-17 09:40:25'),
(24, 'hkjh', 'hkjh', 'Headquarters', '2026-07-17', '2026-08-07', 'Completed', '2026-07-17 09:41:05'),
(25, 'knknkln', 'kllknklnkl', 'Border Post 1', '2026-07-17', '2026-08-06', 'Completed', '2026-07-17 09:42:10');

-- --------------------------------------------------------

--
-- Table structure for table `notices`
--

CREATE TABLE `notices` (
  `id` int(11) NOT NULL,
  `admin_id` int(11) DEFAULT NULL,
  `title` varchar(1) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `rank` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notices`
--

INSERT INTO `notices` (`id`, `admin_id`, `title`, `message`, `rank`, `created_at`) VALUES
(105, 7, 'h', 'jhuh', 'General', '2025-12-27 03:47:26'),
(106, 7, 'm', 'sd', 'General', '2025-12-27 03:47:49'),
(107, 7, 'k', 'y5ytrty', 'Lieutenant', '2025-12-27 03:49:02'),
(108, 7, 'j', 'kjhhj', 'Major', '2025-12-27 03:50:45'),
(109, 7, 'f', 'test', 'Sepoy', '2025-12-27 03:57:05'),
(110, 7, 'g', 'test', 'Lance Naik', '2025-12-27 03:58:08');

-- --------------------------------------------------------

--
-- Table structure for table `postings`
--

CREATE TABLE `postings` (
  `id` int(11) NOT NULL,
  `soldier_id` int(11) NOT NULL,
  `unit` varchar(100) DEFAULT NULL,
  `location` varchar(150) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `status` enum('Assign','Active','Completed') DEFAULT 'Assign',
  `assigned_on` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `postings`
--

INSERT INTO `postings` (`id`, `soldier_id`, `unit`, `location`, `start_date`, `end_date`, `remarks`, `status`, `assigned_on`) VALUES
(80, 145, 'Infantry', 'Command Center', '2027-02-25', '2027-03-25', 'n', 'Assign', '2026-07-25 13:36:16');

-- --------------------------------------------------------

--
-- Table structure for table `soldiers`
--

CREATE TABLE `soldiers` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `dob` date DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `blood_group` varchar(5) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `rank` varchar(50) DEFAULT NULL,
  `mobile` varchar(15) DEFAULT NULL,
  `date_of_joining` date DEFAULT current_timestamp(),
  `profile_photo` varchar(255) DEFAULT 'images/profile.jpg',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('Active','Deactive') NOT NULL DEFAULT 'Active',
  `login_token` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `soldiers`
--

INSERT INTO `soldiers` (`id`, `name`, `email`, `dob`, `address`, `blood_group`, `password`, `rank`, `mobile`, `date_of_joining`, `profile_photo`, `created_at`, `status`, `login_token`) VALUES
(146, 'Demo Soldier', 'demo@example.com', '1995-01-01', 'Demo Address, Demo City', 'O+', '$2b$10$SDevL2yYReIe6tdqVJia3.cY5xhytQ1WgcV.WY38kYMbV40E9O2ha', 'Sepoy', '9999999999', '2026-12-04', NULL, '2026-12-04 08:02:17', 'Active', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `soldiers_missions`
--

CREATE TABLE `soldiers_missions` (
  `id` int(11) NOT NULL,
  `soldier_id` int(11) NOT NULL,
  `mission_id` int(11) NOT NULL,
  `posting_id` int(11) DEFAULT NULL,
  `role` varchar(100) NOT NULL,
  `assigned_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `soldiers_missions`
--

INSERT INTO `soldiers_missions` (`id`, `soldier_id`, `mission_id`, `posting_id`, `role`, `assigned_at`) VALUES
(28, 145, 14, NULL, 'Leader', '2026-07-17 09:47:51');

-- --------------------------------------------------------

--
-- Table structure for table `soldier_medals`
--

CREATE TABLE `soldier_medals` (
  `id` int(11) NOT NULL,
  `soldier_id` int(11) NOT NULL,
  `medal_type` varchar(100) NOT NULL,
  `medal_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `awarded_date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `leave_applications`
--
ALTER TABLE `leave_applications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reviewed_by_admin` (`reviewed_by_admin`),
  ADD KEY `leave_applications_fk_sid` (`soldier_id`);

--
-- Indexes for table `missions`
--
ALTER TABLE `missions`
  ADD PRIMARY KEY (`mission_id`);

--
-- Indexes for table `notices`
--
ALTER TABLE `notices`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_admin_notices` (`admin_id`);

--
-- Indexes for table `postings`
--
ALTER TABLE `postings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `soldier_id` (`soldier_id`);

--
-- Indexes for table `soldiers`
--
ALTER TABLE `soldiers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `soldiers_missions`
--
ALTER TABLE `soldiers_missions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_soldier` (`soldier_id`),
  ADD KEY `fk_mission` (`mission_id`),
  ADD KEY `fk_posting` (`posting_id`);

--
-- Indexes for table `soldier_medals`
--
ALTER TABLE `soldier_medals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_soldier_medals` (`soldier_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `leave_applications`
--
ALTER TABLE `leave_applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=107;

--
-- AUTO_INCREMENT for table `missions`
--
ALTER TABLE `missions`
  MODIFY `mission_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `notices`
--
ALTER TABLE `notices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=115;

--
-- AUTO_INCREMENT for table `postings`
--
ALTER TABLE `postings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=81;

--
-- AUTO_INCREMENT for table `soldiers`
--
ALTER TABLE `soldiers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=147;

--
-- AUTO_INCREMENT for table `soldiers_missions`
--
ALTER TABLE `soldiers_missions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `soldier_medals`
--
ALTER TABLE `soldier_medals`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
