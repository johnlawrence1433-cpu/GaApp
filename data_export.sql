-- Data Export

-- Table: students
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (7, 'fasasee', 'gasa', 'Male', 19, '2006-06-20', '1st year', 'akoni', NULL, '2', 'P-2 Gomez Ywa kaw', '2026-03-31 09:55:58', '2026-03-31 09:55:58');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (8, 'Nichole', 'Estorco', 'Female', 19, '2006-09-10', '2', 'BSIT', NULL, '', 'P-1 Wadas DDI.', '2026-04-01 01:57:02', '2026-04-01 01:57:02');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (9, 'ako ay ikaw', 'sino kaba', 'Male', 21, '2004-10-10', '4', 'BSHM', NULL, '09455932309', 'P-2 mahayahay', '2026-04-01 02:06:17', '2026-04-01 03:10:31');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (10, 'Bob', 'Naga', 'Male', 24, '2001-10-23', '1st year', 'AB', NULL, '', 'Surigao City', '2026-04-01 02:07:36', '2026-04-01 02:07:36');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (11, 'sadas ', 'asdax', 'Male', 20, '2004-01-05', '3', 'asasdddd', NULL, '', '', '2026-04-01 02:08:29', '2026-04-01 02:08:29');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (12, 'asdsfxds', 'dasaz', 'Male', 16, '2008-02-23', '2', 'BIST ', NULL, '12345678912', 'asd edfsdsdfs', '2026-04-01 02:25:12', '2026-04-01 02:25:12');
INSERT INTO students (student_id, first_name, last_name, gender, age, date_of_birth, grade_level, course, section, contact_number, address, createdAt, updatedAt) VALUES (13, 'raff', 'salem', 'Male', 20, '2005-12-23', '2', 'asdgsd', NULL, 'asfsdfdvdcvdsw', 'asdsafas', '2026-04-01 03:10:15', '2026-04-01 03:10:15');

-- Table: clinic_staff
INSERT INTO clinic_staff (staff_id, first_name, last_name, role, contact_number, createdAt, updatedAt) VALUES (7, 'ga ', 'asdaa', 'sadfasdfdsg', 'wsasdfsa', '2026-03-31 09:56:11', '2026-03-31 09:56:11');
INSERT INTO clinic_staff (staff_id, first_name, last_name, role, contact_number, createdAt, updatedAt) VALUES (8, 'Alice', 'Go', 'tagapagtanggol', '', '2026-04-01 01:57:44', '2026-04-01 01:57:44');

-- Table: visit_records
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (7, 7, 7, '2026-03-31', '17:56', NULL, 'dasda', 'asdsdfdsd', 'dasdaa', 'asdasd', '2026-03-31 09:56:30', '2026-03-31 09:56:30');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (8, 8, 8, '2026-04-01', '09:58', NULL, 'not feeling well about myself', 'flu', '', '', '2026-04-01 02:00:41', '2026-04-01 02:00:41');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (9, 7, 8, '2026-04-01', '10:08', NULL, 'dasa', 'sdasf', '', '', '2026-04-01 02:08:48', '2026-04-01 02:08:48');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (10, 9, 7, '2026-04-01', '10:08', NULL, 'asdas', 'fsdfs', '', '', '2026-04-01 02:09:01', '2026-04-01 02:09:01');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (11, 10, 8, '2026-04-01', '10:08', NULL, 'sdfsdfsd', 'dfsdfsd', 'sdfsdd', 'sdfscxvc', '2026-04-01 02:09:13', '2026-04-01 02:09:13');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (12, 11, 8, '2026-04-01', '10:09', NULL, 'dsawdfgv', 'dfgvb', 'cvbvbn', 'cvbcvcbv', '2026-04-01 02:09:35', '2026-04-01 02:09:35');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (13, 12, 8, '2026-04-01', '10:25', NULL, 'sdasda', 'assdffgd', 'fgdfghd', 'dfgdfhghd', '2026-04-01 02:25:36', '2026-04-01 02:25:36');
INSERT INTO visit_records (visit_id, student_id, staff_id, visit_date, time_in, time_out, chief_complaint, diagnosis, treatment, remarks, createdAt, updatedAt) VALUES (14, 13, 8, '2026-04-01', '11:11', NULL, 'asdsasdgfs', 'sdfdffdgdf', '', '', '2026-04-01 03:11:17', '2026-04-01 03:11:17');

-- Table: medications
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (1, 'john', 'tambal', 500, '2026-03-30 01:45:54', '2026-03-30 01:45:54');
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (2, 'paracetamol', 'para sa hilanat', 100, '2026-03-31 10:03:49', '2026-03-31 10:03:49');
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (3, 'cetirizin', 'tambal japon', 500, '2026-04-01 01:58:13', '2026-04-01 01:58:13');
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (4, 'asdaxdz', 'sdaca cw', 121212, '2026-04-01 02:09:48', '2026-04-01 02:09:48');
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (5, 'asdasdxzdcx', 'axcasdfaca', 222, '2026-04-01 02:09:59', '2026-04-01 02:09:59');
INSERT INTO medications (medication_id, name, description, stock_quantity, createdAt, updatedAt) VALUES (6, 'asdasdas', 'saddvbf', 1000, '2026-04-01 02:10:10', '2026-04-01 02:10:10');

-- Table: prescriptions
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (1, 7, 1, '200mg', '2x a day', '7days', '2026-03-31 09:57:09', '2026-03-31 09:57:09');
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (2, 8, 3, '500mg', '3x a day', '7days', '2026-04-01 02:01:56', '2026-04-01 02:01:56');
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (3, 12, 1, 'sdfsdfs', 'sadfsdfsxd', 'sdxfsdfew', '2026-04-01 02:10:22', '2026-04-01 02:10:22');
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (4, 11, 1, '200mg', '2x a day', '7days', '2026-04-01 02:10:29', '2026-04-01 02:10:29');
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (5, 9, 1, '500mg', '3x a day', 'sdxfsdfew', '2026-04-01 02:10:40', '2026-04-01 02:10:40');
INSERT INTO prescriptions (prescription_id, visit_id, medication_id, dosage, frequency, duration, createdAt, updatedAt) VALUES (6, 10, 3, '500mg', '3x a day', '7days', '2026-04-01 02:24:16', '2026-04-01 02:24:16');

-- Table: attendance_logs
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (7, 7, 7, 'Visited Clinic', '2026-03-31 09:56:30');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (8, 8, 8, 'Visited Clinic', '2026-04-01 02:00:41');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (9, 7, 9, 'Visited Clinic', '2026-04-01 02:08:48');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (10, 9, 10, 'Visited Clinic', '2026-04-01 02:09:01');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (11, 10, 11, 'Visited Clinic', '2026-04-01 02:09:13');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (12, 11, 12, 'Visited Clinic', '2026-04-01 02:09:35');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (13, 12, 13, 'Visited Clinic', '2026-04-01 02:25:36');
INSERT INTO attendance_logs (log_id, student_id, visit_id, status, timestamp) VALUES (14, 13, 14, 'Visited Clinic', '2026-04-01 03:11:17');
