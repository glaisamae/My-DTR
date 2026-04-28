/*
SQLyog Ultimate v13.1.8 (64 bit)
MySQL - 8.0.45 : Database - dtr_andales
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`dtr_andales` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `dtr_andales`;

/*Table structure for table `dtr_records` */

DROP TABLE IF EXISTS `dtr_records`;

CREATE TABLE `dtr_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `record_date` date NOT NULL,
  `time_in` time DEFAULT NULL,
  `time_out` time DEFAULT NULL,
  `hours_total` varchar(20) DEFAULT NULL,
  `mood` varchar(50) DEFAULT NULL,
  `notes` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `record_date` (`record_date`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `dtr_records` */

insert  into `dtr_records`(`id`,`record_date`,`time_in`,`time_out`,`hours_total`,`mood`,`notes`,`created_at`,`updated_at`) values 
(10,'2026-02-16','08:00:00','17:00:00','8h','? Great','The senior developer assigned me to make a calculator. At first, I showed him a console format, then after, he asked for it to have a UI using supposedly React. But I do not know that yet so I suggested to use HTML, CSS, and Javascript. Afterwards, I noticed my fellow schoolmates in the same company have different tasks. They were assigned to make CRUD and they were using PHP. Since I got nothing else to do, I also am in the process of making it. I might be able to finish it tomorrow with a personal laptop.','2026-04-23 12:03:07','2026-04-23 12:03:07'),
(11,'2026-02-17','08:00:00','17:00:00','8h','? Stressed','Senior Dev made me improve my calculator, from eval(), to return $result, to using array for PEMDAS.','2026-04-23 12:03:57','2026-04-23 12:03:57'),
(12,'2026-02-19','08:00:00','17:00:00','8h','? Good','They tasked us to create a CRUD and calculator on their site, using their personalized language mixture of HTML, CSS, and Javascript.','2026-04-23 12:05:08','2026-04-23 12:05:08'),
(13,'2026-02-23','08:00:00','17:00:00','8h',NULL,'Transferred to the Talamban Office. We set up things we need in the office.\n','2026-04-23 12:06:19','2026-04-23 12:06:19'),
(14,'2026-02-24','08:00:00','17:00:00','8h','? Good','The COO gave us a QA task. He instructed us to get 20-50 around of mobile numbers to use whether texts from the system can make it successful to their sim message. I also continued my CRUD in their personal language.','2026-04-23 12:06:34','2026-04-23 12:06:34'),
(15,'2026-02-23','08:00:00','17:00:00','8h','? Tired','Transferred to the Talamban Office. We set up things we need in the office.\n','2026-04-23 12:06:53','2026-04-23 12:06:53'),
(16,'2026-02-25','08:00:00','17:00:00','8h','? Stressed','We focused on making the assignment CRUD using the company\'s personal framework.','2026-04-23 12:07:05','2026-04-23 12:07:05'),
(17,'2026-02-26','08:00:00','12:00:00','4h','? Good','We were still doing the CRUD assignment we were tasked to do in our COO\'s framework.','2026-04-23 12:07:51','2026-04-23 12:07:51'),
(18,'2026-02-27','13:00:00','17:00:00','4h','? Tired','Still focused on our CRUD assignment. i already finished the back end, just the front end now.','2026-04-23 12:08:36','2026-04-23 12:08:36'),
(19,'2026-03-02','08:00:00','17:00:00','8h','? Neutral','Focused on CRUD but wifi went out.','2026-04-23 12:10:06','2026-04-23 12:10:06'),
(20,'2026-03-03','08:00:00','17:00:00','8h','? Tired','coded my CRUD mini system and wifi went out again.','2026-04-23 12:10:28','2026-04-23 12:10:28'),
(21,'2026-03-04','08:00:00','17:00:00','8h','? Good','Finished my calculator and studied LaTeX.\n','2026-04-23 12:10:59','2026-04-23 12:10:59'),
(22,'2026-03-09','08:00:00','17:00:00','8h','? Good','The COO gave us a real project and a real client. The client is one of their long term clients. We are requested to make a module for them in both of their website and mobile app.','2026-04-23 12:11:19','2026-04-23 12:11:19'),
(23,'2026-03-10','08:00:00','12:00:00','4h','? Tired','I experimented with the mechanics of the system and went to graduation orientation in the afternoon.','2026-04-23 12:11:33','2026-04-23 12:11:33'),
(24,'2026-03-11','08:00:00','17:00:00','8h','? Good','In the morning, we started packing our things from the office to move to our new office in Gun-ob Lapu Lapu City. In the afternoon, we had a meeting with COO regarding our new client and our project. We, one by one, started doing our tasks.','2026-04-23 12:11:49','2026-04-23 12:11:49'),
(25,'2026-03-12','08:00:00','17:00:00','8h','? Neutral','Still working on our project.','2026-04-23 12:11:59','2026-04-23 12:11:59'),
(26,'2026-03-13','08:00:00','17:00:00','8h','? Great','We were still continuing the project.','2026-04-23 12:12:23','2026-04-23 12:12:23'),
(27,'2026-02-18','08:00:00','17:00:00','8h',NULL,'We were introduced to their framework. Geckotech has their own framework to avoid confusion because it is all only in one page and my guess is to train interns not to rely on chatGPT and passable to another programmer because they said, programmers\' come and go.','2026-04-23 12:14:59','2026-04-23 12:14:59'),
(28,'2026-02-20','08:00:00','17:00:00','8h','? Good','We are currently creating our own system using their framework.','2026-04-23 12:15:42','2026-04-23 12:15:42'),
(29,'2026-02-20','08:00:00','17:00:00','8h','? Good','We are currently creating our own mini system using their framework.','2026-04-23 12:15:57','2026-04-23 12:15:57'),
(30,'2026-03-05','08:00:00','17:00:00','8h','? Tired','Still studying the LaTex.','2026-04-23 12:16:40','2026-04-23 12:16:40'),
(31,'2026-03-16','08:00:00','17:00:00','8h','? Good','We finished the project and was given another project.','2026-04-23 12:17:06','2026-04-23 12:17:06'),
(32,'2026-03-17','08:00:00','17:00:00','8h','? Great','I am in charge of UI/UX designing and finished majority parts of the designing.','2026-04-23 12:17:16','2026-04-23 12:17:16'),
(33,'2026-03-18','08:00:00','17:00:00','8h','? Tired','COO scheduled a meeting with me and another OJT. Also assisted the team with the UI designing.','2026-04-23 12:17:43','2026-04-23 12:17:43'),
(34,'2026-03-20','08:00:00','17:00:00','8h','? Tired','Had a meeting with COO, negotiations and assigning a little official training job position.','2026-04-23 12:18:06','2026-04-23 12:18:06'),
(35,'2026-03-24','08:00:00','17:00:00','8h','? Neutral','Did some testing for the recently assigned project to be deployed. Still on-going.','2026-04-23 12:18:29','2026-04-23 12:18:29'),
(36,'2026-03-25','08:00:00','17:00:00','8h','? Tired','Still testing.','2026-04-23 12:18:40','2026-04-23 12:18:40'),
(37,'2026-03-26','09:00:00','17:00:00','7h','? Great','In this day, we are on our Day 3 of testing this newly assigned project to me and my fellow co-OJT.','2026-04-23 12:19:20','2026-04-23 12:19:20'),
(38,'2026-03-30','08:00:00','17:00:00','8h','? Good','We are on our day 4 of testing. Our client also pointed out that she wanted some features.','2026-04-23 12:20:11','2026-04-23 12:20:11'),
(39,'2026-03-31','08:00:00','17:00:00','8h','? Good','We are on our day 5 of testing. Occassionally communicated with our supervisor regarding to web changes.','2026-04-23 12:21:14','2026-04-23 12:21:14'),
(40,'2026-04-06','13:00:00','17:00:00','4h','? Great','Still testing on this day with the same project.','2026-04-23 12:21:43','2026-04-23 12:21:43'),
(41,'2026-04-07','08:00:00','12:00:00','4h',NULL,'On our day 7 of testing of the same aforementioned project.','2026-04-23 12:22:14','2026-04-23 12:22:14'),
(42,'2026-04-08','08:00:00','17:00:00','8h',NULL,'We still did some testing, communicated with supervisor and the client.','2026-04-23 12:22:36','2026-04-23 12:22:36'),
(43,'2026-04-09','10:00:00','17:00:00','6h','? Great','Was late to work this day. Although we still did the same, communicating with the client and supervisor and did some testing.','2026-04-23 12:23:13','2026-04-23 12:23:13'),
(44,'2026-04-10','08:00:00','17:00:00','8h',NULL,'Still testing.','2026-04-23 12:23:24','2026-04-23 12:23:24'),
(45,'2026-04-13','13:00:00','17:00:00','4h','? Tired','We met up with a client and had a meeting regarding their concerns about the system.','2026-04-23 12:23:37','2026-04-23 12:23:37'),
(46,'2026-04-15','08:00:00','17:00:00','8h','? Great','We compiled the points our client has mentioned and discussed it with my co-OJT and supervisor.','2026-04-23 12:24:14','2026-04-23 12:24:14'),
(47,'2026-04-16','13:00:00','17:00:00','4h','? Good','We started implementing the client\'s suggestions to the system.','2026-04-23 12:24:55','2026-04-23 12:24:55'),
(48,'2026-04-17','08:00:00','17:00:00','8h','? Great','We met up with the client to send their data for the system.','2026-04-23 12:25:07','2026-04-23 12:25:07'),
(49,'2026-04-20','08:00:00','17:00:00','8h','? Great','Now, we sent the data to our supervisor and programmers so we can start integrating the data to the system.','2026-04-23 12:25:45','2026-04-23 12:25:45'),
(50,'2026-04-21','08:00:00','17:00:00','8h','? Great','We did a few tests for the new implementations.','2026-04-23 12:26:12','2026-04-23 12:26:12'),
(51,'2026-04-23','08:00:00','17:00:00','8h',NULL,'The client reminded us for the pointers that she mentioned previously in our meeting. There were a few bugs in the system, thus I relayed the message to the supervisors and programmers.','2026-04-23 12:27:09','2026-04-23 12:27:09'),
(52,'2026-03-24','09:00:00','17:00:00','7h','? Neutral','Did some testing for the recently assigned project to be deployed. Still on-going.','2026-04-23 12:29:22','2026-04-23 12:29:22'),
(53,'2026-03-25','09:00:00','17:00:00','7h','? Tired','Still testing.','2026-04-23 12:29:29','2026-04-23 12:29:29'),
(54,'2026-03-31','09:00:00','17:00:00','7h','? Good','We are on our day 5 of testing. Occassionally communicated with our supervisor regarding to web changes.','2026-04-23 12:29:33','2026-04-23 12:29:33'),
(55,'2026-03-04','09:00:00','17:00:00','7h','? Good','Finished my calculator and studied LaTeX.\n','2026-04-23 12:29:38','2026-04-23 12:29:38'),
(56,'2026-03-12','09:00:00','17:00:00','7h','? Neutral','Still working on our project.','2026-04-23 12:29:43','2026-04-23 12:29:43'),
(57,'2026-04-08','09:00:00','17:00:00','7h',NULL,'We still did some testing, communicated with supervisor and the client.','2026-04-23 12:29:51','2026-04-23 12:29:51'),
(58,'2026-04-10','09:00:00','17:00:00','7h',NULL,'Still testing.','2026-04-23 12:29:54','2026-04-23 12:29:54'),
(59,'2026-04-15','09:00:00','17:00:00','7h','? Great','We compiled the points our client has mentioned and discussed it with my co-OJT and supervisor.','2026-04-23 12:29:59','2026-04-23 12:29:59'),
(60,'2026-04-17','09:00:00','17:00:00','7h','? Great','We met up with the client to send their data for the system.','2026-04-23 12:30:08','2026-04-23 12:30:08'),
(61,'2026-04-08','08:00:00','17:00:00','8h',NULL,'We still did some testing, communicated with supervisor and the client.','2026-04-23 12:30:56','2026-04-23 12:30:56'),
(62,'2026-04-10','08:00:00','17:00:00','8h',NULL,'Still testing.','2026-04-23 12:30:58','2026-04-23 12:30:58'),
(63,'2026-03-24','08:00:00','17:00:00','8h','? Neutral','Did some testing for the recently assigned project to be deployed. Still on-going.','2026-04-23 12:31:03','2026-04-23 12:31:03'),
(64,'2026-04-17','08:00:00','17:00:00','8h','? Great','We met up with the client to send their data for the system.','2026-04-23 12:33:50','2026-04-23 12:33:50');

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
