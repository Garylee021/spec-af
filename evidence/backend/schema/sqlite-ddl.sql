-- sfdata/log/datacenter/log_data/tiny_table/sqlite/CloudThreatIntelligenceGlobal
CREATE TABLE "CloudThreatIntelligenceGlobal"(
        evilAddr varchar(128) not null,
        addrType TINYINT(4) not null, -- 恶意地址type，1: ip , 2: 域名
        -- 恶意类型, 取值范围： 635267670 3551435525 107615304 1384833729 1350096145 0
        evilTypeCRC int unsigned not null, 
        -- 取值: mining hacker_tool botnet trojans evil_url other
        category varchar(32) not null,
        tag int(32) not null, -- 取值范围: [1,2]
        firstReleaseTime int(32) not null, -- 首发时间，时间戳，取值为0或者1时特殊处理
        globalFreshTime int(32) not null,-- 全网更新，取值为0或者1时特殊处理
        threatLevel int(32) not null, -- 威胁等级 取值范围: 0无，1低，2中，3高，4严重
        recordTime datetime not null, -- 记录时间
        primary key(evilAddr)
    );

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/CloudThreatLost
CREATE TABLE "CloudThreatLost"(
        lostIp varchar(128) not null,
        recordTime datetime not null,
        ipType int(32) not null,
        primary key(lostIp)
    );

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/EDR_Isolate_Data
CREATE TABLE EDR_Isolate_Data(
		agent_id varchar(64) not null,
		ip_list varchar(256) not null,
		isolate_agent_status TINYINT(4),
		PRIMARY KEY (agent_id)
	);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/EDR_Process_Evident
CREATE TABLE "EDR_Process_Evident"(
		sip varchar(128) not null,
		evident_value_md5 varchar(32) not null,
		evident_type tinyint(4) not null,
		evident_value varchar(2048) not null,
		detect_time datetime,
		source_table varchar(128),
		resp_code int(10) not null,
		resp_data mediumtext,
		latest_req_time datetime,
		family varchar(256),
		libsrc varchar(32),
		risk_type varchar(32),
		depict varchar(2048),
		level tinyint(4),
		task_id varchar(128),
		evident_time int unsigned default 0,
		primary key(sip, evident_value_md5)
		);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/HackerInfo
CREATE TABLE `HackerInfo` (
		`src_ip` varchar(128) NOT NULL,
		`proxy_ip` varchar(128),
		`real_ip` varchar(128),
		`location` varchar(128),
		`manufacturer` varchar(128),
		`os` varchar(64),
		`mac` varchar(24),
		`fingerprint` varchar(128),
		`browser` varchar(256),
		`society` varchar(2048),
		`screen` varchar(64),
		`level` smallint(2) not null,
		`behavior_label` varchar(1024),
		`record_time` datetime not null,
		PRIMARY KEY (`src_ip`)
	);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/LanIpInfo
CREATE TABLE `LanIpInfo` (
		`startIp` varchar(32) NOT NULL,
		`endIp` varchar(32) NOT NULL,
		`iptype` tinyint(3)  NOT NULL DEFAULT '0',
		`svrtype` int(10)  NOT NULL DEFAULT '0',
		`port` smallint(5)  NOT NULL DEFAULT '0',
		`record_time`  NOT NULL,
		`payload`  NOT NULL DEFAULT "",
		PRIMARY KEY (`startIp`,`endIp`,`port`)
	);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/LogEdrOperation
CREATE TABLE "LogEdrOperation"(
		record_time varchar(128) NOT NULL,
		agent_id varchar(128) NOT NULL,
		dev_name varchar(128) NOT NULL,
		dev_ip varchar(128) NOT NULL,
		process_opr tinyint unsigned NOT NULL,
		process_state tinyint unsigned NOT NULL,
		process_time int unsigned default 0,
		process_desc varchar(128) NOT NULL,
		process_file varchar(128) NOT NULL,
		process_fileMD5 varchar(128) NOT NULL,
		process_dns varchar(2048) NOT NULL,
		process_source tinyint unsigned NOT NULL,
		process_manager varchar(128) NOT NULL,
		process_class int unsigned NOT NULL,
		process_fileId varchar(128) NOT NULL
		);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/LogSecurityEvent
CREATE TABLE LogSecurityEvent(
		`source_ip` VARCHAR(32) NOT NULL, 
		`receive_data` text NOT NULL,
		`type` VARCHAR(100) NOT NULL,
		`type_name` VARCHAR(100) NOT NULL,
		`key_word` VARCHAR(200), 
		`describer` text,  
		`receive_date` int(10) NOT NULL,
		`receive_day` int(10) NOT NULL,
		`record_time` time NOT NULL,
		PRIMARY KEY (`source_ip`, `type`, `receive_day`)
		);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/MaliciousAddressTable
CREATE TABLE MaliciousAddressTable (
		devIp varchar(64) not null,
		agentId varchar(64) not null,
		evilAddr varchar(128) not null,
		srcPort int unsigned default 0,
		protocol tinyint unsigned default 0,
		addrType varchar(32) not null,
		addrFamily varchar(32) not null,
		sid int unsigned default 0,
		evilType tinyint unsigned not null,
		evilStatus tinyint unsigned default 1,
		rootOutStatus tinyint unsigned default 1,
		evilGeneTime int unsigned not null,
		evilBlockTime int unsigned default 0,
		blockFinishTime int unsigned default 0,
		taskId varchar(128) not null,
		blockDetail mediumtext,
		blockFreq int unsigned default 0,
		blockRecurFreq int unsigned default 0,
		rootOutTime int unsigned default 0,
		rootOutFinishTime int unsigned default 0,
		rootOutTaskId varchar(128) not null,
		rootOutDetail mediumtext,
		rootOutFreq int unsigned default 0,
		rootOutRecurFreq int unsigned default 0,
		PRIMARY KEY (devIp, agentId, evilAddr)
	);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/Sensitive_Data_System
CREATE TABLE "Sensitive_Data_System"(
		src_ip   binary(16) not null, 
		src_port smallint(2) not null, 
		dst_ip   binary(16) not null,
		dst_port smallint(2) not null,
		url_crc  int(10) not null,
		host_crc int(10) not null,
		host     varchar(128) not null,
		type     tinyint(1),
		status   tinyint(1),
		page_data_cnt smallint(2),
		keyword_cnt smallint(2),
		page_title varchar(128) not null,
		record_time datetime not null,
		result mediumtext,
		primary key(url_crc,dst_ip,dst_port)
	);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/rule_update_ability
CREATE TABLE "rule_ability" (
		`ability_type` int(11) NOT NULL,
		`ability_name` varchar(128) NOT NULL,
		`stage` tinyint(4) NOT NULL,
		PRIMARY KEY (`ability_type`)
		);

-- sfdata/log/datacenter/log_data/tiny_table/sqlite/rule_update_ability
CREATE TABLE "rule_update" (
		ability_type int(11) NOT NULL,
		category varchar DEFAULT NULL,
		num int NOT NULL,
		event_desc text,
		update_time datetime DEFAULT NULL,
		source tinyint NOT NULL DEFAULT '1'
		-- KEY ability_type_time (ability_type,update_time)
		);
