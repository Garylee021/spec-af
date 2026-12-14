CREATE DATABASE `FW_AUTH_dcuser`;

use FW_AUTH_dcuser;

CREATE TABLE IF NOT EXISTS `UserAuthInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`user_name` varchar(64) NOT NULL,
`depict` varchar(128) DEFAULT NULL,
`verify_key` varchar(64) DEFAULT NULL,
`pwd_md5` varchar(64) DEFAULT NULL,
`user_right` int(10) unsigned DEFAULT '2',
`online` tinyint(3) unsigned DEFAULT NULL,
`status` tinyint(3) unsigned DEFAULT '2',
`login_time` datetime DEFAULT NULL,
`create_time` datetime DEFAULT NULL,
PRIMARY KEY (`user_name`),
KEY `index_auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE DATABASE `FW_LOG_fwlog`;

USE FW_LOG_fwlog;

CREATE TABLE IF NOT EXISTS `CfgGroupInfo` (
`group_crc` int(10) unsigned NOT NULL,
`group_crc_1` int(10) unsigned NOT NULL,
`group_crc_2` int(10) unsigned DEFAULT NULL,
`group_crc_3` int(10) unsigned DEFAULT NULL,
`group_crc_4` int(10) unsigned DEFAULT NULL,
`group_crc_5` int(10) unsigned DEFAULT NULL,
`group_crc_6` int(10) unsigned DEFAULT NULL,
`group_crc_7` int(10) unsigned DEFAULT NULL,
`group_crc_8` int(10) unsigned DEFAULT NULL,
`group_crc_9` int(10) unsigned DEFAULT NULL,
`group_crc_10` int(10) unsigned DEFAULT NULL,
`group_crc_11` int(10) unsigned DEFAULT NULL,
`group_crc_12` int(10) unsigned DEFAULT NULL,
`group_crc_13` int(10) unsigned DEFAULT NULL,
`group_crc_14` int(10) unsigned DEFAULT NULL,
`group_crc_15` int(10) unsigned DEFAULT NULL,
`group_crc_16` int(10) unsigned DEFAULT NULL,
  
PRIMARY KEY (`group_crc`),
KEY `group_crc_1` (`group_crc_1`),
KEY `group_crc_2` (`group_crc_2`),
KEY `group_crc_3` (`group_crc_3`),
KEY `group_crc_4` (`group_crc_4`),
KEY `group_crc_5` (`group_crc_5`),
KEY `group_crc_6` (`group_crc_6`),
KEY `group_crc_7` (`group_crc_7`),
KEY `group_crc_8` (`group_crc_8`),
KEY `group_crc_9` (`group_crc_9`),
KEY `group_crc_10` (`group_crc_10`),
KEY `group_crc_11` (`group_crc_11`),
KEY `group_crc_12` (`group_crc_12`),
KEY `group_crc_13` (`group_crc_13`),
KEY `group_crc_14` (`group_crc_14`),
KEY `group_crc_15` (`group_crc_15`),
KEY `group_crc_16` (`group_crc_16`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgGroupName` (
`group_crc`  int(10) unsigned NOT NULL,
`group_name` text NOT NULL,
PRIMARY KEY (`group_crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgGroupUser` (
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
PRIMARY KEY (`group_crc`,`user_crc`),
KEY `index_group` (`group_crc`),
KEY `index_user`  (`user_crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgUserName` (
`crc` int(10) unsigned NOT NULL,
`name` varchar(128) NOT NULL,
`show_name` varchar(128) NOT NULL,
PRIMARY KEY (`crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgCrcName` (
`crc` int(10) unsigned 	NOT NULL,
`name` varchar(128) NOT NULL,
PRIMARY KEY (`crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgServAppCrc` (
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private` int(10) DEFAULT  NULL, 
PRIMARY KEY (`serv_crc`,`app_crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgTimeInfo` (
`time_name` varchar(128) NOT NULL,
`depict` varchar(512) DEFAULT NULL,
`context` text NOT NULL,
PRIMARY KEY (`time_name`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgZoneInfo` (
`zone_crc` 	int(10) unsigned NOT NULL,
`zone_name` varchar(128) NOT NULL,
`zone_attr` tinyint(3) unsigned NOT NULL,
PRIMARY KEY (`zone_crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `ReportHistory` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`name` varchar(128) DEFAULT NULL,
`time` datetime DEFAULT NULL,
`record_set` longtext DEFAULT NULL,
`type` smallint(5) unsigned DEFAULT '0',
`subscribe_id`	int(10) unsigned DEFAULT '0',
`user` varchar(128) DEFAULT NULL,
PRIMARY KEY (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `ReportSubscribe` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`name` varchar(128) NOT NULL,
`period` varchar(10) DEFAULT 1,
`generate_count` int(10) unsigned DEFAULT '0',
`enable` char(1) DEFAULT 2,
`create_time` datetime DEFAULT NULL,
`latest_time` datetime DEFAULT NULL,
`user` varchar(128) DEFAULT NULL,
`result` text,
PRIMARY KEY (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `StatLogMidYYYYMMDD` (
`table_name` char(1) NOT NULL,
`ntime` int(10) unsigned NOT NULL DEFAULT '0', 
PRIMARY KEY  (`table_name`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `StatTableInfo` (
`name` varchar(128) NOT NULL,
`size` bigint(10) DEFAULT NULL,
PRIMARY KEY  (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `LogOperation` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`user_name` varchar(128) DEFAULT NULL,
`user_addr` varchar(128) DEFAULT NULL,
`private` varchar(128) DEFAULT NULL,
`opr_obj_id` varchar(128) DEFAULT NULL,
`opr_obj_type` varchar(128) DEFAULT NULL,
`depict` text,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY (`record_id`),
KEY `index_auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `LogVirus` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`virus_name_crc` int(10) unsigned NOT NULL,
`virus_level` tinyint(3) unsigned NOT NULL,
`count` int(10) unsigned DEFAULT 0,
`record_time` date NOT NULL,
PRIMARY KEY (`virus_name_crc`,`record_time`),
KEY `auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `AYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`group_crc` int(10) unsigned NOT NULL,
`src_zone` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`dst_zone` int(10) unsigned DEFAULT NULL,
`dst_ip` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`record_time` time DEFAULT NULL,
`private_type` int(10) unsigned NOT NULL,
`net_action` int(10) unsigned NOT NULL,
`index1` int(10) unsigned NOT NULL DEFAULT '0',
`index2` int(10) unsigned NOT NULL DEFAULT '0',
`index3` int(10) unsigned NOT NULL DEFAULT '0',
`index4` int(10) unsigned NOT NULL DEFAULT '0',
PRIMARY KEY (`record_id`,`serv_crc`,`net_action`),
KEY `index_auto_id` (`auto_id`),
KEY `index_user_crc` (`user_crc`,  `auto_id`),
KEY `index_group_crc` (`group_crc`, `auto_id`),
KEY `index_host_ip` (`host_ip`,   `auto_id`),
KEY `index_app_crc` (`app_crc`,   `auto_id`),
KEY `index_index1` (`index1`,    `auto_id`),
KEY `index_record_time` (`record_time`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `NYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`src_port` smallint(5) unsigned DEFAULT NULL,
`dst_port` smallint(5) unsigned DEFAULT NULL,
`protocol` tinyint(3) unsigned DEFAULT NULL,
`file_size` int(10) unsigned DEFAULT NULL,
`policy_id` int(10) unsigned DEFAULT NULL,
`result` text,
PRIMARY KEY (`record_id`),
KEY `index_auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgVirusInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`virus_name_crc` int(10) unsigned NOT NULL,
`virus_name` varchar(128) NOT NULL,
`virus_depict` varchar(512) NOT NULL,
`virus_level` tinyint(3) unsigned NOT NULL,
`record_time` datetime NOT NULL,
PRIMARY KEY (`virus_name_crc`),
KEY `auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgVirusPolicyInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned DEFAULT NULL,
`policy_name` varchar(128) DEFAULT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY (`policy_id`),
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `WYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`src_port` smallint(5) unsigned DEFAULT NULL,
`policy_id` int(10) unsigned DEFAULT NULL,
`depict` varchar(256) DEFAULT NULL,
  PRIMARY KEY 	(`record_id`),
  KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgServiceInfo` (
`service_crc` int(10) unsigned NOT NULL,
`service_name` varchar(32) DEFAULT NULL,
`service_type` tinyint(3) unsigned 	DEFAULT NULL,
`depict` varchar(128) DEFAULT NULL,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY 	(`service_crc`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgAppServicePolicyInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned DEFAULT NULL,
`policy_name` varchar(128) DEFAULT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY (`policy_id`, `private`),
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `UYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`policy_id` int(10) unsigned NOT NULL,
`result` text,
PRIMARY KEY (`record_id`),
KEY `index_auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgSecurityPolicyInfo` (
`auto_id` int(10) unsigned 	NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned DEFAULT NULL,
`policy_name` varchar(128) DEFAULT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY (`policy_id`, `private`),
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `FYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned DEFAULT NULL,
`group_crc` int(10) unsigned DEFAULT NULL,
`host_ip` int(10) unsigned DEFAULT NULL,
`serv_crc` int(10) unsigned DEFAULT NULL,
`app_crc` int(10) unsigned DEFAULT NULL,
`up_stream_flux` bigint(20) unsigned DEFAULT NULL,
`down_stream_flux` bigint(20) unsigned DEFAULT NULL,
`record_time` time 	DEFAULT NULL,
`dest_ip` int(10) unsigned DEFAULT NULL,
`ntime` int(10) unsigned DEFAULT NULL,
PRIMARY KEY (`record_id`),
KEY `index_auto_id` (`auto_id`),
KEY `index_user_crc` (`user_crc`),
KEY `index_time` (`ntime`),
KEY `index_record_time` (`record_time`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `DYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`src_zone` int(10) unsigned NOT NULL,
`src_ip` int(10) unsigned NOT NULL,
`dst_ip` int(10) unsigned NOT NULL,
`target` tinyint(3) unsigned NOT NULL,
`attack_type` tinyint(3) unsigned NOT NULL,
`level` tinyint(3) unsigned NOT NULL,
`net_action` tinyint(3) unsigned NOT NULL,
`stat_obj` tinyint(3) unsigned NOT NULL,
`rate` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL default '0',
`group_crc` int(10) unsigned NOT NULL default '0',
`policy_id` int(10) unsigned NOT NULL,
`attack_count` int(10) unsigned NOT NULL,
`record_time` time NOT NULL,
PRIMARY KEY (`record_id`,`target`,`level`,`net_action`),
KEY `auto_id` (`auto_id`),
KEY `index_src_ip` (`src_ip`, `auto_id`),
KEY `index_dst_ip` (`dst_ip`, `auto_id`),
KEY `index_record_time` (`record_time`, `auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgDOSAttackTypeInfo` (
`attack_type` tinyint(3) unsigned NOT NULL,
`name` varchar(32) NOT NULL,
PRIMARY KEY (`attack_type`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgDOSPolicyInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned NOT NULL,
`policy_name` varchar(128) NOT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime NOT NULL,
PRIMARY KEY (`policy_id`), 
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `IYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`src_zone` int(10) unsigned DEFAULT NULL,
`src_ip` int(10) unsigned DEFAULT NULL,
`src_port` smallint(5) unsigned DEFAULT NULL,
`dst_zone` int(10) unsigned DEFAULT NULL,
`dst_ip` int(10) unsigned DEFAULT NULL,
`dst_port` smallint(5) unsigned DEFAULT NULL,
`protocol` tinyint(3) unsigned DEFAULT NULL,
`level` tinyint(3) unsigned DEFAULT NULL,
`net_action` int(10) unsigned DEFAULT NULL,
`target` tinyint(3) unsigned DEFAULT NULL,
`user_crc` int(10) unsigned NOT NULL default '0',
`group_crc` int(10) unsigned NOT NULL default '0',
`hole_id` int(10) unsigned DEFAULT NULL,
`hole_type` tinyint(3) unsigned   DEFAULT NULL,
`policy_id` int(10) unsigned DEFAULT NULL,
`attack_count` int(10) unsigned NOT NULL default '0',
`record_time` time DEFAULT NULL, 
PRIMARY KEY (`record_id`,`level`,`net_action`),
KEY `auto_id` (`auto_id`),
KEY `index_src_ip` (`src_ip`, `auto_id` ),
KEY `index_dst_ip` (`dst_ip`, `auto_id` ),
KEY `index_record_time` (`record_time`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgIPSHoleInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`hole_id` int(10) unsigned 	NOT NULL,
`hole_type` tinyint(3) unsigned DEFAULT NULL,
`hole_name` varchar(128) DEFAULT NULL,
`depict` varchar(128) DEFAULT NULL,
`attack_object` varchar(128) DEFAULT NULL,
`level` tinyint(3) unsigned  DEFAULT NULL,
`action` tinyint(3) unsigned DEFAULT NULL,
`record_time` datetime DEFAULT NULL,
PRIMARY KEY (`hole_id`),
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgIPSHoleType` (
`type_id` tinyint(4) NOT NULL,
`type_name` varchar(128) DEFAULT NULL,
`type_category` tinyint(4) DEFAULT NULL,
PRIMARY KEY (`type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgIPSPolicyInfo` (
`auto_id` int(10) unsigned 	NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned DEFAULT NULL,
`policy_name` varchar(128) DEFAULT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime DEFAULT NULL ,
PRIMARY KEY (`policy_id`),
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `XYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`record_id` int(10) unsigned NOT NULL,
`src_zone` int(10) unsigned NOT NULL,
`src_ip` int(10) unsigned NOT NULL,
`src_port` smallint(5) unsigned NOT NULL,
`dst_zone` int(10) unsigned NOT NULL,
`dst_ip` int(10) unsigned NOT NULL,
`dst_port` smallint(5) unsigned NOT NULL,
`level` tinyint(3) unsigned NOT NULL,
`net_action` tinyint(3) unsigned NOT NULL,
`attack_type` tinyint(3) unsigned NOT NULL,
`policy_id` int(10) unsigned NOT NULL,
`attack_count` int(10) unsigned NOT NULL,
`record_time` time NOT NULL,
`result` text NOT NULL,
PRIMARY KEY (`record_id`,`level`,`net_action`),
KEY `auto_id` (`auto_id`),
KEY `index_src_ip` (`src_ip`, `auto_id`),
KEY `index_dst_ip` (`dst_ip`, `auto_id`),
KEY `index_record_time` (`record_time`, `auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgWAFHoleType`(
`type_id` tinyint(3) unsigned NOT NULL,
`protocol` tinyint(3) unsigned NOT NULL,
`type_name` varchar(128) NOT NULL,
`app_protocol_name` varchar(32) NOT NULL,
`type_category` tinyint(3) unsigned NOT NULL,
PRIMARY KEY(`type_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `CfgWAFPolicyInfo` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`policy_id` int(10) unsigned NOT NULL,
`policy_name` varchar(128) NOT NULL,
`status` tinyint(3) unsigned NOT NULL,
`private` int(10) unsigned DEFAULT NULL,
`record_time` datetime NOT NULL,
PRIMARY KEY (`policy_id`), 
KEY `auto_id` (`auto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidASA5MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
`flag` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`app_crc`,`private_type`,`time`,`flag`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFSA4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
`flag` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`app_crc`,`private_type`,`time`,`flag`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFGA5MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`serv_crc`,`app_crc`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFGA4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`serv_crc`,`app_crc`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFUA3MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`user_crc`,`host_ip`,`serv_crc`,`app_crc`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFUA4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`user_crc`,`host_ip`,`serv_crc`,`app_crc`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFUS3MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`group_crc`,`user_crc`,`host_ip`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`),
KEY `index_host_ip` (`host_ip`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAFUS4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`down_stream_flux` bigint(20) unsigned default '0',
`up_stream_flux` bigint(20) unsigned default '0',
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`group_crc`,`user_crc`,`host_ip`,`private_type`,`time`),
KEY `index_auto_id` (`auto_id`),
KEY `index_host_ip` (`host_ip`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAUU1HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`user_crc`,`host_ip`,`serv_crc`,`app_crc`,`private_type`,`index1`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAUU4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`user_crc`,`host_ip`,`serv_crc`,`app_crc`,`private_type`,`index1`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAGU1HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`serv_crc`,`app_crc`,`private_type`,`index1`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAGU4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`serv_crc`,`app_crc`,`private_type`,`index1`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAUV5MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`index4` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`app_crc`,`group_crc`,`user_crc`,`host_ip`,`private_type`,`index1`,`index4`,`time`),
KEY `index_auto_id` (`auto_id`),
KEY `index_host_ip` (`host_ip`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidAAUV4HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`serv_crc` int(10) unsigned NOT NULL,
`app_crc` int(10) unsigned NOT NULL,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`host_ip` int(10) unsigned NOT NULL,
`private_type` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned default '0',
`rejected_count` int(10) unsigned default '0',
`virus_count` int(10) unsigned default '0',
`index1` int(10) unsigned NOT NULL,
`index4` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`serv_crc`,`app_crc`,`group_crc`,`user_crc`,`host_ip`,`private_type`,`index1`,`index4`,`time`),
KEY `index_auto_id` (`auto_id`),
KEY `index_host_ip` (`host_ip`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidDIHD1HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`group_crc` int(10) unsigned NOT NULL,
`user_crc` int(10) unsigned NOT NULL,
`src_ip` int(10) unsigned DEFAULT NULL,
`dst_ip` int(10) unsigned DEFAULT NULL,
`defend_type` tinyint(3) unsigned DEFAULT NULL,
`attack_type` tinyint(3) unsigned DEFAULT NULL,
`level` tinyint(3) unsigned DEFAULT NULL,
`rejected_count` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned NOT NULL,
`virus_count` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`group_crc`,`user_crc`,`src_ip`,`dst_ip`,`defend_type`,`attack_type`,`level`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidDISD5MYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`src_ip` int(10) unsigned DEFAULT NULL,
`dst_ip` int(10) unsigned DEFAULT NULL,
`defend_type` tinyint(3) unsigned DEFAULT NULL,
`attack_type` tinyint(3) unsigned DEFAULT NULL,
`level` tinyint(3) unsigned DEFAULT NULL,
`rejected_count` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned NOT NULL,
`virus_count` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`src_ip`,`dst_ip`,`defend_type`,`attack_type`,`level`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidDISD1HYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`src_ip` int(10) unsigned DEFAULT NULL,
`dst_ip` int(10) unsigned DEFAULT NULL,
`defend_type` tinyint(3) unsigned DEFAULT NULL,
`attack_type` tinyint(3) unsigned DEFAULT NULL,
`level` tinyint(3) unsigned DEFAULT NULL,
`rejected_count` int(10) unsigned NOT NULL,
`record_count` int(10) unsigned NOT NULL,
`virus_count` int(10) unsigned NOT NULL,
`time` int(4) unsigned NOT NULL,
PRIMARY KEY (`src_ip`,`dst_ip`,`defend_type`,`attack_type`,`level`,`time`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;

CREATE TABLE IF NOT EXISTS `MidADIX1DYYYYMMDD` (
`auto_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
`type` int(10) unsigned NOT NULL,
`level` tinyint(3) unsigned NOT NULL,
`count` int(10) unsigned DEFAULT 0,
PRIMARY KEY (`type`,`level`),
KEY `index_auto_id` (`auto_id`)
)ENGINE=InnoDB DEFAULT CHARSET=latin1;
