/**
 * @name 益寿巴渝后台管理系统
 */
import './style.css';
import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import dayjs from 'dayjs';
import {
  ConfigProvider, Layout, Menu, Avatar, Dropdown, Breadcrumb,
  Card, Row, Col, Statistic, Table, Button, Tag, Space, Input,
  Modal, Form, Select, Upload, Drawer, Tabs, Popconfirm, message,
  Tree, Typography, Radio, Badge, Timeline, Tooltip,
  Cascader, DatePicker, Divider, InputNumber, Progress, Transfer, Rate, Switch, Steps, Checkbox,
} from 'antd';
import {
  DashboardOutlined, UserOutlined, TeamOutlined, FileTextOutlined,
  AppstoreOutlined, ShoppingCartOutlined, CalendarOutlined,
  BellOutlined, FlagOutlined, SafetyOutlined, LogoutOutlined,
  MenuFoldOutlined, MenuUnfoldOutlined, StarOutlined,
  PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined,
  LockOutlined, PhoneOutlined,
  RiseOutlined, FallOutlined, TeamOutlined as GroupOutlined,
  FileImageOutlined, ShopOutlined, TrophyOutlined, ArrowLeftOutlined,
  VideoCameraOutlined, HeartOutlined, MessageOutlined, SearchOutlined,
  ManOutlined, WomanOutlined, MobileOutlined, WarningOutlined,
  FilterOutlined, ReloadOutlined, PlayCircleOutlined, BookOutlined,
  EnvironmentOutlined, ClockCircleOutlined, StopOutlined,
  LikeOutlined, CommentOutlined, UploadOutlined,
  BankOutlined, MoreOutlined, SwapOutlined, CheckCircleOutlined, FireOutlined,
  ShoppingOutlined, PlusCircleOutlined, MinusCircleOutlined, SettingOutlined,
  ShareAltOutlined, TagsOutlined, LinkOutlined, CloseCircleOutlined, OrderedListOutlined, DownloadOutlined, RollbackOutlined, DownOutlined, ExportOutlined, ExclamationCircleFilled, CrownOutlined, SendOutlined, ArrowUpOutlined, ArrowDownOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

// ─── 品牌色 ───────────────────────────────────────────────
const PRIMARY = '#FF6B35';

// ─── Mock 数据 ────────────────────────────────────────────
const USERS = [
  { id: 1, nickname: '张大爷', phone: '138****1234', region: '重庆市渝中区', status: 'active', registerDate: '2025-06-12', postCount: 42, points: 1280, followers: 128, following: 36, gender: 'male', age: 68, lastLogin: '2026-04-06 08:12', device: 'iPhone 14', auths: { wechat: true, alipay: true, qq: false }, tags: ['t1', 't4', 't27'] },
  { id: 2, nickname: '李奶奶', phone: '139****5678', region: '重庆市南岸区', status: 'active', registerDate: '2025-07-03', postCount: 18, points: 860, followers: 64, following: 22, gender: 'female', age: 72, lastLogin: '2026-04-05 14:30', device: 'HUAWEI Mate 60', auths: { wechat: true, alipay: false, qq: false }, tags: ['t2', 't7', 't30'] },
  { id: 3, nickname: '王老汉', phone: '137****9012', region: '重庆市江北区', status: 'banned', registerDate: '2025-08-15', postCount: 5, points: 120, followers: 8, following: 5, gender: 'male', age: 65, lastLogin: '2026-03-20 10:00', device: 'OPPO Reno 10', auths: { wechat: false, alipay: false, qq: false }, tags: ['t12'] },
  { id: 4, nickname: '赵阿姨', phone: '136****3456', region: '重庆市沙坪坝区', status: 'active', registerDate: '2025-09-01', postCount: 67, points: 2340, followers: 312, following: 88, gender: 'female', age: 63, lastLogin: '2026-04-06 09:45', device: 'vivo X100', auths: { wechat: true, alipay: true, qq: true }, tags: ['t1', 't5', 't9', 't29'] },
  { id: 5, nickname: '陈大妈', phone: '135****7890', region: '重庆市九龙坡区', status: 'active', registerDate: '2025-10-20', postCount: 31, points: 980, followers: 97, following: 41, gender: 'female', age: 70, lastLogin: '2026-04-04 16:20', device: 'Xiaomi 14', auths: { wechat: false, alipay: true, qq: false }, tags: ['t2', 't6', 't31'] },
  { id: 6, nickname: '刘师傅', phone: '134****2345', region: '重庆市渝北区', status: 'active', registerDate: '2025-11-08', postCount: 24, points: 760, followers: 156, following: 29, gender: 'male', age: 61, lastLogin: '2026-04-06 07:55', device: 'Samsung S24', auths: { wechat: true, alipay: false, qq: true }, tags: ['t1', 't8', 't10'] },
  { id: 0, nickname: '益寿巴渝官方', phone: '400****0000', region: '重庆市', status: 'active', registerDate: '2025-01-01', postCount: 0, points: 0, followers: 0, following: 0, gender: 'male', age: 0, lastLogin: '2026-07-30 10:00', device: '官方账号', auths: { wechat: false, alipay: false, qq: false }, tags: [], isOfficial: true },
];

// 用户动态 Mock 数据（扩展字段：views/favorites/duration）
const USER_POSTS: Record<number, any[]> = {
  1: [
    { id: 101, type: 'image', title: '今日养生早餐分享', content: '今天做了一份营养丰富的早餐，有燕麦粥、水煮蛋和新鲜水果，大家一起来学习健康饮食吧！', time: '2026-04-01 08:30', likes: 24, comments: 6, favorites: 12, views: 380, status: 'approved' },
    { id: 102, type: 'image', title: '渝中区公园晨练记录', content: '每天早上六点准时到公园晨练，今天打了一套太极拳，感觉精神焕发！', time: '2026-03-28 07:15', likes: 18, comments: 3, favorites: 7, views: 210, status: 'approved' },
    { id: 103, type: 'video', title: '太极拳练习视频', content: '分享一段太极拳练习视频，这是我练习了三年的成果，希望对大家有帮助。', time: '2026-03-20 09:00', likes: 56, comments: 12, favorites: 31, views: 1240, duration: '03:28', status: 'approved' },
    { id: 104, type: 'image', title: '春日花卉摄影', content: '今天在公园拍了一些春天的花，颜色真的太美了，分享给大家！', time: '2026-03-15 10:20', likes: 33, comments: 8, favorites: 15, views: 460, status: 'pending' },
  ],
  2: [
    { id: 201, type: 'image', title: '春日踏青照片', content: '趁着好天气，和老姐妹们一起去南山踏青，空气清新，心情大好！', time: '2026-04-02 10:00', likes: 31, comments: 8, favorites: 14, views: 520, status: 'approved' },
    { id: 202, type: 'image', title: '手工编织作品展示', content: '花了两个月时间编织的毛衣终于完成了，送给孙子当生日礼物。', time: '2026-03-25 14:30', likes: 45, comments: 10, favorites: 22, views: 680, status: 'approved' },
    { id: 203, type: 'video', title: '编织教学：基础针法', content: '教大家最基础的几种编织针法，简单易学，适合零基础的朋友。', time: '2026-03-10 09:00', likes: 62, comments: 18, favorites: 40, views: 1580, duration: '05:12', status: 'approved' },
  ],
  3: [
    { id: 301, type: 'image', title: '某违规内容', content: '（内容已被系统屏蔽）', time: '2026-03-29 08:00', likes: 0, comments: 0, favorites: 0, views: 12, status: 'rejected' },
  ],
  4: [
    { id: 401, type: 'video', title: '广场舞新编舞蹈教学', content: '最新编排的广场舞，融合了民族舞和现代舞元素，节奏欢快，老少皆宜！', time: '2026-04-03 16:00', likes: 128, comments: 34, favorites: 76, views: 3200, duration: '08:45', status: 'approved' },
    { id: 402, type: 'image', title: '重阳节活动现场', content: '参加了社区组织的重阳节活动，现场热闹非凡，大家一起包饺子、唱歌跳舞。', time: '2026-03-30 11:00', likes: 67, comments: 15, favorites: 28, views: 890, status: 'approved' },
    { id: 403, type: 'image', title: '社区活动合影', content: '和广场舞队的姐妹们合影留念，我们队伍越来越壮大了！', time: '2026-03-22 15:00', likes: 42, comments: 9, favorites: 18, views: 560, status: 'approved' },
    { id: 404, type: 'video', title: '五月花广场舞完整版', content: '五月花广场舞完整版教学，共分三个部分，今天先分享第一部分。', time: '2026-03-10 14:00', likes: 95, comments: 27, favorites: 58, views: 2100, duration: '06:30', status: 'pending' },
  ],
  5: [
    { id: 501, type: 'image', title: '家常菜谱分享', content: '今天分享一道简单好吃的家常菜——番茄炒蛋，食材简单，营养丰富，老人小孩都爱吃。', time: '2026-04-01 12:00', likes: 19, comments: 5, favorites: 9, views: 310, status: 'approved' },
    { id: 502, type: 'image', title: '清明节踏青记录', content: '清明节和家人一起去郊外踏青，空气清新，心情愉快。', time: '2026-03-20 15:00', likes: 14, comments: 3, favorites: 6, views: 180, status: 'approved' },
  ],
  6: [
    { id: 601, type: 'video', title: '太极二十四式教学', content: '完整的太极二十四式教学视频，动作分解详细，适合初学者跟练。', time: '2026-03-31 09:30', likes: 89, comments: 22, favorites: 54, views: 2680, duration: '12:15', status: 'approved' },
    { id: 602, type: 'image', title: '钓鱼收获分享', content: '今天在嘉陵江边钓了一上午，收获颇丰，晚上炖鱼汤喝！', time: '2026-03-26 17:00', likes: 33, comments: 7, favorites: 11, views: 420, status: 'approved' },
    { id: 603, type: 'video', title: '陈氏太极拳第一路', content: '陈氏太极拳第一路完整演示，这是我练习了五年的成果，请大家多多指教。', time: '2026-03-15 10:00', likes: 112, comments: 31, favorites: 68, views: 3450, duration: '18:40', status: 'approved' },
  ],
};

// 用户关注/粉丝 Mock 数据
const USER_FOLLOWS: Record<number, any[]> = {
  1: [
    { id: 4, nickname: '赵阿姨', region: '重庆市沙坪坝区', postCount: 67, status: 'active' },
    { id: 6, nickname: '刘师傅', region: '重庆市渝北区', postCount: 24, status: 'active' },
  ],
  4: [
    { id: 1, nickname: '张大爷', region: '重庆市渝中区', postCount: 42, status: 'active' },
    { id: 2, nickname: '李奶奶', region: '重庆市南岸区', postCount: 18, status: 'active' },
    { id: 6, nickname: '刘师傅', region: '重庆市渝北区', postCount: 24, status: 'active' },
  ],
  6: [
    { id: 1, nickname: '张大爷', region: '重庆市渝中区', postCount: 42, status: 'active' },
    { id: 4, nickname: '赵阿姨', region: '重庆市沙坪坝区', postCount: 67, status: 'active' },
  ],
};

const USER_FANS: Record<number, any[]> = {
  1: [
    { id: 2, nickname: '李奶奶', region: '重庆市南岸区', postCount: 18, status: 'active' },
    { id: 4, nickname: '赵阿姨', region: '重庆市沙坪坝区', postCount: 67, status: 'active' },
    { id: 5, nickname: '陈大妈', region: '重庆市九龙坡区', postCount: 31, status: 'active' },
  ],
  4: [
    { id: 1, nickname: '张大爷', region: '重庆市渝中区', postCount: 42, status: 'active' },
    { id: 5, nickname: '陈大妈', region: '重庆市九龙坡区', postCount: 31, status: 'active' },
    { id: 6, nickname: '刘师傅', region: '重庆市渝北区', postCount: 24, status: 'active' },
  ],
  6: [
    { id: 1, nickname: '张大爷', region: '重庆市渝中区', postCount: 42, status: 'active' },
    { id: 4, nickname: '赵阿姨', region: '重庆市沙坪坝区', postCount: 67, status: 'active' },
  ],
};

// 用户登录日志
const USER_LOGIN_LOGS: Record<number, any[]> = {
  1: [
    { time: '2026-04-06 08:12', device: 'iPhone 14', ip: '113.246.xxx.xxx', location: '重庆市渝中区' },
    { time: '2026-04-05 07:58', device: 'iPhone 14', ip: '113.246.xxx.xxx', location: '重庆市渝中区' },
    { time: '2026-04-04 08:30', device: 'iPhone 14', ip: '113.246.xxx.xxx', location: '重庆市渝中区' },
    { time: '2026-04-03 09:10', device: 'iPhone 14', ip: '113.246.xxx.xxx', location: '重庆市渝中区' },
    { time: '2026-04-02 08:05', device: 'iPhone 14', ip: '113.246.xxx.xxx', location: '重庆市渝中区' },
  ],
  3: [
    { time: '2026-03-20 10:00', device: 'OPPO Reno 10', ip: '171.221.xxx.xxx', location: '重庆市江北区' },
    { time: '2026-03-18 14:22', device: 'OPPO Reno 10', ip: '171.221.xxx.xxx', location: '重庆市江北区' },
  ],
};

// 用户封禁记录
const USER_BAN_LOGS: Record<number, any[]> = {
  3: [
    { time: '2026-03-29 10:30', reason: '发布违规内容（含虚假健康信息）', operator: 'auditor01', duration: '永久封禁', status: 'active' },
  ],
};

// 用户积分流水（按用户ID索引）
const USER_POINTS_RECORDS: Record<number, any[]> = {
  1: [
    { id: 1, type: 'earn', amount: 10, reason: '每日签到', time: '2026-04-06 08:12', balance: 1280 },
    { id: 2, type: 'earn', amount: 20, reason: '发布图文', time: '2026-04-01 08:35', balance: 1270 },
    { id: 3, type: 'earn', amount: 10, reason: '每日签到', time: '2026-04-01 08:12', balance: 1250 },
    { id: 4, type: 'spend', amount: 100, reason: '积分兑换优惠券', time: '2026-03-28 14:00', balance: 1240 },
    { id: 5, type: 'earn', amount: 50, reason: '参与活动', time: '2026-03-25 10:00', balance: 1340 },
  ],
  2: [
    { id: 1, type: 'earn', amount: 10, reason: '每日签到', time: '2026-04-05 09:00', balance: 860 },
    { id: 2, type: 'earn', amount: 30, reason: '发布视频', time: '2026-03-10 09:05', balance: 850 },
    { id: 3, type: 'earn', amount: 200, reason: '完善个人资料', time: '2026-03-01 10:00', balance: 820 },
  ],
  3: [
    { id: 1, type: 'spend', amount: 100, reason: '积分兑换优惠券', time: '2026-03-15 10:15', balance: 120 },
    { id: 2, type: 'earn', amount: 10, reason: '每日签到', time: '2026-03-10 08:00', balance: 220 },
  ],
  4: [
    { id: 1, type: 'earn', amount: 30, reason: '发布视频', time: '2026-04-03 16:05', balance: 2340 },
    { id: 2, type: 'earn', amount: 50, reason: '参与活动', time: '2026-03-30 11:05', balance: 2310 },
    { id: 3, type: 'admin', amount: 500, reason: '管理员手动发放（优质创作者奖励）', time: '2026-03-20 17:00', balance: 2260 },
    { id: 4, type: 'spend', amount: 200, reason: '积分兑换礼品', time: '2026-03-15 15:44', balance: 1760 },
    { id: 5, type: 'earn', amount: 10, reason: '每日签到', time: '2026-03-01 08:00', balance: 1960 },
  ],
  5: [
    { id: 1, type: 'earn', amount: 20, reason: '发布图文', time: '2026-04-01 12:05', balance: 980 },
    { id: 2, type: 'earn', amount: 50, reason: '参与活动', time: '2026-03-25 11:00', balance: 960 },
    { id: 3, type: 'earn', amount: 10, reason: '每日签到', time: '2026-03-20 08:00', balance: 910 },
  ],
  6: [
    { id: 1, type: 'earn', amount: 30, reason: '发布视频', time: '2026-03-31 09:35', balance: 760 },
    { id: 2, type: 'earn', amount: 20, reason: '发布图文', time: '2026-03-26 17:05', balance: 730 },
    { id: 3, type: 'admin', amount: 500, reason: '管理员手动发放（优质创作者奖励）', time: '2026-03-31 17:00', balance: 710 },
    { id: 4, type: 'spend', amount: 200, reason: '积分兑换礼品', time: '2026-03-10 10:00', balance: 210 },
  ],
};

const ORGS = [
  { key: 'root', title: '益寿巴渝平台', icon: <BankOutlined />, children: [
    { key: 'org1', title: '渝中区老年大学', icon: <BankOutlined />, children: [
      { key: 'org1-1', title: '书法班', icon: <BankOutlined /> },
      { key: 'org1-2', title: '太极班', icon: <BankOutlined /> },
    ]},
    { key: 'org2', title: '南岸区夕阳红协会', icon: <BankOutlined />, children: [
      { key: 'org2-1', title: '广场舞队', icon: <BankOutlined /> },
    ]},
    { key: 'org3', title: '江北区长者中心', icon: <BankOutlined /> },
  ]},
];

const ORG_MEMBERS: Record<string, any[]> = {
  root: [
    { id: 1, name: '平台管理员', role: '成员', phone: '138****0000', status: 'active' },
    { id: 2, name: '张大爷', role: '成员', phone: '138****1234', status: 'active' },
    { id: 3, name: '李奶奶', role: '成员', phone: '139****5678', status: 'active' },
    { id: 4, name: '赵阿姨', role: '成员', phone: '136****3456', status: 'active' },
    { id: 5, name: '陈大妈', role: '成员', phone: '135****7890', status: 'active' },
    { id: 6, name: '刘师傅', role: '成员', phone: '134****2345', status: 'active' },
    { id: 7, name: '王老汉', role: '成员', phone: '137****9012', status: 'banned' },
    { id: 8, name: '孙大爷', role: '成员', phone: '133****1111', status: 'active' },
    { id: 9, name: '周阿姨', role: '成员', phone: '132****2222', status: 'active' },
  ],
  org1: [
    { id: 2, name: '张大爷', role: '成员', phone: '138****1234', status: 'active' },
    { id: 3, name: '李奶奶', role: '成员', phone: '139****5678', status: 'active' },
  ],
  org2: [
    { id: 4, name: '赵阿姨', role: '成员', phone: '136****3456', status: 'active' },
    { id: 5, name: '陈大妈', role: '成员', phone: '135****7890', status: 'active' },
  ],
  org3: [
    { id: 6, name: '刘师傅', role: '成员', phone: '134****2345', status: 'active' },
  ],
  'org1-1': [{ id: 7, name: '王老汉', role: '成员', phone: '137****9012', status: 'banned' }],
  'org1-2': [{ id: 8, name: '孙大爷', role: '成员', phone: '133****1111', status: 'active' }],
  'org2-1': [{ id: 9, name: '周阿姨', role: '成员', phone: '132****2222', status: 'active' }],
};

const CIRCLES = [
  { id: 1, name: '广场舞爱好者', category: '兴趣爱好', cover: '', description: '热爱广场舞的朋友们聚集地，分享舞蹈技巧和快乐', memberCount: 1284, postCount: 3420, activityCount: 8, status: 'normal', admins: ['赵阿姨', '陈大妈'], createTime: '2025-08-15 10:00', creator: '赵阿姨', joinType: 'public', activeToday: 156, newThisWeek: 23 },
  { id: 2, name: '养生交流圈', category: '健康养生', cover: '', description: '分享养生知识，交流健康生活方式', memberCount: 986, postCount: 2108, activityCount: 5, status: 'normal', admins: ['张大爷'], createTime: '2025-09-20 14:30', creator: '张大爷', joinType: 'public', activeToday: 98, newThisWeek: 15 },
  { id: 3, name: '书法天地', category: '文化艺术', cover: '', description: '书法爱好者的交流平台，传承中华书法艺术', memberCount: 542, postCount: 1320, activityCount: 3, status: 'normal', admins: ['李奶奶'], createTime: '2025-07-10 09:00', creator: '李奶奶', joinType: 'approval', activeToday: 45, newThisWeek: 8 },
  { id: 4, name: '太极功夫', category: '运动健身', cover: '', description: '太极拳爱好者的练习交流圈', memberCount: 421, postCount: 890, activityCount: 2, status: 'normal', admins: ['孙大爷'], createTime: '2025-10-05 16:00', creator: '孙大爷', joinType: 'public', activeToday: 32, newThisWeek: 5 },
  { id: 5, name: '钓鱼达人', category: '兴趣爱好', cover: '', description: '钓鱼爱好者的天堂，分享钓鱼技巧和渔获', memberCount: 318, postCount: 654, activityCount: 4, status: 'normal', admins: ['刘师傅'], createTime: '2025-11-12 11:00', creator: '刘师傅', joinType: 'public', activeToday: 28, newThisWeek: 6 },
  { id: 6, name: '红歌传唱', category: '文化艺术', cover: '', description: '传唱经典红歌，弘扬红色文化', memberCount: 765, postCount: 1890, activityCount: 6, status: 'normal', admins: ['王老汉', '周阿姨'], createTime: '2025-06-18 15:30', creator: '王老汉', joinType: 'public', activeToday: 67, newThisWeek: 12 },
  { id: 7, name: '摄影俱乐部', category: '兴趣爱好', cover: '', description: '用镜头记录美好生活，分享摄影作品和技巧', memberCount: 623, postCount: 1456, activityCount: 7, status: 'normal', admins: ['陈大妈'], createTime: '2025-09-01 10:30', creator: '陈大妈', joinType: 'public', activeToday: 52, newThisWeek: 9 },
  { id: 8, name: '社区志愿者', category: '社区服务', cover: '', description: '热心公益的志愿者们，为社区贡献力量', memberCount: 234, postCount: 567, activityCount: 12, status: 'normal', admins: ['李奶奶'], createTime: '2025-12-03 09:00', creator: '李奶奶', joinType: 'approval', activeToday: 18, newThisWeek: 4 },
  { id: 9, name: '棋牌娱乐', category: '兴趣爱好', cover: '', description: '象棋、围棋、麻将爱好者的交流圈', memberCount: 892, postCount: 2345, activityCount: 5, status: 'normal', admins: ['刘师傅', '王老汉'], createTime: '2025-08-28 14:00', creator: '刘师傅', joinType: 'public', activeToday: 78, newThisWeek: 11 },
  { id: 10, name: '园艺种植', category: '兴趣爱好', cover: '', description: '分享种植经验，交流园艺心得', memberCount: 456, postCount: 1123, activityCount: 4, status: 'disabled', admins: [], createTime: '2025-10-20 11:30', creator: '冯奶奶', joinType: 'public', activeToday: 0, newThisWeek: 0 },
];

const CIRCLE_MEMBERS = [
  // 广场舞爱好者 (circleId: 1) - 7人
  { id: 1, circleId: 1, userId: 4, userName: '赵阿姨', avatar: '', role: 'admin', joinTime: '2025-08-15 10:00', postCount: 156, lastActive: '2026-04-06 10:30', status: 'active' },
  { id: 2, circleId: 1, userId: 5, userName: '陈大妈', avatar: '', role: 'admin', joinTime: '2025-08-15 10:05', postCount: 134, lastActive: '2026-04-06 09:15', status: 'active' },
  { id: 3, circleId: 1, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-08-16 14:20', postCount: 89, lastActive: '2026-04-05 16:40', status: 'active' },
  { id: 4, circleId: 1, userId: 3, userName: '李奶奶', avatar: '', role: 'member', joinTime: '2025-08-18 09:30', postCount: 67, lastActive: '2026-04-06 08:20', status: 'active' },
  { id: 5, circleId: 1, userId: 9, userName: '周阿姨', avatar: '', role: 'member', joinTime: '2025-08-20 11:00', postCount: 45, lastActive: '2026-04-04 15:30', status: 'active' },
  { id: 6, circleId: 1, userId: 10, userName: '吴大爷', avatar: '', role: 'member', joinTime: '2025-09-01 10:00', postCount: 23, lastActive: '2026-03-28 12:00', status: 'silent' },
  { id: 7, circleId: 1, userId: 11, userName: '郑奶奶', avatar: '', role: 'member', joinTime: '2025-09-15 16:30', postCount: 12, lastActive: '2026-03-15 09:00', status: 'silent' },

  // 养生交流圈 (circleId: 2) - 5人
  { id: 8, circleId: 2, userId: 2, userName: '张大爷', avatar: '', role: 'admin', joinTime: '2025-09-20 14:30', postCount: 198, lastActive: '2026-04-06 11:00', status: 'active' },
  { id: 9, circleId: 2, userId: 3, userName: '李奶奶', avatar: '', role: 'member', joinTime: '2025-09-21 10:00', postCount: 145, lastActive: '2026-04-06 09:45', status: 'active' },
  { id: 10, circleId: 2, userId: 6, userName: '刘师傅', avatar: '', role: 'member', joinTime: '2025-09-25 15:20', postCount: 87, lastActive: '2026-04-05 14:30', status: 'active' },
  { id: 11, circleId: 2, userId: 8, userName: '孙大爷', avatar: '', role: 'member', joinTime: '2025-10-02 09:00', postCount: 56, lastActive: '2026-04-03 16:20', status: 'active' },
  { id: 12, circleId: 2, userId: 12, userName: '冯奶奶', avatar: '', role: 'member', joinTime: '2025-10-15 14:30', postCount: 34, lastActive: '2026-03-20 11:00', status: 'silent' },

  // 书法天地 (circleId: 3) - 6人
  { id: 13, circleId: 3, userId: 3, userName: '李奶奶', avatar: '', role: 'admin', joinTime: '2025-07-10 09:00', postCount: 234, lastActive: '2026-04-06 10:15', status: 'active' },
  { id: 14, circleId: 3, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-07-12 11:30', postCount: 156, lastActive: '2026-04-05 16:00', status: 'active' },
  { id: 15, circleId: 3, userId: 7, userName: '王老汉', avatar: '', role: 'member', joinTime: '2025-07-15 14:00', postCount: 98, lastActive: '2026-04-04 10:30', status: 'active' },
  { id: 16, circleId: 3, userId: 9, userName: '周阿姨', avatar: '', role: 'member', joinTime: '2025-07-20 10:00', postCount: 67, lastActive: '2026-04-05 09:15', status: 'active' },
  { id: 17, circleId: 3, userId: 11, userName: '郑奶奶', avatar: '', role: 'member', joinTime: '2025-08-01 15:30', postCount: 45, lastActive: '2026-03-25 14:00', status: 'silent' },
  { id: 18, circleId: 3, userId: 13, userName: '何大爷', avatar: '', role: 'member', joinTime: '2025-08-10 11:00', postCount: 23, lastActive: '2026-03-18 10:30', status: 'silent' },

  // 太极功夫 (circleId: 4) - 4人
  { id: 19, circleId: 4, userId: 8, userName: '孙大爷', avatar: '', role: 'admin', joinTime: '2025-10-05 16:00', postCount: 123, lastActive: '2026-04-06 08:30', status: 'active' },
  { id: 20, circleId: 4, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-10-08 10:00', postCount: 89, lastActive: '2026-04-05 15:20', status: 'active' },
  { id: 21, circleId: 4, userId: 7, userName: '王老汉', avatar: '', role: 'member', joinTime: '2025-10-12 14:30', postCount: 56, lastActive: '2026-04-04 11:00', status: 'active' },
  { id: 22, circleId: 4, userId: 10, userName: '吴大爷', avatar: '', role: 'member', joinTime: '2025-10-20 09:00', postCount: 34, lastActive: '2026-03-30 16:00', status: 'active' },

  // 钓鱼达人 (circleId: 5) - 5人
  { id: 23, circleId: 5, userId: 6, userName: '刘师傅', avatar: '', role: 'admin', joinTime: '2025-11-12 11:00', postCount: 178, lastActive: '2026-04-06 09:45', status: 'active' },
  { id: 24, circleId: 5, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-11-15 14:00', postCount: 98, lastActive: '2026-04-05 10:30', status: 'active' },
  { id: 25, circleId: 5, userId: 7, userName: '王老汉', avatar: '', role: 'member', joinTime: '2025-11-18 10:30', postCount: 67, lastActive: '2026-04-04 15:00', status: 'active' },
  { id: 26, circleId: 5, userId: 10, userName: '吴大爷', avatar: '', role: 'member', joinTime: '2025-11-25 16:00', postCount: 45, lastActive: '2026-04-03 11:20', status: 'active' },
  { id: 27, circleId: 5, userId: 13, userName: '何大爷', avatar: '', role: 'member', joinTime: '2025-12-01 09:00', postCount: 23, lastActive: '2026-03-28 14:30', status: 'silent' },

  // 红歌传唱 (circleId: 6) - 6人
  { id: 28, circleId: 6, userId: 7, userName: '王老汉', avatar: '', role: 'admin', joinTime: '2025-06-18 15:30', postCount: 189, lastActive: '2026-04-06 10:00', status: 'active' },
  { id: 29, circleId: 6, userId: 9, userName: '周阿姨', avatar: '', role: 'admin', joinTime: '2025-06-18 15:35', postCount: 156, lastActive: '2026-04-06 09:30', status: 'active' },
  { id: 30, circleId: 6, userId: 3, userName: '李奶奶', avatar: '', role: 'member', joinTime: '2025-06-20 10:00', postCount: 123, lastActive: '2026-04-05 14:20', status: 'active' },
  { id: 31, circleId: 6, userId: 4, userName: '赵阿姨', avatar: '', role: 'member', joinTime: '2025-06-22 11:30', postCount: 98, lastActive: '2026-04-05 11:00', status: 'active' },
  { id: 32, circleId: 6, userId: 5, userName: '陈大妈', avatar: '', role: 'member', joinTime: '2025-06-25 14:00', postCount: 67, lastActive: '2026-04-04 16:30', status: 'active' },
  { id: 33, circleId: 6, userId: 11, userName: '郑奶奶', avatar: '', role: 'member', joinTime: '2025-07-01 10:00', postCount: 34, lastActive: '2026-03-22 09:00', status: 'silent' },

  // 摄影俱乐部 (circleId: 7) - 5人
  { id: 34, circleId: 7, userId: 5, userName: '陈大妈', avatar: '', role: 'admin', joinTime: '2025-09-01 10:30', postCount: 167, lastActive: '2026-04-06 11:15', status: 'active' },
  { id: 35, circleId: 7, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-09-03 14:00', postCount: 112, lastActive: '2026-04-05 15:45', status: 'active' },
  { id: 36, circleId: 7, userId: 6, userName: '刘师傅', avatar: '', role: 'member', joinTime: '2025-09-05 11:00', postCount: 89, lastActive: '2026-04-05 10:20', status: 'active' },
  { id: 37, circleId: 7, userId: 8, userName: '孙大爷', avatar: '', role: 'member', joinTime: '2025-09-10 16:30', postCount: 56, lastActive: '2026-04-03 14:00', status: 'active' },
  { id: 38, circleId: 7, userId: 12, userName: '冯奶奶', avatar: '', role: 'member', joinTime: '2025-09-15 09:00', postCount: 34, lastActive: '2026-03-26 11:30', status: 'silent' },

  // 社区志愿者 (circleId: 8) - 4人
  { id: 39, circleId: 8, userId: 3, userName: '李奶奶', avatar: '', role: 'admin', joinTime: '2025-12-03 09:00', postCount: 145, lastActive: '2026-04-06 08:45', status: 'active' },
  { id: 40, circleId: 8, userId: 4, userName: '赵阿姨', avatar: '', role: 'member', joinTime: '2025-12-05 10:30', postCount: 98, lastActive: '2026-04-05 16:00', status: 'active' },
  { id: 41, circleId: 8, userId: 9, userName: '周阿姨', avatar: '', role: 'member', joinTime: '2025-12-08 14:00', postCount: 67, lastActive: '2026-04-04 10:15', status: 'active' },
  { id: 42, circleId: 8, userId: 11, userName: '郑奶奶', avatar: '', role: 'member', joinTime: '2025-12-12 11:00', postCount: 45, lastActive: '2026-04-02 15:30', status: 'active' },

  // 棋牌娱乐 (circleId: 9) - 6人
  { id: 43, circleId: 9, userId: 6, userName: '刘师傅', avatar: '', role: 'admin', joinTime: '2025-08-28 14:00', postCount: 201, lastActive: '2026-04-06 10:45', status: 'active' },
  { id: 44, circleId: 9, userId: 7, userName: '王老汉', avatar: '', role: 'admin', joinTime: '2025-08-28 14:05', postCount: 178, lastActive: '2026-04-06 09:20', status: 'active' },
  { id: 45, circleId: 9, userId: 2, userName: '张大爷', avatar: '', role: 'member', joinTime: '2025-08-30 10:00', postCount: 134, lastActive: '2026-04-05 14:30', status: 'active' },
  { id: 46, circleId: 9, userId: 8, userName: '孙大爷', avatar: '', role: 'member', joinTime: '2025-09-02 11:30', postCount: 98, lastActive: '2026-04-05 11:15', status: 'active' },
  { id: 47, circleId: 9, userId: 10, userName: '吴大爷', avatar: '', role: 'member', joinTime: '2025-09-05 15:00', postCount: 67, lastActive: '2026-04-04 16:00', status: 'active' },
  { id: 48, circleId: 9, userId: 13, userName: '何大爷', avatar: '', role: 'member', joinTime: '2025-09-10 09:30', postCount: 45, lastActive: '2026-03-29 10:00', status: 'silent' },
];

const CIRCLE_POSTS = [
  // 广场舞爱好者 (circleId: 1) - 8条
  { id: 1, circleId: 1, type: 'image', title: '今日广场舞新动作教学', author: '赵阿姨', authorId: 4, createTime: '2026-04-06 09:30', likes: 156, comments: 34, views: 892, status: 'pinned', isPinned: true },
  { id: 2, circleId: 1, type: 'video', title: '五一晚会节目预演视频', author: '陈大妈', authorId: 5, createTime: '2026-04-05 16:20', likes: 234, comments: 56, views: 1245, status: 'pinned', isPinned: true },
  { id: 3, circleId: 1, type: 'image', title: '广场舞队服装设计方案', author: '张大爷', authorId: 2, createTime: '2026-04-05 14:10', likes: 89, comments: 23, views: 567, status: 'normal', isPinned: false },
  { id: 4, circleId: 1, type: 'image', title: '上周汇演精彩瞬间回顾', author: '李奶奶', authorId: 3, createTime: '2026-04-04 11:00', likes: 178, comments: 45, views: 923, status: 'normal', isPinned: false },
  { id: 5, circleId: 1, type: 'image', title: '新成员自我介绍', author: '周阿姨', authorId: 9, createTime: '2026-04-03 10:30', likes: 67, comments: 12, views: 345, status: 'normal', isPinned: false },
  { id: 6, circleId: 1, type: 'video', title: '广场舞基础步伐教学', author: '赵阿姨', authorId: 4, createTime: '2026-04-02 14:20', likes: 145, comments: 38, views: 756, status: 'normal', isPinned: false },
  { id: 7, circleId: 1, type: 'image', title: '舞蹈队新队服投票', author: '陈大妈', authorId: 5, createTime: '2026-04-01 10:15', likes: 98, comments: 67, views: 634, status: 'normal', isPinned: false },
  { id: 8, circleId: 1, type: 'image', title: '违规广告内容', author: '测试用户', authorId: 99, createTime: '2026-03-30 10:00', likes: 0, comments: 0, views: 12, status: 'deleted', isPinned: false },

  // 养生交流圈 (circleId: 2) - 7条
  { id: 9, circleId: 2, type: 'image', title: '春季养生食谱分享', author: '张大爷', authorId: 2, createTime: '2026-04-06 08:45', likes: 267, comments: 78, views: 1456, status: 'pinned', isPinned: true },
  { id: 10, circleId: 2, type: 'image', title: '中医养生讲座笔记整理', author: '李奶奶', authorId: 3, createTime: '2026-04-05 15:30', likes: 198, comments: 56, views: 1023, status: 'normal', isPinned: false },
  { id: 11, circleId: 2, type: 'video', title: '八段锦教学视频', author: '刘师傅', authorId: 6, createTime: '2026-04-04 09:20', likes: 345, comments: 89, views: 1890, status: 'normal', isPinned: false },
  { id: 12, circleId: 2, type: 'image', title: '养生茶配方推荐', author: '张大爷', authorId: 2, createTime: '2026-04-03 14:00', likes: 156, comments: 34, views: 789, status: 'normal', isPinned: false },
  { id: 13, circleId: 2, type: 'image', title: '春季养生注意事项', author: '孙大爷', authorId: 8, createTime: '2026-04-02 11:30', likes: 123, comments: 28, views: 567, status: 'normal', isPinned: false },
  { id: 14, circleId: 2, type: 'video', title: '太极养生功法演示', author: '刘师傅', authorId: 6, createTime: '2026-04-01 16:00', likes: 189, comments: 45, views: 923, status: 'normal', isPinned: false },
  { id: 15, circleId: 2, type: 'image', title: '养生药膳制作方法', author: '李奶奶', authorId: 3, createTime: '2026-03-31 10:20', likes: 134, comments: 32, views: 678, status: 'normal', isPinned: false },

  // 书法天地 (circleId: 3) - 6条
  { id: 16, circleId: 3, type: 'image', title: '本周书法作品展示', author: '李奶奶', authorId: 3, createTime: '2026-04-06 10:00', likes: 234, comments: 45, views: 1123, status: 'pinned', isPinned: true },
  { id: 17, circleId: 3, type: 'image', title: '楷书基础笔画练习心得', author: '张大爷', authorId: 2, createTime: '2026-04-05 11:30', likes: 123, comments: 28, views: 678, status: 'normal', isPinned: false },
  { id: 18, circleId: 3, type: 'image', title: '行书临摹技巧分享', author: '王老汉', authorId: 7, createTime: '2026-04-04 15:20', likes: 167, comments: 34, views: 845, status: 'normal', isPinned: false },
  { id: 19, circleId: 3, type: 'image', title: '颜真卿楷书临摹作品', author: '周阿姨', authorId: 9, createTime: '2026-04-03 09:45', likes: 145, comments: 29, views: 734, status: 'normal', isPinned: false },
  { id: 20, circleId: 3, type: 'video', title: '书法执笔姿势讲解', author: '李奶奶', authorId: 3, createTime: '2026-04-02 14:30', likes: 198, comments: 52, views: 1012, status: 'normal', isPinned: false },
  { id: 21, circleId: 3, type: 'image', title: '草书入门练习', author: '张大爷', authorId: 2, createTime: '2026-04-01 11:00', likes: 112, comments: 23, views: 589, status: 'normal', isPinned: false },

  // 太极功夫 (circleId: 4) - 5条
  { id: 22, circleId: 4, type: 'video', title: '太极拳24式完整演示', author: '孙大爷', authorId: 8, createTime: '2026-04-06 08:15', likes: 278, comments: 67, views: 1456, status: 'pinned', isPinned: true },
  { id: 23, circleId: 4, type: 'image', title: '太极拳基本功练习要点', author: '张大爷', authorId: 2, createTime: '2026-04-05 10:30', likes: 156, comments: 34, views: 823, status: 'normal', isPinned: false },
  { id: 24, circleId: 4, type: 'video', title: '太极推手技巧讲解', author: '孙大爷', authorId: 8, createTime: '2026-04-04 14:20', likes: 189, comments: 45, views: 967, status: 'normal', isPinned: false },
  { id: 25, circleId: 4, type: 'image', title: '太极拳练习心得分享', author: '王老汉', authorId: 7, createTime: '2026-04-03 11:45', likes: 123, comments: 28, views: 645, status: 'normal', isPinned: false },
  { id: 26, circleId: 4, type: 'image', title: '太极拳呼吸法要领', author: '吴大爷', authorId: 10, createTime: '2026-04-02 09:30', likes: 98, comments: 19, views: 534, status: 'normal', isPinned: false },

  // 钓鱼达人 (circleId: 5) - 6条
  { id: 27, circleId: 5, type: 'image', title: '春季钓鱼技巧分享', author: '刘师傅', authorId: 6, createTime: '2026-04-06 07:30', likes: 234, comments: 56, views: 1234, status: 'pinned', isPinned: true },
  { id: 28, circleId: 5, type: 'image', title: '今日渔获展示', author: '张大爷', authorId: 2, createTime: '2026-04-05 16:45', likes: 178, comments: 43, views: 892, status: 'normal', isPinned: false },
  { id: 29, circleId: 5, type: 'video', title: '钓鱼装备选购指南', author: '刘师傅', authorId: 6, createTime: '2026-04-04 10:20', likes: 156, comments: 38, views: 756, status: 'normal', isPinned: false },
  { id: 30, circleId: 5, type: 'image', title: '钓鱼饵料配方推荐', author: '王老汉', authorId: 7, createTime: '2026-04-03 14:30', likes: 134, comments: 31, views: 678, status: 'normal', isPinned: false },
  { id: 31, circleId: 5, type: 'image', title: '南山水库钓点推荐', author: '吴大爷', authorId: 10, createTime: '2026-04-02 11:00', likes: 112, comments: 27, views: 589, status: 'normal', isPinned: false },
  { id: 32, circleId: 5, type: 'video', title: '钓鱼抛竿技巧教学', author: '刘师傅', authorId: 6, createTime: '2026-04-01 15:20', likes: 189, comments: 48, views: 923, status: 'normal', isPinned: false },

  // 红歌传唱 (circleId: 6) - 5条
  { id: 33, circleId: 6, type: 'video', title: '《我和我的祖国》合唱', author: '王老汉', authorId: 7, createTime: '2026-04-06 09:00', likes: 312, comments: 78, views: 1567, status: 'pinned', isPinned: true },
  { id: 34, circleId: 6, type: 'image', title: '红歌歌词整理分享', author: '周阿姨', authorId: 9, createTime: '2026-04-05 14:30', likes: 189, comments: 45, views: 923, status: 'normal', isPinned: false },
  { id: 35, circleId: 6, type: 'video', title: '《歌唱祖国》演唱技巧', author: '李奶奶', authorId: 3, createTime: '2026-04-04 10:45', likes: 234, comments: 56, views: 1123, status: 'normal', isPinned: false },
  { id: 36, circleId: 6, type: 'image', title: '红歌演唱会节目单', author: '赵阿姨', authorId: 4, createTime: '2026-04-03 15:20', likes: 156, comments: 38, views: 789, status: 'normal', isPinned: false },
  { id: 37, circleId: 6, type: 'video', title: '红歌合唱排练视频', author: '陈大妈', authorId: 5, createTime: '2026-04-02 11:30', likes: 178, comments: 42, views: 867, status: 'normal', isPinned: false },

  // 摄影俱乐部 (circleId: 7) - 6条
  { id: 38, circleId: 7, type: 'image', title: '春日花卉摄影作品', author: '陈大妈', authorId: 5, createTime: '2026-04-06 10:20', likes: 267, comments: 67, views: 1345, status: 'pinned', isPinned: true },
  { id: 39, circleId: 7, type: 'image', title: '人像摄影技巧分享', author: '张大爷', authorId: 2, createTime: '2026-04-05 14:45', likes: 198, comments: 48, views: 1012, status: 'normal', isPinned: false },
  { id: 40, circleId: 7, type: 'video', title: '相机参数设置教学', author: '刘师傅', authorId: 6, createTime: '2026-04-04 11:30', likes: 234, comments: 56, views: 1156, status: 'normal', isPinned: false },
  { id: 41, circleId: 7, type: 'image', title: '风光摄影作品展示', author: '孙大爷', authorId: 8, createTime: '2026-04-03 09:15', likes: 178, comments: 42, views: 923, status: 'normal', isPinned: false },
  { id: 42, circleId: 7, type: 'image', title: '手机摄影技巧分享', author: '陈大妈', authorId: 5, createTime: '2026-04-02 15:30', likes: 156, comments: 38, views: 789, status: 'normal', isPinned: false },
  { id: 43, circleId: 7, type: 'video', title: '摄影构图基础讲解', author: '张大爷', authorId: 2, createTime: '2026-04-01 10:45', likes: 189, comments: 45, views: 967, status: 'normal', isPinned: false },

  // 社区志愿者 (circleId: 8) - 5条
  { id: 44, circleId: 8, type: 'image', title: '社区清洁活动总结', author: '李奶奶', authorId: 3, createTime: '2026-04-06 08:30', likes: 234, comments: 56, views: 1123, status: 'pinned', isPinned: true },
  { id: 45, circleId: 8, type: 'image', title: '志愿服务心得分享', author: '赵阿姨', authorId: 4, createTime: '2026-04-05 14:20', likes: 178, comments: 43, views: 892, status: 'normal', isPinned: false },
  { id: 46, circleId: 8, type: 'video', title: '社区义诊活动记录', author: '周阿姨', authorId: 9, createTime: '2026-04-04 10:30', likes: 198, comments: 48, views: 1012, status: 'normal', isPinned: false },
  { id: 47, circleId: 8, type: 'image', title: '志愿者招募公告', author: '李奶奶', authorId: 3, createTime: '2026-04-03 11:45', likes: 156, comments: 38, views: 789, status: 'normal', isPinned: false },
  { id: 48, circleId: 8, type: 'image', title: '社区帮扶活动照片', author: '郑奶奶', authorId: 11, createTime: '2026-04-02 15:00', likes: 134, comments: 32, views: 678, status: 'normal', isPinned: false },

  // 棋牌娱乐 (circleId: 9) - 6条
  { id: 49, circleId: 9, type: 'image', title: '象棋残局破解技巧', author: '刘师傅', authorId: 6, createTime: '2026-04-06 09:45', likes: 289, comments: 72, views: 1456, status: 'pinned', isPinned: true },
  { id: 50, circleId: 9, type: 'video', title: '围棋入门教学视频', author: '王老汉', authorId: 7, createTime: '2026-04-05 14:30', likes: 234, comments: 58, views: 1234, status: 'normal', isPinned: false },
  { id: 51, circleId: 9, type: 'image', title: '麻将技巧心得分享', author: '张大爷', authorId: 2, createTime: '2026-04-04 11:20', likes: 198, comments: 48, views: 1023, status: 'normal', isPinned: false },
  { id: 52, circleId: 9, type: 'image', title: '象棋比赛精彩对局', author: '孙大爷', authorId: 8, createTime: '2026-04-03 15:45', likes: 167, comments: 39, views: 867, status: 'normal', isPinned: false },
  { id: 53, circleId: 9, type: 'video', title: '围棋定式讲解', author: '王老汉', authorId: 7, createTime: '2026-04-02 10:30', likes: 189, comments: 45, views: 945, status: 'normal', isPinned: false },
  { id: 54, circleId: 9, type: 'image', title: '棋牌室活动安排', author: '吴大爷', authorId: 10, createTime: '2026-04-01 14:15', likes: 145, comments: 34, views: 723, status: 'normal', isPinned: false },
];

const ACTIVITIES = [
  // 线上活动
  { id: 22, title: '在线书法教学直播', startTime: '2026-05-20 19:00', endTime: '2026-05-20 21:00', location: '', maxEnroll: 500, enrollCount: 8, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '书法大师在线直播教学，讲解楷书基本笔画和结构，适合初学者参加。', notes: '请提前准备好毛笔、墨汁和宣纸\n直播链接将在活动开始前30分钟短信通知\n请保持网络畅通', promotionalImages: [], status: 'ongoing', creator: '运营部-王老师', createTime: '2026-05-01 10:00', activityType: 'online' },
  { id: 23, title: '线上健康知识问答', startTime: '2026-05-25 14:00', endTime: '2026-05-25 16:00', location: '', maxEnroll: 300, enrollCount: 8, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '线上健康知识有奖问答，涵盖常见疾病预防、养生保健等话题，答对送积分。', promotionalImages: [], status: 'pending', creator: '运营部-李医生', createTime: '2026-05-10 09:00', activityType: 'online' },
  { id: 24, title: '空中合唱团排练', startTime: '2026-06-01 15:00', endTime: '2026-06-01 17:00', location: '', maxEnroll: 100, enrollCount: 0, scopeType: 'circle', scope: '养生交流圈', scopeDetail: [2], description: '通过视频会议进行线上合唱排练，专业指挥远程指导，体验全新的合唱方式。', promotionalImages: [], status: 'draft', creator: '运营部-赵阿姨', createTime: '2026-05-20 14:00', activityType: 'online' },
  // 进行中活动
  { id: 1, title: '重阳节健步走活动', startTime: '2026-10-09 08:00', endTime: '2026-10-09 11:00', location: '渝中区人民公园', maxEnroll: 200, enrollCount: 8, scopeType: 'region', scope: '重庆市渝中区', scopeDetail: ['500000', '500103'], description: '重阳节特别活动，组织老年朋友们进行健步走锻炼，增强体质，享受秋日美景。活动结束后有茶话会交流环节。', notes: '请穿着舒适运动鞋\n请自备饮用水\n如遇雨天则顺延至次日', promotionalImages: ['https://picsum.photos/750/400?random=1', 'https://picsum.photos/750/400?random=2'], status: 'ongoing', creator: '运营部-张华', createTime: '2026-09-20 10:00', publishTime: '2026-09-21 09:00' },
  { id: 4, title: '春季太极拳培训班', startTime: '2026-04-10 07:00', endTime: '2026-04-10 09:00', location: '南岸区南滨路江边广场', maxEnroll: 60, enrollCount: 8, scopeType: 'region', scope: '重庆市南岸区', scopeDetail: ['500000', '500108'], description: '专业太极拳教练授课，适合零基础学员。学习24式简化太极拳，强身健体，修身养性。', promotionalImages: ['https://picsum.photos/750/400?random=7'], status: 'ongoing', creator: '运营部-赵强', createTime: '2026-03-15 11:00', publishTime: '2026-03-16 09:00' },
  { id: 5, title: '社区义诊活动', startTime: '2026-04-12 09:00', endTime: '2026-04-12 12:00', location: '江北区观音桥街道社区服务中心', maxEnroll: 150, enrollCount: 89, scopeType: 'region', scope: '重庆市江北区', scopeDetail: ['500000', '500105'], description: '联合多家医院开展免费义诊，提供血压测量、血糖检测、健康咨询等服务。现场发放健康手册。', promotionalImages: ['https://picsum.photos/750/400?random=8', 'https://picsum.photos/750/400?random=9'], status: 'ongoing', creator: '运营部-孙丽', createTime: '2026-03-28 15:00', publishTime: '2026-03-29 10:00' },
  { id: 6, title: '老年智能手机使用培训', startTime: '2026-04-15 14:00', endTime: '2026-04-15 16:00', location: '沙坪坝区老年活动中心', maxEnroll: 40, enrollCount: 38, scopeType: 'org', scope: '沙坪坝区老年协会', scopeDetail: [103], description: '手把手教老年人使用智能手机，包括微信使用、网上购物、健康码操作等实用技能。', promotionalImages: [], status: 'ongoing', creator: '运营部-周敏', createTime: '2026-04-01 10:00', publishTime: '2026-04-02 09:00' },
  { id: 7, title: '端午节包粽子大赛', startTime: '2026-06-01 09:00', endTime: '2026-06-01 12:00', location: '渝北区龙溪街道文化广场', maxEnroll: 80, enrollCount: 72, scopeType: 'region', scope: '重庆市渝北区', scopeDetail: ['500000', '500112'], description: '传统端午节活动，比拼包粽子技艺，评选最佳粽子。活动结束后大家一起品尝粽子，共度佳节。', promotionalImages: ['https://picsum.photos/750/400?random=10'], status: 'ongoing', creator: '运营部-吴涛', createTime: '2026-05-10 09:00', publishTime: '2026-05-11 10:00' },
  { id: 8, title: '摄影技巧分享会', startTime: '2026-04-18 15:00', endTime: '2026-04-18 17:00', location: '九龙坡区文化宫', maxEnroll: 50, enrollCount: 31, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '资深摄影师分享手机摄影技巧，教大家如何拍出好看的照片。现场互动点评学员作品。', promotionalImages: ['https://picsum.photos/750/400?random=11', 'https://picsum.photos/750/400?random=12'], status: 'ongoing', creator: '运营部-郑杰', createTime: '2026-04-05 14:00', publishTime: '2026-04-06 09:00' },
  { id: 10, title: '健康饮食讲座', startTime: '2026-04-20 14:30', endTime: '2026-04-20 16:30', location: '线上直播', maxEnroll: 300, enrollCount: 187, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '营养师讲解老年人健康饮食知识，包括营养搭配、食材选择、烹饪方法等。提供实用食谱参考。', promotionalImages: ['https://picsum.photos/750/400?random=13'], status: 'ongoing', creator: '运营部-何静', createTime: '2026-04-08 11:00', publishTime: '2026-04-09 10:00' },
  { id: 11, title: '社区运动会', startTime: '2026-05-15 08:00', endTime: '2026-05-15 12:00', location: '巴南区体育公园', maxEnroll: 200, enrollCount: 156, scopeType: 'region', scope: '重庆市巴南区', scopeDetail: ['500000', '500113'], description: '社区老年运动会，设有健步走、太极拳、广场舞等比赛项目。增强体质，促进邻里交流。', promotionalImages: ['https://picsum.photos/750/400?random=14', 'https://picsum.photos/750/400?random=15'], status: 'ongoing', creator: '运营部-梁宇', createTime: '2026-04-25 09:00', publishTime: '2026-04-26 10:00' },

  // 已结束活动
  { id: 2, title: '老年书法展览', startTime: '2026-09-15 09:00', endTime: '2026-09-15 17:00', location: '渝中区文化馆三楼展厅', maxEnroll: 100, enrollCount: 56, scopeType: 'org', scope: '渝中区老年大学', scopeDetail: [101, 102], description: '展示老年书法爱好者的优秀作品，弘扬传统文化，促进书法艺术交流。现场有书法名家点评指导。', promotionalImages: ['https://picsum.photos/750/400?random=3'], status: 'finished', creator: '运营部-李明', createTime: '2026-08-25 14:30', publishTime: '2026-08-26 10:00' },
  { id: 3, title: '夏日养生讲座', startTime: '2026-08-20 14:00', endTime: '2026-08-20 16:30', location: '线上直播', maxEnroll: 500, enrollCount: 342, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '邀请中医养生专家讲解夏季养生知识，包括饮食调理、作息安排、运动保健等内容。支持线上观看和互动提问。', promotionalImages: ['https://picsum.photos/750/400?random=4', 'https://picsum.photos/750/400?random=5', 'https://picsum.photos/750/400?random=6'], status: 'finished', creator: '运营部-王芳', createTime: '2026-08-01 09:00', publishTime: '2026-08-02 10:00' },
  { id: 9, title: '中秋诗词朗诵会', startTime: '2026-09-10 19:00', endTime: '2026-09-10 21:00', location: '大渡口区文化艺术中心', maxEnroll: 120, enrollCount: 95, scopeType: 'region', scope: '重庆市大渡口区', scopeDetail: ['500000', '500104'], description: '中秋佳节诗词朗诵活动，朗诵经典诗词，感受传统文化魅力。欢迎朗诵爱好者报名参加。', promotionalImages: [], status: 'finished', creator: '运营部-冯娜', createTime: '2026-08-20 10:00', publishTime: '2026-08-21 09:00' },

  // 未开始活动
  { id: 22, title: '母亲节感恩活动', startTime: '2026-05-10 14:00', endTime: '2026-05-10 17:00', location: '渝中区解放碑广场', maxEnroll: 150, enrollCount: 68, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '母亲节特别活动，为母亲们送上祝福和礼物。现场有文艺表演、亲子互动游戏等环节。', promotionalImages: ['https://picsum.photos/750/400?random=19'], status: 'pending', creator: '运营部-张华', createTime: '2026-04-01 09:00', publishTime: '2026-04-02 10:00' },
  { id: 23, title: '夏季养生茶会', startTime: '2026-06-15 15:00', endTime: '2026-06-15 17:30', location: '南岸区茶文化中心', maxEnroll: 50, enrollCount: 32, scopeType: 'region', scope: '重庆市南岸区', scopeDetail: ['500000', '500108'], description: '夏季养生茶品鉴会，学习夏季养生茶饮知识，品尝多种养生茶。茶艺师现场教学泡茶技巧。', promotionalImages: ['https://picsum.photos/750/400?random=20', 'https://picsum.photos/750/400?random=21'], status: 'pending', creator: '运营部-李明', createTime: '2026-04-03 10:00', publishTime: '2026-04-04 09:00' },
  { id: 24, title: '书画交流会', startTime: '2026-05-20 09:00', endTime: '2026-05-20 12:00', location: '江北区文化艺术中心', maxEnroll: 80, enrollCount: 45, scopeType: 'org', scope: '渝中区老年大学、江北区老年协会', scopeDetail: [101, 104], description: '书画爱好者交流活动，现场创作、互相点评。邀请书画名家现场指导。', promotionalImages: [], status: 'pending', creator: '运营部-王芳', createTime: '2026-04-05 11:00', publishTime: '2026-04-06 10:00' },
  { id: 25, title: '健康体检活动', startTime: '2026-04-25 08:00', endTime: '2026-04-25 12:00', location: '沙坪坝区人民医院', maxEnroll: 100, enrollCount: 87, scopeType: 'region', scope: '重庆市沙坪坝区', scopeDetail: ['500000', '500106'], description: '免费健康体检活动，包括血压、血糖、心电图等常规检查。体检后有医生一对一健康咨询。', promotionalImages: ['https://picsum.photos/750/400?random=22'], status: 'pending', creator: '运营部-赵强', createTime: '2026-04-01 14:00', publishTime: '2026-04-02 09:00' },
  { id: 26, title: '圈子联谊活动', startTime: '2026-05-08 14:00', endTime: '2026-05-08 17:00', location: '渝北区龙湖公园', maxEnroll: 60, enrollCount: 41, scopeType: 'circle', scope: '广场舞爱好者、养生交流圈、书画爱好者', scopeDetail: [1, 2, 3], description: '多个圈子联合举办的户外联谊活动，增进圈友交流，拓展社交圈。现场有游戏互动和茶点。', promotionalImages: ['https://picsum.photos/750/400?random=23'], status: 'pending', creator: '运营部-孙丽', createTime: '2026-04-04 15:00', publishTime: '2026-04-05 10:00' },

  // 草稿活动
  { id: 12, title: '广场舞大赛', startTime: '2026-11-01 14:00', endTime: '2026-11-01 17:00', location: '南岸区南山植物园广场', maxEnroll: 100, enrollCount: 0, scopeType: 'region', scope: '重庆市南岸区', scopeDetail: ['500000', '500108'], description: '全区广场舞队伍大比拼，展示各队风采，评选优秀队伍。设有一二三等奖和优秀组织奖。', promotionalImages: [], status: 'draft', creator: '运营部-张华', createTime: '2026-04-05 16:00' },
  { id: 13, title: '老年合唱团招募', startTime: '2026-04-25 09:00', endTime: '2026-04-25 11:00', location: '渝中区文化馆音乐厅', maxEnroll: 60, enrollCount: 0, scopeType: 'org', scope: '渝中区老年大学', scopeDetail: [101], description: '组建老年合唱团，定期排练演出。欢迎热爱唱歌的老年朋友加入，不要求专业基础。', promotionalImages: [], status: 'draft', creator: '运营部-李明', createTime: '2026-04-06 10:30' },
  { id: 14, title: '春游踏青活动', startTime: '2026-04-28 08:00', endTime: '2026-04-28 17:00', location: '北碚区缙云山风景区', maxEnroll: 80, enrollCount: 0, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '组织老年朋友春游踏青，欣赏自然风光,呼吸新鲜空气。包含往返交通和午餐，专业领队陪同。', promotionalImages: [], status: 'draft', creator: '运营部-王芳', createTime: '2026-04-06 11:00' },
  { id: 15, title: '象棋比赛', startTime: '2026-05-05 13:00', endTime: '2026-05-05 18:00', location: '江北区老年活动中心', maxEnroll: 40, enrollCount: 0, scopeType: 'region', scope: '重庆市江北区', scopeDetail: ['500000', '500105'], description: '象棋爱好者切磋交流，采用积分循环赛制。设有冠亚季军奖项，欢迎棋艺爱好者报名。', promotionalImages: [], status: 'draft', creator: '运营部-赵强', createTime: '2026-04-06 13:20' },
  { id: 19, title: '手工编织培训班', startTime: '2026-05-10 14:00', endTime: '2026-05-10 17:00', location: '沙坪坝区老年活动中心', maxEnroll: 30, enrollCount: 0, scopeType: 'circle', scope: '广场舞爱好者、养生交流圈', scopeDetail: [1, 2], description: '教授基础编织技巧，包括围巾、帽子、手套等实用物品的编织方法。适合零基础学员。', promotionalImages: [], status: 'draft', creator: '运营部-陈敏', createTime: '2026-04-06 14:00' },
  { id: 20, title: '茶艺体验活动', startTime: '2026-05-18 15:00', endTime: '2026-05-18 17:30', location: '渝北区茶文化体验馆', maxEnroll: 25, enrollCount: 0, scopeType: 'circle', scope: '养生交流圈', scopeDetail: [2], description: '学习茶艺知识，体验茶道文化。专业茶艺师现场教学，品鉴多种名茶。', promotionalImages: [], status: 'draft', creator: '运营部-刘洋', createTime: '2026-04-06 15:30' },
  { id: 21, title: '园艺种植讲座', startTime: '2026-05-22 09:00', endTime: '2026-05-22 11:30', location: '九龙坡区社区花园', maxEnroll: 50, enrollCount: 0, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '园艺专家讲解家庭种植技巧，包括花卉养护、蔬菜种植、病虫害防治等实用知识。', promotionalImages: [], status: 'draft', creator: '运营部-黄丽', createTime: '2026-04-06 16:00' },

  // 已下架活动
  { id: 16, title: '新春联欢会', startTime: '2026-02-10 14:00', endTime: '2026-02-10 17:00', location: '渝中区大礼堂', maxEnroll: 300, enrollCount: 278, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '新春佳节联欢活动，精彩节目表演，抽奖互动环节。与老年朋友们共度欢乐时光。', promotionalImages: ['https://picsum.photos/750/400?random=16', 'https://picsum.photos/750/400?random=17'], status: 'offline', creator: '运营部-孙丽', createTime: '2026-01-15 09:00', publishTime: '2026-01-16 10:00' },
  { id: 17, title: '冬季养生讲座', startTime: '2026-01-20 14:00', endTime: '2026-01-20 16:00', location: '线上直播', maxEnroll: 400, enrollCount: 312, scopeType: 'all', scope: '全平台', scopeDetail: null, description: '冬季养生保健知识讲座，专家讲解冬季常见疾病预防和保健方法。', promotionalImages: [], status: 'offline', creator: '运营部-周敏', createTime: '2026-01-05 10:00', publishTime: '2026-01-06 09:00' },
  { id: 18, title: '元宵节猜灯谜', startTime: '2026-02-24 15:00', endTime: '2026-02-24 18:00', location: '南岸区南滨路', maxEnroll: 150, enrollCount: 132, scopeType: 'region', scope: '重庆市南岸区', scopeDetail: ['500000', '500108'], description: '元宵节传统活动，猜灯谜赢奖品。现场还有汤圆品尝和文艺表演。', promotionalImages: ['https://picsum.photos/750/400?random=18'], status: 'offline', creator: '运营部-吴涛', createTime: '2026-02-10 09:00', publishTime: '2026-02-11 10:00' },
];

// 活动报名成员（4 已参与 + 4 已报名）
const genEnrollments = (prefix: number, name: string) => [
  { id: prefix + 1, userId: prefix + 1, nickname: `${name}1`, realName: `${name}一`, avatar: '', phone: `138****${String(prefix + 1).slice(-4)}`, region: '重庆市渝中区', enrollTime: '2026-07-10 09:30', status: 'confirmed', selfie: `https://picsum.photos/seed/enroll${prefix + 1}/200/200` },
  { id: prefix + 2, userId: prefix + 2, nickname: `${name}2`, realName: `${name}二`, avatar: '', phone: `138****${String(prefix + 2).slice(-4)}`, region: '重庆市江北区', enrollTime: '2026-07-10 10:15', status: 'confirmed', selfie: `https://picsum.photos/seed/enroll${prefix + 2}/200/200` },
  { id: prefix + 3, userId: prefix + 3, nickname: `${name}3`, realName: `${name}三`, avatar: '', phone: `138****${String(prefix + 3).slice(-4)}`, region: '重庆市南岸区', enrollTime: '2026-07-11 08:00', status: 'confirmed', selfie: `https://picsum.photos/seed/enroll${prefix + 3}/200/200` },
  { id: prefix + 4, userId: prefix + 4, nickname: `${name}4`, realName: `${name}四`, avatar: '', phone: `138****${String(prefix + 4).slice(-4)}`, region: '重庆市渝中区', enrollTime: '2026-07-11 09:00', status: 'confirmed', selfie: `https://picsum.photos/seed/enroll${prefix + 4}/200/200` },
  { id: prefix + 5, userId: prefix + 5, nickname: `${name}5`, realName: `${name}五`, avatar: '', phone: `139****${String(prefix + 5).slice(-4)}`, region: '重庆市沙坪坝区', enrollTime: '2026-07-12 14:20', status: 'pending', selfie: `https://picsum.photos/seed/enroll${prefix + 5}/200/200` },
  { id: prefix + 6, userId: prefix + 6, nickname: `${name}6`, realName: `${name}六`, avatar: '', phone: `139****${String(prefix + 6).slice(-4)}`, region: '重庆市九龙坡区', enrollTime: '2026-07-12 15:30', status: 'pending', selfie: `https://picsum.photos/seed/enroll${prefix + 6}/200/200` },
  { id: prefix + 7, userId: prefix + 7, nickname: `${name}7`, realName: `${name}七`, avatar: '', phone: `139****${String(prefix + 7).slice(-4)}`, region: '重庆市渝北区', enrollTime: '2026-07-13 10:00', status: 'pending', selfie: `https://picsum.photos/seed/enroll${prefix + 7}/200/200` },
  { id: prefix + 8, userId: prefix + 8, nickname: `${name}8`, realName: `${name}八`, avatar: '', phone: `139****${String(prefix + 8).slice(-4)}`, region: '重庆市渝中区', enrollTime: '2026-07-13 11:00', status: 'pending', selfie: `https://picsum.photos/seed/enroll${prefix + 8}/200/200` },
];
const ACTIVITY_ENROLLMENTS: Record<number, any[]> = {
  1: genEnrollments(1000, '用户'),
  4: genEnrollments(2000, '太极学员'),
  22: genEnrollments(6000, '书法学员'),
  23: genEnrollments(7000, '健康达人'),
};

const CIRCLE_ACTIVITIES = [
  // 广场舞爱好者 (circleId: 1) - 4个活动
  { id: 1, circleId: 1, circleName: '广场舞爱好者', title: '月度广场舞汇演', startTime: '2026-04-06 14:00', endTime: '2026-04-06 17:00', location: '渝中区人民广场', maxEnroll: 80, enrollCount: 47, description: '每月一次的广场舞汇演活动，展示各队伍的精彩舞蹈，促进交流学习。欢迎所有广场舞爱好者参加观摩。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-01 10:30', reviewer: '审核员A', activityStatus: 'ongoing', creator: '赵阿姨', createTime: '2026-03-28 09:00' },
  { id: 2, circleId: 1, circleName: '广场舞爱好者', title: '五一联欢晚会彩排', startTime: '2026-04-20 15:00', endTime: '2026-04-20 18:00', location: '解放碑文化广场', maxEnroll: 60, enrollCount: 32, description: '为五一联欢晚会做准备，进行节目彩排和走位练习。请参演人员务必准时到场。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-10 14:20', reviewer: '审核员B', activityStatus: 'upcoming', creator: '陈大妈', createTime: '2026-04-08 11:00' },
  { id: 3, circleId: 1, circleName: '广场舞爱好者', title: '广场舞技巧交流会', startTime: '2026-03-28 14:00', endTime: '2026-03-28 17:00', location: '渝中区文化宫', maxEnroll: 60, enrollCount: 56, description: '邀请专业舞蹈老师讲解广场舞技巧，分享舞蹈心得，提升舞蹈水平。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-03-20 09:15', reviewer: '审核员A', activityStatus: 'ended', creator: '赵阿姨', createTime: '2026-03-15 10:30' },
  { id: 4, circleId: 1, circleName: '广场舞爱好者', title: '夏季广场舞服装展示', startTime: '2026-05-10 14:00', endTime: '2026-05-10 16:00', location: '渝中区人民广场', maxEnroll: 50, enrollCount: 0, description: '展示新设计的夏季广场舞服装，征集大家意见，投票选出最受欢迎的款式。', promotionalImages: [], approvalStatus: 'pending', activityStatus: 'upcoming', creator: '陈大妈', createTime: '2026-04-06 08:30' },

  // 养生交流圈 (circleId: 2) - 3个活动
  { id: 5, circleId: 2, circleName: '养生交流圈', title: '中医养生知识讲座', startTime: '2026-04-08 09:00', endTime: '2026-04-08 11:30', location: '南岸区社区中心', maxEnroll: 100, enrollCount: 58, description: '邀请中医专家讲解春季养生知识，包括饮食调理、穴位按摩、作息调整等内容。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-02 15:40', reviewer: '审核员C', activityStatus: 'ended', creator: '张大爷', createTime: '2026-03-25 14:00' },
  { id: 6, circleId: 2, circleName: '养生交流圈', title: '春季养生茶品鉴会', startTime: '2026-04-12 14:30', endTime: '2026-04-12 17:00', location: '南岸区茶艺馆', maxEnroll: 50, enrollCount: 34, description: '品鉴各类养生茶，学习茶艺知识，了解不同茶叶的养生功效。现场有专业茶艺师指导。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-05 10:20', reviewer: '审核员A', activityStatus: 'upcoming', creator: '李奶奶', createTime: '2026-04-01 09:15' },
  { id: 7, circleId: 2, circleName: '养生交流圈', title: '夏季养生食谱分享会', startTime: '2026-05-15 10:00', endTime: '2026-05-15 12:00', location: '南岸区社区中心', maxEnroll: 60, enrollCount: 0, description: '分享夏季养生食谱，现场演示制作方法，交流养生心得。', promotionalImages: [], approvalStatus: 'rejected', reviewedAt: '2026-04-06 11:00', reviewer: '审核员B', rejectReason: '活动时间与社区中心其他活动冲突，建议调整时间后重新提交', activityStatus: 'upcoming', creator: '张大爷', createTime: '2026-04-05 16:30' },

  // 书法天地 (circleId: 3) - 3个活动
  { id: 8, circleId: 3, circleName: '书法天地', title: '圈内书法作品线上展览', startTime: '2026-05-01 00:00', endTime: '2026-05-07 23:59', location: '线上展览', maxEnroll: 100, enrollCount: 23, description: '线上展示圈内成员的书法作品，为期一周。欢迎大家投稿参展，展示自己的书法成果。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-15 09:30', reviewer: '审核员C', activityStatus: 'upcoming', creator: '王老汉', createTime: '2026-04-10 14:20' },
  { id: 9, circleId: 3, circleName: '书法天地', title: '春日写生活动', startTime: '2026-04-13 08:00', endTime: '2026-04-13 12:00', location: '南山植物园', maxEnroll: 30, enrollCount: 19, description: '到南山植物园进行户外写生，感受春天气息，创作书法作品。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-08 16:10', reviewer: '审核员A', activityStatus: 'ended', creator: '王老汉', createTime: '2026-04-03 10:00' },
  { id: 10, circleId: 3, circleName: '书法天地', title: '书法入门培训班', startTime: '2026-04-25 14:00', endTime: '2026-04-25 17:00', location: '江北区文化中心', maxEnroll: 40, enrollCount: 0, description: '面向书法初学者的培训课程，讲解基本笔画和书写技巧。', promotionalImages: [], approvalStatus: 'pending', activityStatus: 'upcoming', creator: '王老汉', createTime: '2026-04-06 09:45' },

  // 太极功夫 (circleId: 4) - 2个活动
  { id: 11, circleId: 4, circleName: '太极功夫', title: '太极拳友谊交流赛', startTime: '2026-04-15 08:30', endTime: '2026-04-15 12:00', location: '朝天门广场', maxEnroll: 40, enrollCount: 28, description: '与其他太极拳团队进行友谊交流赛，切磋技艺，增进友谊。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-08 14:50', reviewer: '审核员B', activityStatus: 'upcoming', creator: '刘师傅', createTime: '2026-04-02 11:20' },
  { id: 12, circleId: 4, circleName: '太极功夫', title: '太极拳晨练活动', startTime: '2026-04-20 06:00', endTime: '2026-04-20 07:30', location: '朝天门广场', maxEnroll: 50, enrollCount: 0, description: '每周固定晨练活动，练习太极拳，强身健体。', promotionalImages: [], approvalStatus: 'rejected', reviewedAt: '2026-04-06 10:15', reviewer: '审核员A', rejectReason: '活动信息不完整，缺少详细的活动流程和注意事项说明', activityStatus: 'upcoming', creator: '刘师傅', createTime: '2026-04-06 07:00' },

  // 钓鱼达人 (circleId: 5) - 3个活动
  { id: 13, circleId: 5, circleName: '钓鱼达人', title: '春季钓鱼大赛', startTime: '2026-04-18 06:00', endTime: '2026-04-18 14:00', location: '南山水库', maxEnroll: 50, enrollCount: 42, description: '春季钓鱼比赛，设置多个奖项，欢迎钓鱼爱好者参加。比赛规则详见活动群公告。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-10 09:20', reviewer: '审核员C', activityStatus: 'upcoming', creator: '孙大爷', createTime: '2026-04-05 15:30' },
  { id: 14, circleId: 5, circleName: '钓鱼达人', title: '钓鱼技巧分享会', startTime: '2026-04-10 14:00', endTime: '2026-04-10 17:00', location: '江北区钓鱼协会', maxEnroll: 30, enrollCount: 23, description: '资深钓友分享钓鱼技巧和经验，包括选位、打窝、调漂等实用技巧。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-06 08:40', reviewer: '审核员A', activityStatus: 'ended', creator: '孙大爷', createTime: '2026-04-01 10:00' },
  { id: 15, circleId: 5, circleName: '钓鱼达人', title: '夏季夜钓活动', startTime: '2026-05-20 18:00', endTime: '2026-05-21 02:00', location: '南山水库', maxEnroll: 30, enrollCount: 0, description: '夏季夜钓活动，体验夜钓的乐趣。请自备照明设备和防蚊用品。', promotionalImages: [], approvalStatus: 'pending', activityStatus: 'upcoming', creator: '孙大爷', createTime: '2026-04-06 11:30' },

  // 红歌传唱 (circleId: 6) - 2个活动
  { id: 16, circleId: 6, circleName: '红歌传唱', title: '区老年文艺汇演', startTime: '2026-04-25 14:00', endTime: '2026-04-25 17:30', location: '渝中区文化馆', maxEnroll: 80, enrollCount: 61, description: '参加区级老年文艺汇演，演唱经典红歌，展示我们圈子的风采。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-12 10:00', reviewer: '审核员B', activityStatus: 'upcoming', creator: '周阿姨', createTime: '2026-04-08 09:20' },
  { id: 17, circleId: 6, circleName: '红歌传唱', title: '红歌排练活动', startTime: '2026-04-22 15:00', endTime: '2026-04-22 17:00', location: '渝中区文化馆', maxEnroll: 60, enrollCount: 0, description: '为文艺汇演进行排练，统一服装和动作。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-15 14:30', reviewer: '审核员C', activityStatus: 'upcoming', creator: '周阿姨', createTime: '2026-04-14 10:15' },

  // 摄影俱乐部 (circleId: 7) - 2个活动
  { id: 18, circleId: 7, circleName: '摄影俱乐部', title: '春日摄影采风活动', startTime: '2026-04-14 08:00', endTime: '2026-04-14 12:00', location: '南山植物园', maxEnroll: 40, enrollCount: 38, description: '到南山植物园拍摄春季花卉，交流摄影技巧。请自备相机和必要装备。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-08 11:20', reviewer: '审核员A', activityStatus: 'ended', creator: '陈大妈', createTime: '2026-04-03 14:00' },
  { id: 19, circleId: 7, circleName: '摄影俱乐部', title: '摄影作品评选活动', startTime: '2026-04-28 14:00', endTime: '2026-04-28 17:00', location: '江北区文化中心', maxEnroll: 50, enrollCount: 0, description: '展示和评选圈内成员的摄影作品，设置多个奖项。', promotionalImages: [], approvalStatus: 'pending', activityStatus: 'upcoming', creator: '陈大妈', createTime: '2026-04-06 10:00' },

  // 社区志愿者 (circleId: 8) - 2个活动
  { id: 20, circleId: 8, circleName: '社区志愿者', title: '社区清洁日活动', startTime: '2026-04-09 08:00', endTime: '2026-04-09 11:00', location: '渝中区各社区', maxEnroll: 100, enrollCount: 67, description: '组织社区清洁活动，美化社区环境。请穿着便于活动的服装。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-03 09:30', reviewer: '审核员B', activityStatus: 'ended', creator: '李奶奶', createTime: '2026-03-28 15:00' },
  { id: 21, circleId: 8, circleName: '社区志愿者', title: '关爱空巢老人活动', startTime: '2026-04-22 09:00', endTime: '2026-04-22 12:00', location: '渝中区各社区', maxEnroll: 50, enrollCount: 0, description: '走访慰问社区空巢老人，提供生活帮助和精神关怀。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-16 10:45', reviewer: '审核员C', activityStatus: 'upcoming', creator: '李奶奶', createTime: '2026-04-12 11:00' },

  // 棋牌娱乐 (circleId: 9) - 3个活动
  { id: 22, circleId: 9, circleName: '棋牌娱乐', title: '象棋友谊赛', startTime: '2026-04-16 14:00', endTime: '2026-04-16 18:00', location: '江北区老年活动中心', maxEnroll: 60, enrollCount: 45, description: '举办象棋友谊赛，以棋会友，切磋棋艺。设置冠亚季军奖项。', promotionalImages: [], approvalStatus: 'approved', reviewedAt: '2026-04-10 15:20', reviewer: '审核员A', activityStatus: 'upcoming', creator: '刘师傅', createTime: '2026-04-06 09:00' },
  { id: 23, circleId: 9, circleName: '棋牌娱乐', title: '围棋入门培训', startTime: '2026-04-24 14:00', endTime: '2026-04-24 17:00', location: '江北区老年活动中心', maxEnroll: 30, enrollCount: 0, description: '面向围棋初学者的培训课程，讲解围棋基础知识和入门技巧。', promotionalImages: [], approvalStatus: 'pending', activityStatus: 'upcoming', creator: '王老汉', createTime: '2026-04-06 12:00' },
  { id: 24, circleId: 9, circleName: '棋牌娱乐', title: '麻将技巧交流会', startTime: '2026-05-05 14:00', endTime: '2026-05-05 17:00', location: '江北区老年活动中心', maxEnroll: 40, enrollCount: 0, description: '交流麻将技巧和心得，提升麻将水平。', promotionalImages: [], approvalStatus: 'rejected', reviewedAt: '2026-04-06 13:20', reviewer: '审核员B', rejectReason: '活动内容不符合规范，麻将属于娱乐性质，不宜作为圈子活动主题', activityStatus: 'upcoming', creator: '刘师傅', createTime: '2026-04-06 11:45' },
];

const PROVIDERS = [
  { id: 1, name: '渝中区爱心助餐中心', service: '助餐', contact: '023-6312****', region: '渝中区', rating: 4.8, orderCount: 312, status: 'active', createTime: '2024-01-15' },
  { id: 2, name: '南岸区暖心护理服务', service: '助浴', contact: '138****2233', region: '南岸区', rating: 4.7, orderCount: 187, status: 'active', createTime: '2024-03-22' },
  { id: 3, name: '洁家帮家政服务', service: '助洁', contact: '139****4455', region: '江北区', rating: 4.6, orderCount: 243, status: 'active', createTime: '2024-02-08' },
  { id: 4, name: '重庆三甲陪诊服务', service: '助医', contact: '136****6677', region: '渝中区', rating: 4.9, orderCount: 156, status: 'active', createTime: '2024-04-12' },
  { id: 5, name: '急救先锋应急服务', service: '助急', contact: '135****8899', region: '全市', rating: 4.9, orderCount: 89, status: 'active', createTime: '2024-05-01' },
  { id: 6, name: '安心出行专车', service: '助行', contact: '134****0011', region: '全市', rating: 4.7, orderCount: 421, status: 'active', createTime: '2024-01-20' },
  { id: 7, name: '巴渝颐养疗养院', service: '疗养', contact: '023-6788****', region: '北碚区', rating: 4.8, orderCount: 64, status: 'active', createTime: '2024-06-15' },
  { id: 8, name: '夕阳红活动策划', service: '活动', contact: '137****2233', region: '全市', rating: 4.6, orderCount: 38, status: 'inactive', createTime: '2024-07-01' },
];

const POINTS_RECORDS = [
  { id: 1, user: '张大爷', phone: '138****1234', type: 'earn', amount: 50, reason: '每日签到', time: '2026-04-02 08:12', balance: 1280 },
  { id: 2, user: '李奶奶', phone: '139****5678', type: 'earn', amount: 100, reason: '发布优质内容', time: '2026-04-02 09:30', balance: 860 },
  { id: 3, user: '赵阿姨', phone: '136****3456', type: 'spend', amount: 200, reason: '积分兑换礼品', time: '2026-04-01 15:44', balance: 2340 },
  { id: 4, user: '陈大妈', phone: '135****7890', type: 'earn', amount: 30, reason: '参与活动', time: '2026-04-01 11:20', balance: 980 },
  { id: 5, user: '刘师傅', phone: '134****2345', type: 'admin', amount: 500, reason: '管理员手动发放', time: '2026-03-31 17:00', balance: 760 },
  { id: 6, user: '王老汉', phone: '137****9012', type: 'spend', amount: 100, reason: '积分兑换优惠券', time: '2026-03-30 10:15', balance: 120 },
];

const POINT_RULES = [
  { id: 1, action: '每日签到', points: 10, limit: '每天1次', status: 'active' },
  { id: 2, action: '发布图文', points: 20, limit: '每天3次', status: 'active' },
  { id: 3, action: '发布视频', points: 30, limit: '每天2次', status: 'active' },
  { id: 4, action: '参与活动', points: 50, limit: '每次活动1次', status: 'active' },
  { id: 5, action: '邀请好友', points: 100, limit: '每人1次', status: 'active' },
  { id: 6, action: '内容被点赞', points: 5, limit: '每天上限50分', status: 'active' },
  { id: 7, action: '完善个人资料', points: 200, limit: '仅限1次', status: 'active' },
];

const CONTENTS = [
  { id: 1, type: 'image', title: '今日养生早餐分享', author: '张大爷', authorId: 1, createTime: '2026-04-06 09:12', status: 'pending', content: '今天给大家分享一下我的养生早餐，燕麦粥配红枣枸杞，营养又健康。坚持吃了一个月，感觉精神状态好多了。', likes: 0, comments: 0, favorites: 0, views: 23, shares: 0, thumbnail: 'https://picsum.photos/seed/1/400/300' },
  { id: 2, type: 'video', title: '太极二十四式教学', author: '刘师傅', authorId: 2, createTime: '2026-04-06 10:45', status: 'pending', content: '太极拳是中华传统武术，今天教大家二十四式的前八式，适合初学者练习。', likes: 0, comments: 0, favorites: 0, views: 45, shares: 0, duration: '12:30', thumbnail: 'https://picsum.photos/seed/2/400/300' },
  { id: 3, type: 'image', title: '重庆春日踏青记录', author: '李奶奶', authorId: 3, createTime: '2026-04-05 15:30', status: 'approved', content: '周末和老伴去南山植物园踏青，春天的花开得真美，拍了好多照片分享给大家。', likes: 156, comments: 23, favorites: 45, views: 892, shares: 32, reviewedAt: '2026-04-05 16:20', reviewer: '审核员A', tags: ['t17', 't21'], thumbnail: 'https://picsum.photos/seed/3/400/300' },
  { id: 4, type: 'image', title: '某违规内容', author: '王老汉', authorId: 4, createTime: '2026-04-04 08:00', status: 'rejected', content: '包含不实信息的内容...', likes: 2, comments: 1, favorites: 0, views: 34, shares: 0, reviewedAt: '2026-04-04 09:15', reviewer: '审核员B', rejectReason: '内容违规：包含虚假医疗信息，可能误导用户', thumbnail: 'https://picsum.photos/seed/4/400/300' },
  { id: 5, type: 'video', title: '广场舞新编舞蹈', author: '赵阿姨', authorId: 5, createTime: '2026-04-03 14:20', status: 'approved', content: '我们舞蹈队新编的广场舞，节奏欢快，动作简单易学，欢迎大家一起来跳。', likes: 234, comments: 67, favorites: 89, views: 1523, shares: 56, duration: '8:45', reviewedAt: '2026-04-03 15:10', reviewer: '审核员A', tags: ['t20', 't22'], thumbnail: 'https://picsum.photos/seed/5/400/300' },
  { id: 6, type: 'image', title: '家常菜谱：红烧肉', author: '陈大妈', authorId: 6, createTime: '2026-04-06 11:30', status: 'pending', content: '分享一道经典川菜红烧肉的做法，肥而不腻，入口即化。用料：五花肉500g、冰糖、酱油、料酒...', likes: 0, comments: 0, favorites: 0, views: 12, shares: 0, thumbnail: 'https://picsum.photos/seed/6/400/300' },
  { id: 7, type: 'video', title: '书法入门教学', author: '孙老师', authorId: 7, createTime: '2026-04-05 09:00', status: 'approved', content: '书法是中国传统艺术，今天教大家楷书基本笔画的写法，从横竖撇捺开始练习。', likes: 189, comments: 34, favorites: 67, views: 1045, shares: 45, duration: '15:20', reviewedAt: '2026-04-05 10:30', reviewer: '审核员C', tags: ['t18', 't19', 't22'], thumbnail: 'https://picsum.photos/seed/7/400/300' },
  { id: 8, type: 'image', title: '社区活动照片集锦', author: '周大爷', authorId: 8, createTime: '2026-04-04 16:45', status: 'approved', content: '上周社区组织的春游活动，大家玩得很开心，这里整理了一些精彩瞬间。', likes: 267, comments: 45, favorites: 78, views: 1234, shares: 89, reviewedAt: '2026-04-04 17:20', reviewer: '审核员A', thumbnail: 'https://picsum.photos/seed/8/400/300' },
  { id: 9, type: 'video', title: '涉嫌广告推广', author: '某用户', authorId: 9, createTime: '2026-04-03 10:15', status: 'rejected', content: '推广某保健品的视频内容...', likes: 5, comments: 2, favorites: 1, views: 67, shares: 0, duration: '5:30', reviewedAt: '2026-04-03 11:00', reviewer: '审核员B', rejectReason: '涉及敏感信息：未经授权的商业广告推广', thumbnail: 'https://picsum.photos/seed/9/400/300' },
  { id: 10, type: 'image', title: '手工编织教程', author: '吴奶奶', authorId: 10, createTime: '2026-04-06 08:20', status: 'pending', content: '教大家编织一个简单的杯垫，材料简单，适合新手学习。', likes: 0, comments: 0, favorites: 0, views: 8, shares: 0, thumbnail: 'https://picsum.photos/seed/10/400/300' },
  { id: 11, type: 'video', title: '晨练八段锦', author: '马师傅', authorId: 11, createTime: '2026-04-02 06:30', status: 'approved', content: '八段锦是传统养生功法，每天早上练习可以强身健体，今天带大家完整练习一遍。', likes: 312, comments: 56, favorites: 123, views: 2134, shares: 98, duration: '18:40', reviewedAt: '2026-04-02 08:00', reviewer: '审核员C', thumbnail: 'https://picsum.photos/seed/11/400/300' },
  { id: 12, type: 'image', title: '低质量图片测试', author: '测试用户', authorId: 12, createTime: '2026-04-01 14:00', status: 'rejected', content: '模糊不清的图片内容...', likes: 0, comments: 0, favorites: 0, views: 15, shares: 0, reviewedAt: '2026-04-01 14:30', reviewer: '审核员A', rejectReason: '低质量内容：图片模糊不清，无实质内容', thumbnail: 'https://picsum.photos/seed/12/400/300' },
  { id: 13, type: 'video', title: '养生茶饮制作', author: '郑阿姨', authorId: 13, createTime: '2026-04-05 13:45', status: 'approved', content: '分享几款适合春季的养生茶饮，枸杞菊花茶、玫瑰花茶等，简单易做。', likes: 198, comments: 41, favorites: 89, views: 1456, shares: 67, duration: '10:15', reviewedAt: '2026-04-05 14:30', reviewer: '审核员B', thumbnail: 'https://picsum.photos/seed/13/400/300' },
  { id: 14, type: 'image', title: '社区志愿服务', author: '何大爷', authorId: 14, createTime: '2026-04-06 07:50', status: 'pending', content: '昨天参加了社区的志愿服务活动，帮助清理公共区域卫生，虽然累但很有意义。', likes: 0, comments: 0, favorites: 0, views: 5, shares: 0, thumbnail: 'https://picsum.photos/seed/14/400/300' },
  { id: 15, type: 'video', title: '虚假信息传播', author: '不良用户', authorId: 15, createTime: '2026-03-31 09:20', status: 'rejected', content: '传播未经证实的健康谣言...', likes: 3, comments: 1, favorites: 0, views: 89, shares: 0, duration: '6:20', reviewedAt: '2026-03-31 10:00', reviewer: '审核员C', rejectReason: '虚假信息：传播未经证实的健康谣言，可能造成不良影响', thumbnail: 'https://picsum.photos/seed/15/400/300' },
  { id: 16, type: 'image', title: '摄影技巧分享', author: '林老师', authorId: 16, createTime: '2026-04-04 11:20', status: 'approved', content: '给大家分享一些手机摄影的小技巧，如何拍出好看的风景照和人像照。', likes: 223, comments: 38, favorites: 91, views: 1678, shares: 134, reviewedAt: '2026-04-04 12:00', reviewer: '审核员A', thumbnail: 'https://picsum.photos/seed/16/400/300' },
  { id: 17, type: 'video', title: '民族舞蹈表演', author: '杨老师', authorId: 17, createTime: '2026-04-03 16:30', status: 'approved', content: '我们舞蹈团表演的民族舞蹈，展现了传统文化的魅力。', likes: 276, comments: 52, favorites: 104, views: 1890, shares: 78, duration: '9:50', reviewedAt: '2026-04-03 17:15', reviewer: '审核员B', thumbnail: 'https://picsum.photos/seed/17/400/300' },
  { id: 18, type: 'image', title: '园艺种植心得', author: '冯奶奶', authorId: 18, createTime: '2026-04-06 10:10', status: 'pending', content: '分享我在阳台种植蔬菜的经验，小空间也能有大收获，绿色健康又环保。', likes: 0, comments: 0, favorites: 0, views: 18, shares: 0, thumbnail: 'https://picsum.photos/seed/18/400/300' },
];

const REPORTS = [
  { id: 1, type: 'content', target: '某违规内容', reporter: '陈大妈', reason: '包含不实信息', time: '2026-03-30 11:00', status: 'pending' },
  { id: 2, type: 'user', target: '王老汉', reporter: '李奶奶', reason: '发送骚扰消息', time: '2026-03-29 16:00', status: 'handled' },
  { id: 3, type: 'circle', target: '某圈子', reporter: '张大爷', reason: '发布广告', time: '2026-03-28 09:30', status: 'pending' },
];

const ROLES = [
  { id: 1, roleName: '超级管理员', desc: '平台最高权限', accountCount: 2, permissions: ['all'] },
  { id: 2, roleName: '内容审核员', desc: '负责内容与举报审核', accountCount: 5, permissions: ['content', 'report'] },
  { id: 3, roleName: '运营专员', desc: '活动、圈子、消息推送', accountCount: 8, permissions: ['activity', 'circle', 'push'] },
  { id: 4, roleName: '企业合作方', desc: '仅可查看本企业用户与活动', accountCount: 12, permissions: ['user_view', 'activity_view'] },
];

const ACCOUNTS = [
  { id: 1, username: 'admin', company: '益寿巴渝平台', role: '超级管理员', status: 'active', lastLogin: '2026-03-31 08:30' },
  { id: 2, username: 'auditor01', company: '益寿巴渝平台', role: '内容审核员', status: 'active', lastLogin: '2026-03-30 17:20' },
  { id: 3, username: 'yuelao_op', company: '益寿巴渝平台', role: '运营专员', status: 'active', lastLogin: '2026-03-31 09:10' },
  { id: 4, username: 'partner_yzy', company: '渝中区民政局', role: '企业合作方', status: 'active', lastLogin: '2026-03-28 14:00' },
  { id: 5, username: 'partner_nan', company: '南岸区老龄委', role: '企业合作方', status: 'inactive', lastLogin: '2026-02-15 10:00' },
];

// ─── 标签管理 Mock 数据 ────────────────────────────────────
const TAG_CATEGORIES = [
  { id: 'user-activity', name: '活跃度', targetType: 'user', sort: 1, coverImage: '' },
  { id: 'user-interest', name: '兴趣偏好', targetType: 'user', sort: 2, coverImage: '' },
  { id: 'user-identity', name: '身份特征', targetType: 'user', sort: 3, coverImage: '' },
  { id: 'user-location', name: '区域位置', targetType: 'user', sort: 4, coverImage: '' },
  { id: 'user-risk', name: '风险标签', targetType: 'user', sort: 5, coverImage: '' },
  { id: 'content-topic', name: '内容主题', targetType: 'content', sort: 1, coverImage: '' },
  { id: 'content-format', name: '内容形式', targetType: 'content', sort: 2, coverImage: '' },
  { id: 'content-quality', name: '内容质量', targetType: 'content', sort: 3, coverImage: '' },
  { id: 'content-location', name: '区域位置', targetType: 'content', sort: 4, coverImage: '' },
  { id: 'content-risk', name: '风险标注', targetType: 'content', sort: 5, coverImage: '' },
];

const TAGS = [
  // 用户标签 - 活跃度
  { id: 't1', categoryId: 'user-activity', name: '活跃用户', color: '#52c41a', targetType: 'user', sort: 1, status: 'active', usageCount: 128, score: 30, createTime: '2025-06-01' },
  { id: 't2', categoryId: 'user-activity', name: '普通用户', color: '#1890ff', targetType: 'user', sort: 2, status: 'active', usageCount: 456, score: 10, createTime: '2025-06-01' },
  { id: 't3', categoryId: 'user-activity', name: '潜沉用户', color: '#8c8c8c', targetType: 'user', sort: 3, status: 'active', usageCount: 89, score: 0, createTime: '2025-06-01' },
  // 用户标签 - 兴趣偏好
  { id: 't4', categoryId: 'user-interest', name: '养生达人', color: '#52c41a', targetType: 'user', sort: 1, status: 'active', usageCount: 67, score: 20, createTime: '2025-07-01' },
  { id: 't5', categoryId: 'user-interest', name: '书法爱好者', color: '#1890ff', targetType: 'user', sort: 2, status: 'active', usageCount: 42, score: 20, createTime: '2025-07-01' },
  { id: 't6', categoryId: 'user-interest', name: '太极爱好者', color: '#722ed1', targetType: 'user', sort: 3, status: 'active', usageCount: 56, score: 20, createTime: '2025-07-01' },
  { id: 't7', categoryId: 'user-interest', name: '舞蹈爱好者', color: '#eb2f96', targetType: 'user', sort: 4, status: 'active', usageCount: 34, score: 20, createTime: '2025-07-01' },
  { id: 't8', categoryId: 'user-interest', name: '钓鱼爱好者', color: '#13c2c2', targetType: 'user', sort: 5, status: 'active', usageCount: 21, score: 20, createTime: '2025-08-01' },
  // 用户标签 - 身份特征
  { id: 't9', categoryId: 'user-identity', name: '退休教师', color: '#fa8c16', targetType: 'user', sort: 1, status: 'active', usageCount: 18, score: 25, createTime: '2025-08-01' },
  { id: 't10', categoryId: 'user-identity', name: '社区骨干', color: '#13c2c2', targetType: 'user', sort: 2, status: 'active', usageCount: 23, score: 30, createTime: '2025-08-01' },
  { id: 't11', categoryId: 'user-identity', name: '舞蹈队队长', color: '#eb2f96', targetType: 'user', sort: 3, status: 'active', usageCount: 8, score: 35, createTime: '2025-09-01' },
  // 用户标签 - 风险标签
  { id: 't12', categoryId: 'user-risk', name: '疑似营销', color: '#f5222d', targetType: 'user', sort: 1, status: 'active', usageCount: 5, score: -20, createTime: '2025-09-01' },
  { id: 't13', categoryId: 'user-risk', name: '需关注', color: '#faad14', targetType: 'user', sort: 2, status: 'active', usageCount: 12, score: -10, createTime: '2025-09-01' },
  // 用户标签 - 区域位置
  { id: 't27', categoryId: 'user-location', name: '渝中区', color: '#1890ff', targetType: 'user', sort: 1, status: 'active', usageCount: 45, score: 5, createTime: '2025-10-01' },
  { id: 't28', categoryId: 'user-location', name: '江北区', color: '#52c41a', targetType: 'user', sort: 2, status: 'active', usageCount: 38, score: 5, createTime: '2025-10-01' },
  { id: 't29', categoryId: 'user-location', name: '沙坪坝区', color: '#722ed1', targetType: 'user', sort: 3, status: 'active', usageCount: 32, score: 5, createTime: '2025-10-01' },
  { id: 't30', categoryId: 'user-location', name: '南岸区', color: '#fa8c16', targetType: 'user', sort: 4, status: 'active', usageCount: 28, score: 5, createTime: '2025-10-01' },
  { id: 't31', categoryId: 'user-location', name: '九龙坡区', color: '#13c2c2', targetType: 'user', sort: 5, status: 'active', usageCount: 25, score: 5, createTime: '2025-10-01' },
  { id: 't32', categoryId: 'user-location', name: '巴南区', color: '#eb2f96', targetType: 'user', sort: 6, status: 'active', usageCount: 20, score: 5, createTime: '2025-10-01' },
  // 内容标签 - 内容主题
  { id: 't14', categoryId: 'content-topic', name: '养生保健', color: '#52c41a', targetType: 'content', sort: 1, status: 'active', usageCount: 156, createTime: '2025-06-01' },
  { id: 't15', categoryId: 'content-topic', name: '太极教学', color: '#722ed1', targetType: 'content', sort: 2, status: 'active', usageCount: 89, createTime: '2025-06-01' },
  { id: 't16', categoryId: 'content-topic', name: '美食分享', color: '#fa8c16', targetType: 'content', sort: 3, status: 'active', usageCount: 134, createTime: '2025-06-01' },
  { id: 't17', categoryId: 'content-topic', name: '旅游攻略', color: '#13c2c2', targetType: 'content', sort: 4, status: 'active', usageCount: 78, createTime: '2025-07-01' },
  { id: 't18', categoryId: 'content-topic', name: '书法艺术', color: '#1890ff', targetType: 'content', sort: 5, status: 'active', usageCount: 45, createTime: '2025-07-01' },
  // 内容标签 - 内容形式
  { id: 't19', categoryId: 'content-format', name: '图文教程', color: '#1890ff', targetType: 'content', sort: 1, status: 'active', usageCount: 210, createTime: '2025-06-01' },
  { id: 't20', categoryId: 'content-format', name: '视频教学', color: '#722ed1', targetType: 'content', sort: 2, status: 'active', usageCount: 98, createTime: '2025-06-01' },
  { id: 't21', categoryId: 'content-format', name: '日常分享', color: '#52c41a', targetType: 'content', sort: 3, status: 'active', usageCount: 267, createTime: '2025-06-01' },
  // 内容标签 - 内容质量
  { id: 't22', categoryId: 'content-quality', name: '优质内容', color: '#52c41a', targetType: 'content', sort: 1, status: 'active', usageCount: 34, createTime: '2025-08-01' },
  { id: 't23', categoryId: 'content-quality', name: '推荐置顶', color: '#fa8c16', targetType: 'content', sort: 2, status: 'active', usageCount: 12, createTime: '2025-08-01' },
  { id: 't24', categoryId: 'content-quality', name: '普通内容', color: '#8c8c8c', targetType: 'content', sort: 3, status: 'active', usageCount: 189, createTime: '2025-08-01' },
  // 内容标签 - 区域位置
  { id: 't33', categoryId: 'content-location', name: '重庆本地', color: '#1890ff', targetType: 'content', sort: 1, status: 'active', usageCount: 112, createTime: '2025-10-01' },
  { id: 't34', categoryId: 'content-location', name: '渝中区', color: '#52c41a', targetType: 'content', sort: 2, status: 'active', usageCount: 56, createTime: '2025-10-01' },
  { id: 't35', categoryId: 'content-location', name: '江北区', color: '#722ed1', targetType: 'content', sort: 3, status: 'active', usageCount: 48, createTime: '2025-10-01' },
  { id: 't36', categoryId: 'content-location', name: '沙坪坝区', color: '#fa8c16', targetType: 'content', sort: 4, status: 'active', usageCount: 35, createTime: '2025-10-01' },
  { id: 't37', categoryId: 'content-location', name: '南岸区', color: '#13c2c2', targetType: 'content', sort: 5, status: 'active', usageCount: 30, createTime: '2025-10-01' },
  { id: 't38', categoryId: 'content-location', name: '巴南区', color: '#eb2f96', targetType: 'content', sort: 6, status: 'active', usageCount: 22, createTime: '2025-10-01' },
  // 内容标签 - 风险标注
  { id: 't25', categoryId: 'content-risk', name: '含敏感词', color: '#f5222d', targetType: 'content', sort: 1, status: 'active', usageCount: 3, createTime: '2025-09-01' },
  { id: 't26', categoryId: 'content-risk', name: '需二次审核', color: '#faad14', targetType: 'content', sort: 2, status: 'active', usageCount: 7, createTime: '2025-09-01' },
];

const USER_TAGS = [
  { userId: 1, tagId: 't1', assignedBy: 'admin', assignedAt: '2025-08-15' },
  { userId: 1, tagId: 't4', assignedBy: 'admin', assignedAt: '2025-08-15' },
  { userId: 2, tagId: 't2', assignedBy: 'admin', assignedAt: '2025-09-01' },
  { userId: 3, tagId: 't12', assignedBy: 'auditor01', assignedAt: '2026-01-20' },
  { userId: 4, tagId: 't7', assignedBy: 'admin', assignedAt: '2025-10-01' },
  { userId: 4, tagId: 't11', assignedBy: 'admin', assignedAt: '2025-10-01' },
  { userId: 4, tagId: 't1', assignedBy: 'admin', assignedAt: '2025-10-01' },
  { userId: 5, tagId: 't9', assignedBy: 'auditor01', assignedAt: '2025-11-10' },
  { userId: 6, tagId: 't6', assignedBy: 'admin', assignedAt: '2025-12-05' },
];

const CONTENT_TAGS = [
  { contentId: 3, tagId: 't21', assignedBy: '审核员A', assignedAt: '2026-04-05' },
  { contentId: 3, tagId: 't17', assignedBy: '审核员A', assignedAt: '2026-04-05' },
  { contentId: 5, tagId: 't20', assignedBy: '审核员A', assignedAt: '2026-04-03' },
  { contentId: 5, tagId: 't7', assignedBy: '审核员A', assignedAt: '2026-04-03' },
  { contentId: 7, tagId: 't18', assignedBy: '审核员C', assignedAt: '2026-04-05' },
  { contentId: 7, tagId: 't20', assignedBy: '审核员C', assignedAt: '2026-04-05' },
  { contentId: 8, tagId: 't21', assignedBy: '审核员A', assignedAt: '2026-04-04' },
  { contentId: 8, tagId: 't22', assignedBy: '审核员A', assignedAt: '2026-04-04' },
];

// ─── 商城管理 Mock 数据 ────────────────────────────────────

// 商品数据
const PRODUCTS = [
  { id: 1, name: '农家土蜂蜜 500g', category: '食品保健', cover: '', price: 68.00, stock: 200, sales: 1256, specId: 1, guarantees: [1, 2, 3], status: 'selling', productType: 'physical', delivery: 'express', memberOnly: false, createTime: '2025-12-01' },
  { id: 2, name: '手工养生茶礼盒', category: '食品保健', cover: '', price: 128.00, stock: 150, sales: 892, specId: 2, guarantees: [1, 2], status: 'selling', productType: 'physical', delivery: 'express', memberOnly: false, createTime: '2025-12-05' },
  { id: 3, name: '太极服 棉麻套装', category: '服饰鞋帽', cover: '', price: 199.00, stock: 80, sales: 567, specId: 1, guarantees: [1, 2, 4], status: 'selling', productType: 'physical', delivery: 'pickup', memberOnly: true, createTime: '2025-12-10' },
  { id: 4, name: '智能血压计', category: '健康器械', cover: '', price: 299.00, stock: 0, sales: 345, specId: 3, guarantees: [1, 2, 3, 4], status: 'soldout', productType: 'physical', delivery: 'express', memberOnly: false, createTime: '2025-12-15' },
  { id: 5, name: '高级足浴盆', category: '健康器械', cover: '', price: 459.00, stock: 35, sales: 234, specId: 3, guarantees: [1, 2, 3], status: 'selling', productType: 'physical', delivery: 'express', memberOnly: true, createTime: '2026-01-05' },
  { id: 6, name: '老年健步鞋', category: '服饰鞋帽', cover: '', price: 159.00, stock: 120, sales: 1089, specId: 1, guarantees: [1, 2, 4], status: 'selling', productType: 'physical', delivery: 'pickup', memberOnly: false, createTime: '2026-01-10' },
  { id: 7, name: '艾灸贴 热敷理疗', category: '健康器械', cover: '', price: 39.90, stock: 0, sales: 678, specId: 3, guarantees: [1, 2], status: 'soldout', productType: 'coupon', delivery: 'express', memberOnly: false, createTime: '2026-01-15' },
  { id: 8, name: '枸杞红枣茶 30包', category: '食品保健', cover: '', price: 49.00, stock: 300, sales: 456, specId: 2, guarantees: [1, 2, 3], status: 'warehouse', productType: 'card', delivery: 'express', memberOnly: false, createTime: '2026-01-20' },
  { id: 9, name: '颈椎按摩仪', category: '健康器械', cover: '', price: 599.00, stock: 45, sales: 178, specId: 3, guarantees: [1, 2, 3, 4], status: 'selling', productType: 'physical', delivery: 'express', memberOnly: true, createTime: '2026-02-01' },
  { id: 10, name: '中老年保暖内衣', category: '服饰鞋帽', cover: '', price: 89.00, stock: 0, sales: 2345, specId: 1, guarantees: [1, 2], status: 'selling', productType: 'virtual', delivery: 'pickup', memberOnly: false, createTime: '2026-02-10' },
];

// 商品规格模板
const SPEC_TEMPLATES = [
  { id: 1, name: '鞋子', specs: [
    { name: '颜色', values: ['白色', '黑色', '红色'] },
    { name: '尺码', values: ['36', '37', '38', '39', '40', '41'] },
  ]},
  { id: 2, name: '衣服', specs: [
    { name: '颜色', values: ['白色', '黑色', '灰色'] },
    { name: '尺码', values: ['S', 'M', 'L', 'XL', 'XXL'] },
  ]},
  { id: 3, name: '电子产品', specs: [
    { name: '颜色', values: ['白色', '黑色'] },
    { name: '型号', values: ['标准版', '高配版'] },
  ]},
];

// 商品保障
const GUARANTEES = [
  { id: 1, name: '正品保障', content: '所有商品均为正品，假一赔十，支持专柜验货', icon: '', sort: 1, enabled: true },
  { id: 2, name: '7天无理由退换', content: '自签收之日起7天内，在商品完好、不影响二次销售的情况下，可无理由退换货', icon: '', sort: 2, enabled: true },
  { id: 3, name: '48小时内发货', content: '下单后48小时内完成发货，如遇特殊情况将及时通知', icon: '', sort: 3, enabled: true },
  { id: 4, name: '全国包邮', content: '全国范围内（不含港澳台地区）包邮配送，偏远地区可能加收运费', icon: '', sort: 4, enabled: false },
];

// 商品评论
const REVIEWS = [
  { id: 1, productId: 1, productName: '农家土蜂蜜 500g', spec: '500g', userName: '张大爷', avatar: '', serviceRating: 5, productRating: 5, content: '蜂蜜很纯正，口感好，每天早上喝一杯，身体很舒服！包装也很严实，发货很快。', time: '2026-07-10 09:30', auditStatus: 'approved', status: 'show', reply: '感谢您的支持！我们会继续保持品质。' },
  { id: 2, productId: 1, productName: '农家土蜂蜜 500g', spec: '1000g', userName: '李奶奶', avatar: '', serviceRating: 4, productRating: 5, content: '第二次购买了，品质一如既往的好，物流也很快。就是价格稍微贵了点，希望有活动。', time: '2026-07-09 14:20', auditStatus: 'approved', status: 'show', reply: '' },
  { id: 3, productId: 3, productName: '太极服 棉麻套装', spec: 'L/白色', userName: '刘师傅', avatar: '', serviceRating: 5, productRating: 4, content: '穿着练太极很舒适，透气性好，尺寸也合适。就是膝盖那块容易起皱，希望能改进面料。', time: '2026-07-08 10:15', auditStatus: 'pending', status: 'show', reply: '' },
  { id: 4, productId: 6, productName: '老年健步鞋', spec: '39/黑色', userName: '赵阿姨', avatar: '', serviceRating: 5, productRating: 5, content: '鞋子很轻便，走路不累，防滑效果也不错，推荐给同龄的朋友们！', time: '2026-07-07 16:40', auditStatus: 'pending', status: 'show', reply: '' },
  { id: 5, productId: 4, productName: '智能血压计', spec: '标准版', userName: '王老汉', avatar: '', serviceRating: 3, productRating: 3, content: '测量结果有时候不太准，和社区医院测的差了一些。操作倒是挺简单的。', time: '2026-07-06 11:00', auditStatus: 'rejected', status: 'show', reply: '' },
  { id: 6, productId: 7, productName: '艾灸贴 热敷理疗', spec: '30贴装', userName: '陈大妈', avatar: '', serviceRating: 4, productRating: 4, content: '用了一个月了，肩膀酸痛缓解了不少，温度适中不会烫伤。就是胶布粘性时间长了会减弱。', time: '2026-07-05 08:50', auditStatus: 'pending', status: 'hide', reply: '' },
];

// 订单数据
const ORDERS = [
  { id: 'cp599938024893054976', type: '普通订单', productName: '农家土蜂蜜 500g', productSpec: '500g', productCover: '', productQty: 1, userId: 1, userName: '张大爷', userPhone: '13812345678', payAmount: 68.00, productTotal: 68.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '', payTime: '', createTime: '2026-07-14 09:30:00', status: 'pending_payment', receiverName: '张大爷', receiverPhone: '13812345678', receiverAddress: '重庆市渝中区解放碑街道 1 号 5-2', buyerMessage: '麻烦尽快发货，谢谢！', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '农家土蜂蜜 500g', spec: '500g', qty: 1, price: 68.00 }] },
  { id: 'cp599938024893054977', type: '普通订单', productName: '手工养生茶礼盒', productSpec: '标准礼盒', productCover: '', productQty: 2, userId: 2, userName: '李奶奶', userPhone: '13912345678', payAmount: 256.00, productTotal: 256.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '', payTime: '', createTime: '2026-07-14 10:15:00', status: 'pending_payment', receiverName: '李奶奶', receiverPhone: '13912345678', receiverAddress: '重庆市南岸区南坪街道 8 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '手工养生茶礼盒', spec: '标准礼盒', qty: 2, price: 128.00 }] },
  { id: 'cp599938024893054978', type: '普通订单', productName: '太极服 棉麻套装', productSpec: 'L/白色', productCover: '', productQty: 1, userId: 3, userName: '刘师傅', userPhone: '13712345678', payAmount: 199.00, productTotal: 199.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-13 14:22:08', createTime: '2026-07-13 14:21:30', status: 'pending_ship', receiverName: '刘师傅', receiverPhone: '13712345678', receiverAddress: '重庆市江北区观音桥街道 2 号', buyerMessage: '', remark: '', commission1: 5.97, commission1Uid: 9876543, commission2: 3.98, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '太极服 棉麻套装', spec: 'L/白色', qty: 1, price: 199.00 }] },
  { id: 'cp599938024893054979', type: '普通订单', productName: '老年健步鞋', productSpec: '39/黑色', productCover: '', productQty: 1, userId: 4, userName: '赵阿姨', userPhone: '13612345678', payAmount: 159.00, productTotal: 159.00, couponAmount: 10.00, pointsDeduct: 0, shippingFee: 10.00, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-13 16:48:11', createTime: '2026-07-13 16:47:00', status: 'pending_ship', receiverName: '赵阿姨', receiverPhone: '13612345678', receiverAddress: '重庆市沙坪坝区三峡广场 10 号', buyerMessage: '请用顺丰快递', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '老年健步鞋', spec: '39/黑色', qty: 1, price: 159.00 }] },
  { id: 'cp599938024893054980', type: '普通订单', productName: '高级足浴盆', productSpec: '标准版', productCover: '', productQty: 1, userId: 5, userName: '陈大妈', userPhone: '13512345678', payAmount: 459.00, productTotal: 469.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 10.00, payMethod: '微信支付', payTime: '2026-07-12 11:08:33', createTime: '2026-07-12 11:08:00', status: 'pending_receive', receiverName: '陈大妈', receiverPhone: '13512345678', receiverAddress: '重庆市九龙坡区杨家坪 6 号', buyerMessage: '', remark: '会员优惠10元', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '高级足浴盆', spec: '标准版', qty: 1, price: 469.00 }] },
  { id: 'cp599938024893054981', type: '普通订单', productName: '智能血压计', productSpec: '标准版', productCover: '', productQty: 1, userId: 6, userName: '刘师傅', userPhone: '13712345678', payAmount: 299.00, productTotal: 299.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '支付宝', payTime: '2026-07-10 09:22:17', createTime: '2026-07-10 09:21:50', status: 'completed', receiverName: '刘师傅', receiverPhone: '13712345678', receiverAddress: '重庆市渝北区龙溪街道 5 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '智能血压计', spec: '标准版', qty: 1, price: 299.00 }] },
  { id: 'cp599938024893054982', type: '普通订单', productName: '颈椎按摩仪', productSpec: '白色/高配版', productCover: '', productQty: 1, userId: 1, userName: '张大爷', userPhone: '13812345678', payAmount: 599.00, productTotal: 599.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-08 17:33:49', createTime: '2026-07-08 17:33:00', status: 'completed', receiverName: '张大爷', receiverPhone: '13812345678', receiverAddress: '重庆市渝中区解放碑街道 1 号 5-2', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '颈椎按摩仪', spec: '白色/高配版', qty: 1, price: 599.00 }] },
  { id: 'cp599938024893054983', type: '普通订单', productName: '中老年保暖内衣', productSpec: 'L', productCover: '', productQty: 3, userId: 4, userName: '赵阿姨', userPhone: '13612345678', payAmount: 267.00, productTotal: 297.00, couponAmount: 30.00, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-05 12:14:55', createTime: '2026-07-05 12:14:00', status: 'completed', receiverName: '赵阿姨', receiverPhone: '13612345678', receiverAddress: '重庆市沙坪坝区三峡广场 10 号', buyerMessage: '货到付款', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '中老年保暖内衣', spec: 'L', qty: 3, price: 99.00 }] },
  { id: 'cp599938024893054984', type: '普通订单', productName: '艾灸贴 热敷理疗', productSpec: '30贴装', productCover: '', productQty: 2, userId: 5, userName: '陈大妈', userPhone: '13512345678', payAmount: 79.80, productTotal: 79.80, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-03 08:11:32', createTime: '2026-07-03 08:11:00', status: 'completed', receiverName: '陈大妈', receiverPhone: '13512345678', receiverAddress: '重庆市九龙坡区杨家坪 6 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '艾灸贴 热敷理疗', spec: '30贴装', qty: 2, price: 39.90 }] },
  { id: 'cp599938024893054985', type: '普通订单', productName: '枸杞红枣茶 30包', productSpec: '30包', productCover: '', productQty: 4, userId: 2, userName: '李奶奶', userPhone: '13912345678', payAmount: 196.00, productTotal: 196.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '支付宝', payTime: '2026-07-02 15:46:09', createTime: '2026-07-02 15:45:30', status: 'completed', receiverName: '李奶奶', receiverPhone: '13912345678', receiverAddress: '重庆市南岸区南坪街道 8 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '枸杞红枣茶 30包', spec: '30包', qty: 4, price: 49.00 }] },
  // 模拟新增订单
  { id: 'cp599938024893054986', type: '普通订单', productName: '农家土蜂蜜 1000g', productSpec: '1000g', productCover: '', productQty: 1, userId: 1, userName: '张大爷', userPhone: '13812345678', payAmount: 128.00, productTotal: 128.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-11 10:20:00', createTime: '2026-07-11 10:20:00', status: 'pending_ship', receiverName: '张大爷', receiverPhone: '13812345678', receiverAddress: '重庆市渝中区解放碑街道 1 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '农家土蜂蜜 1000g', spec: '1000g', qty: 1, price: 128.00 }] },
  { id: 'cp599938024893054987', type: '普通订单', productName: '老年健步鞋', productSpec: '41/白色', productCover: '', productQty: 1, userId: 4, userName: '赵阿姨', userPhone: '13612345678', payAmount: 159.00, productTotal: 159.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-10 14:15:00', createTime: '2026-07-10 14:15:00', status: 'pending_receive', receiverName: '赵阿姨', receiverPhone: '13612345678', receiverAddress: '重庆市沙坪坝区三峡广场 10 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '老年健步鞋', spec: '41/白色', qty: 1, price: 159.00 }] },
  { id: 'cp599938024893054988', type: '普通订单', productName: '高级足浴盆', productSpec: '高配版', productCover: '', productQty: 1, userId: 2, userName: '李奶奶', userPhone: '13912345678', payAmount: 559.00, productTotal: 559.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '支付宝', payTime: '2026-07-09 09:00:00', createTime: '2026-07-09 09:00:00', status: 'pending_receive', receiverName: '李奶奶', receiverPhone: '13912345678', receiverAddress: '重庆市南岸区南坪街道 8 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '高级足浴盆', spec: '高配版', qty: 1, price: 559.00 }] },
  { id: 'cp599938024893054989', type: '普通订单', productName: '颈椎按摩仪', productSpec: '标准版', productCover: '', productQty: 1, userId: 3, userName: '刘师傅', userPhone: '13712345678', payAmount: 499.00, productTotal: 499.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-08 16:30:00', createTime: '2026-07-08 16:30:00', status: 'completed', receiverName: '刘师傅', receiverPhone: '13712345678', receiverAddress: '重庆市江北区观音桥 3 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '颈椎按摩仪', spec: '标准版', qty: 1, price: 499.00 }] },
  { id: 'cp599938024893054990', type: '普通订单', productName: '智能血压计', productSpec: '高配版', productCover: '', productQty: 1, userId: 5, userName: '陈大妈', userPhone: '13512345678', payAmount: 399.00, productTotal: 399.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-07 10:10:00', createTime: '2026-07-07 10:10:00', status: 'completed', receiverName: '陈大妈', receiverPhone: '13512345678', receiverAddress: '重庆市九龙坡区杨家坪 6 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '智能血压计', spec: '高配版', qty: 1, price: 399.00 }] },
  { id: 'cp599938024893054991', type: '普通订单', productName: '太极服 棉麻套装', productSpec: 'M/黑色', productCover: '', productQty: 1, userId: 1, userName: '张大爷', userPhone: '13812345678', payAmount: 199.00, productTotal: 199.00, couponAmount: 0, pointsDeduct: 0, shippingFee: 0, vipDiscount: 0, payMethod: '微信支付', payTime: '2026-07-06 11:20:00', createTime: '2026-07-06 11:20:00', status: 'completed', receiverName: '张大爷', receiverPhone: '13812345678', receiverAddress: '重庆市渝中区解放碑街道 1 号', buyerMessage: '', remark: '', commission1: 0, commission1Uid: 0, commission2: 0, commission2Uid: 0, employee: 0, agent: 0, agentUid: 0, division: 0, divisionUid: 0, products: [{ name: '太极服 棉麻套装', spec: 'M/黑色', qty: 1, price: 199.00 }] },
];

// 收银订单
const CASHIER_ORDERS = [
  { id: 'SJ20260714001', userName: '张大爷', productPrice: 128.00, payAmount: 118.00, discount: 10.00, payTime: '2026-07-14 09:30' },
  { id: 'SJ20260713002', userName: '李奶奶', productPrice: 256.00, payAmount: 236.00, discount: 20.00, payTime: '2026-07-13 14:22' },
  { id: 'SJ20260712003', userName: '王老汉', productPrice: 89.00, payAmount: 89.00, discount: 0.00, payTime: '2026-07-12 11:08' },
  { id: 'SJ20260711004', userName: '赵阿姨', productPrice: 459.00, payAmount: 429.00, discount: 30.00, payTime: '2026-07-11 16:48' },
  { id: 'SJ20260710005', userName: '陈大妈', productPrice: 199.00, payAmount: 179.00, discount: 20.00, payTime: '2026-07-10 09:22' },
  { id: 'SJ20260709006', userName: '刘师傅', productPrice: 599.00, payAmount: 549.00, discount: 50.00, payTime: '2026-07-09 17:33' },
];

// 活动作品数据
const ACTIVITY_WORKS: Record<number, { id: number; userId: number; image: string; title: string; likes: number; collects: number; comments: number; shares: number }[]> = {
  1: [
    { id: 1, userId: 1001, image: '', title: '晨练太极拳展示', likes: 128, collects: 56, comments: 23, shares: 12 },
    { id: 2, userId: 1001, image: '', title: '养生美食打卡', likes: 89, collects: 34, comments: 15, shares: 8 },
    { id: 3, userId: 1002, image: '', title: '秋季登高赏景', likes: 156, collects: 68, comments: 25, shares: 15 },
    { id: 4, userId: 1002, image: '', title: '广场舞表演', likes: 198, collects: 95, comments: 38, shares: 22 },
  ],
  4: [
    { id: 5, userId: 2001, image: '', title: '太极拳练习记录', likes: 67, collects: 28, comments: 11, shares: 5 },
    { id: 6, userId: 2001, image: '', title: '健身气功心得', likes: 112, collects: 48, comments: 18, shares: 9 },
    { id: 7, userId: 2002, image: '', title: '太极剑表演', likes: 189, collects: 78, comments: 32, shares: 15 },
    { id: 8, userId: 2002, image: '', title: '推手实战心得', likes: 145, collects: 60, comments: 24, shares: 12 },
  ],
  22: [
    { id: 9, userId: 6001, image: '', title: '今日书法练习', likes: 56, collects: 22, comments: 8, shares: 3 },
    { id: 10, userId: 6001, image: '', title: '草书练习作品', likes: 38, collects: 15, comments: 5, shares: 2 },
    { id: 11, userId: 6002, image: '', title: '楷书作品展示', likes: 98, collects: 45, comments: 18, shares: 10 },
    { id: 12, userId: 6002, image: '', title: '行书临帖心得', likes: 72, collects: 30, comments: 12, shares: 6 },
  ],
  23: [
    { id: 13, userId: 7001, image: '', title: '健康饮食打卡', likes: 78, collects: 30, comments: 12, shares: 6 },
    { id: 14, userId: 7001, image: '', title: '运动打卡', likes: 45, collects: 18, comments: 6, shares: 3 },
    { id: 15, userId: 7002, image: '', title: '养生知识分享', likes: 215, collects: 98, comments: 35, shares: 20 },
    { id: 16, userId: 7002, image: '', title: '中医养生讲座', likes: 120, collects: 60, comments: 22, shares: 12 },
  ],
};

const LoginPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [loginType, setLoginType] = useState<'account' | 'phone'>('account');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1000);
  };

  return (
    <div className="flex h-screen w-screen">
      {/* 左侧品牌区 */}
      <div className="login-brand-bg hidden md:flex flex-col items-center justify-center w-1/2 text-white p-12">
        <img src="../../prototypes/management/logo.png" alt="logo" className="mb-6 shadow-lg" style={{ maxWidth: '120px', height: 'auto', background: 'white', padding: '12px', borderRadius: '8px' }} />
        <h1 className="text-3xl font-bold mb-2">益寿巴渝</h1>
        <p className="text-lg opacity-90 mb-1">后台管理系统</p>
        <p className="text-sm opacity-70 mt-4 text-center">专为中老年生活服务打造的<br />智慧运营管理中心</p>
      </div>
      {/* 右侧表单区 */}
      <div className="flex flex-1 items-center justify-center bg-white p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800">欢迎登录</h2>
            <p className="text-gray-400 text-sm mt-1">益寿巴渝管理平台</p>
          </div>
          <Tabs activeKey={loginType} onChange={v => setLoginType(v as any)} centered
            items={[
              { key: 'account', label: '账号登录' },
              { key: 'phone', label: '手机号登录' },
            ]}
          />
          <Form layout="vertical" className="mt-4">
            {loginType === 'account' ? (
              <>
                <Form.Item label="账号">
                  <Input prefix={<UserOutlined />} placeholder="请输入账号" size="large" />
                </Form.Item>
                <Form.Item label="密码">
                  <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" size="large" />
                </Form.Item>
              </>
            ) : (
              <>
                <Form.Item label="手机号">
                  <Input prefix={<PhoneOutlined />} placeholder="请输入手机号" size="large" />
                </Form.Item>
                <Form.Item label="密码">
                  <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" size="large" />
                </Form.Item>
              </>
            )}
            <Form.Item className="mt-2">
              <Button type="primary" size="large" block loading={loading}
                style={{ background: PRIMARY, borderColor: PRIMARY }}
                onClick={handleLogin}>登录</Button>
            </Form.Item>
          </Form>
          <p className="text-center text-gray-400 text-xs mt-4">如需账号请联系平台管理员</p>
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard ──────────────────────────────────────────
const DashboardPage: React.FC = () => {
  const trendChartRef = useRef<HTMLDivElement>(null);
  const userChartRef = useRef<HTMLDivElement>(null);
  const contentChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 趋势图表
    if (trendChartRef.current) {
      const chart = echarts.init(trendChartRef.current);
      const option = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        legend: { data: ['新增用户', '活跃用户', '内容发布'], bottom: 0 },
        grid: { left: 50, right: 30, top: 20, bottom: 50 },
        xAxis: {
          type: 'category',
          data: ['3/25', '3/26', '3/27', '3/28', '3/29', '3/30', '3/31'],
          axisLabel: { fontSize: 11 },
        },
        yAxis: { type: 'value', axisLabel: { fontSize: 11 } },
        series: [
          {
            name: '新增用户',
            type: 'bar',
            data: [156, 189, 178, 203, 198, 215, 234],
            itemStyle: { color: PRIMARY },
          },
          {
            name: '活跃用户',
            type: 'line',
            smooth: true,
            data: [7823, 8156, 8234, 8567, 8789, 8923, 8921],
            itemStyle: { color: '#52c41a' },
          },
          {
            name: '内容发布',
            type: 'line',
            smooth: true,
            data: [423, 456, 489, 512, 534, 567, 589],
            itemStyle: { color: '#1677ff' },
          },
        ],
      };
      chart.setOption(option);
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, []);

  useEffect(() => {
    // 用户分布饼图
    if (userChartRef.current) {
      const chart = echarts.init(userChartRef.current);
      const option = {
        tooltip: { trigger: 'item', formatter: '{b}: {c}人 ({d}%)' },
        legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { fontSize: 11 } },
        series: [
          {
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['35%', '50%'],
            data: [
              { value: 38567, name: '渝中区', itemStyle: { color: PRIMARY } },
              { value: 32145, name: '南岸区', itemStyle: { color: '#52c41a' } },
              { value: 28934, name: '江北区', itemStyle: { color: '#1677ff' } },
              { value: 18456, name: '沙坪坝区', itemStyle: { color: '#722ed1' } },
              { value: 10354, name: '其他区域', itemStyle: { color: '#13c2c2' } },
            ],
            label: { fontSize: 11 },
          },
        ],
      };
      chart.setOption(option);
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, []);

  useEffect(() => {
    // 内容类型柱状图
    if (contentChartRef.current) {
      const chart = echarts.init(contentChartRef.current);
      const option = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: 60, right: 20, top: 20, bottom: 30 },
        xAxis: {
          type: 'value',
          axisLabel: { fontSize: 11 },
        },
        yAxis: {
          type: 'category',
          data: ['视频', '图文', '活动', '圈子帖子'],
          axisLabel: { fontSize: 11 },
        },
        series: [
          {
            type: 'bar',
            data: [
              { value: 89234, itemStyle: { color: PRIMARY } },
              { value: 156789, itemStyle: { color: '#52c41a' } },
              { value: 45678, itemStyle: { color: '#1677ff' } },
              { value: 50407, itemStyle: { color: '#722ed1' } },
            ],
            label: { show: true, position: 'right', fontSize: 11 },
          },
        ],
      };
      chart.setOption(option);
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, []);

  return (
    <div>
      {/* 页面标题 */}
      <div className="mb-6">
        <Title level={4} style={{ margin: 0 }}>数据概览</Title>
        <Text type="secondary">实时数据统计 · 更新时间：2026-03-31 14:30</Text>
      </div>

      {/* 核心指标卡片 */}
      <div className="mb-4">
        <Text strong style={{ fontSize: 15, color: '#262626' }}>核心指标</Text>
        <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>平台整体运营数据</Text>
      </div>
      <Row gutter={[16, 16]} className="mb-6">
        {[
          { title: '用户总量', value: 128456, suffix: '人', trend: '+234', trendUp: true, icon: <UserOutlined />, color: PRIMARY, desc: '较昨日新增' },
          { title: '今日活跃', value: 8921, suffix: '人', trend: '6.9%', trendUp: true, icon: <RiseOutlined />, color: '#52c41a', desc: '活跃率' },
          { title: '内容总量', value: 342108, suffix: '篇', trend: '+589', trendUp: true, icon: <FileTextOutlined />, color: '#1677ff', desc: '较昨日新增' },
          { title: '服务订单', value: 1204, suffix: '单', trend: '+96', trendUp: true, icon: <ShoppingOutlined />, color: '#722ed1', desc: '较昨日新增' },
          { title: '活跃圈子', value: 36, suffix: '个', trend: '100%', trendUp: true, icon: <AppstoreOutlined />, color: '#13c2c2', desc: '圈子活跃率' },
        ].map(item => (
          <Col xs={24} sm={12} lg={8} xl={24/5*1} key={item.title}>
            <Card className="kpi-card" style={{ height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <Text type="secondary" style={{ fontSize: 13 }}>{item.title}</Text>
                  <div style={{ marginTop: 8 }}>
                    <Statistic value={item.value} suffix={item.suffix}
                      valueStyle={{ color: item.color, fontSize: 26, fontWeight: 600, lineHeight: 1 }} />
                  </div>
                </div>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${item.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  color: item.color
                }}>
                  {item.icon}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #f0f0f0' }}>
                <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{item.desc}</Text>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {item.trendUp ? <RiseOutlined style={{ color: '#52c41a', fontSize: 12 }} /> : <FallOutlined style={{ color: '#ff4d4f', fontSize: 12 }} />}
                  <Text style={{ color: item.trendUp ? '#52c41a' : '#ff4d4f', fontSize: 12, fontWeight: 600 }}>
                    {item.trend}
                  </Text>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 趋势分析 */}
      <div style={{ marginBottom: 16 }}>
        <Text strong style={{ fontSize: 15, color: '#262626' }}>趋势分析</Text>
        <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>近7日数据变化趋势</Text>
      </div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="用户与内容增长趋势" className="kpi-card" extra={<Text type="secondary" style={{ fontSize: 12 }}>近7日</Text>} style={{ height: '100%' }}>
            <div ref={trendChartRef} style={{ height: 280, width: '100%' }} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="用户区域分布" className="kpi-card" extra={<Text type="secondary" style={{ fontSize: 12 }}>总计 128,456人</Text>} style={{ height: '100%' }}>
            <div ref={userChartRef} style={{ height: 280, width: '100%' }} />
          </Card>
        </Col>
      </Row>

      {/* 业务数据 */}
      <div style={{ marginBottom: 16 }}>
        <Text strong style={{ fontSize: 15, color: '#262626' }}>业务数据</Text>
        <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>各业务模块详细数据</Text>
      </div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="内容类型分布" className="kpi-card" extra={<Text type="secondary" style={{ fontSize: 12 }}>总计 342,108篇</Text>} style={{ height: '100%' }}>
            <div ref={contentChartRef} style={{ height: 280, width: '100%' }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="待处理事项" className="kpi-card" extra={<Button type="link" size="small" style={{ color: PRIMARY }}>查看全部</Button>} style={{ height: '100%' }}>
            <div style={{ padding: '8px 0' }}>
              {[
                { label: '内容待审核', value: 12, color: '#faad14', icon: <FileTextOutlined /> },
                { label: '举报待处理', value: 3, color: '#ff4d4f', icon: <WarningOutlined /> },
                { label: '圈子活动待审', value: 5, color: '#1677ff', icon: <CalendarOutlined /> },
                { label: '服务订单待处理', value: 8, color: '#722ed1', icon: <ShoppingOutlined /> },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  marginBottom: 8,
                  borderRadius: 8,
                  cursor: 'pointer',
                  background: '#fafafa',
                  border: '1px solid #f0f0f0',
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.borderColor = item.color;
                    e.currentTarget.style.background = `${item.color}08`;
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.borderColor = '#f0f0f0';
                    e.currentTarget.style.background = '#fafafa';
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ fontSize: 18, color: item.color }}>{item.icon}</div>
                    <Text style={{ fontSize: 14 }}>{item.label}</Text>
                  </div>
                  <div style={{
                    background: item.color,
                    color: '#fff',
                    padding: '2px 12px',
                    borderRadius: 12,
                    fontSize: 13,
                    fontWeight: 600
                  }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 数据表格 */}
      <div style={{ marginBottom: 16 }}>
        <Text strong style={{ fontSize: 15, color: '#262626' }}>实时动态</Text>
        <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>最新用户注册与内容发布</Text>
      </div>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="最新注册用户" className="kpi-card" extra={<Text type="secondary" style={{ fontSize: 12 }}>最近10条</Text>} style={{ height: '100%' }}>
            <Table
              size="small"
              pagination={false}
              dataSource={[
                { id: 1, name: '张大爷', region: '渝中区', time: '14:28' },
                { id: 2, name: '李奶奶', region: '南岸区', time: '14:15' },
                { id: 3, name: '王阿姨', region: '江北区', time: '14:02' },
                { id: 4, name: '赵师傅', region: '渝中区', time: '13:56' },
                { id: 5, name: '孙老师', region: '沙坪坝区', time: '13:42' },
              ]}
              columns={[
                { title: '用户', dataIndex: 'name', width: 100 },
                { title: '所在区域', dataIndex: 'region', width: 100 },
                { title: '注册时间', dataIndex: 'time', render: (v: string) => <Text type="secondary" style={{ fontSize: 12 }}>{v}</Text> },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="最新发布内容" className="kpi-card" extra={<Text type="secondary" style={{ fontSize: 12 }}>最近10条</Text>} style={{ height: '100%' }}>
            <Table
              size="small"
              pagination={false}
              dataSource={[
                { id: 1, title: '晨练太极拳教学', type: '视频', author: '马师傅', time: '14:25' },
                { id: 2, title: '社区活动照片分享', type: '图文', author: '周大爷', time: '14:18' },
                { id: 3, title: '养生茶饮制作方法', type: '图文', author: '郑阿姨', time: '14:05' },
                { id: 4, title: '书法入门教学', type: '视频', author: '孙老师', time: '13:52' },
                { id: 5, title: '手工编织教程', type: '图文', author: '吴奶奶', time: '13:38' },
              ]}
              columns={[
                { title: '内容标题', dataIndex: 'title', ellipsis: true },
                { title: '类型', dataIndex: 'type', width: 60, render: (v: string) => <Tag color={v==='视频'?'orange':'blue'}>{v}</Tag> },
                { title: '作者', dataIndex: 'author', width: 80 },
                { title: '时间', dataIndex: 'time', width: 60, render: (v: string) => <Text type="secondary" style={{ fontSize: 12 }}>{v}</Text> },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

// ─── 用户管理 ────────────────────────────────────────────
const UserPage: React.FC<{ selectedUser?: any; setSelectedUser?: (user: any) => void }> = ({ selectedUser: externalSelectedUser, setSelectedUser: externalSetSelectedUser }) => {
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // 如果外部传入了 selectedUser，切换到详情视图
  useEffect(() => {
    if (externalSelectedUser) {
      setSelectedUser(externalSelectedUser);
      setViewMode('detail');
      if (externalSetSelectedUser) {
        externalSetSelectedUser(null); // 清除外部状态
      }
    }
  }, [externalSelectedUser, externalSetSelectedUser]);
  const [detailTab, setDetailTab] = useState('info');

  // 筛选条件
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<any>(null);

  // 批量操作
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Modal 状态
  const [resetPwdModal, setResetPwdModal] = useState(false);
  const [resetTarget, setResetTarget] = useState<any>(null);
  const [postDetailModal, setPostDetailModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [grantPointsModal, setGrantPointsModal] = useState(false);
  // 用户标签编辑弹窗
  const [userTagEditModal, setUserTagEditModal] = useState(false);
  const [editUserTagUser, setEditUserTagUser] = useState<any>(null);
  const [editUserTagIds, setEditUserTagIds] = useState<string[]>([]);
  // 补充用户标签：1 级分类选择
  const [userTagPickerCatId, setUserTagPickerCatId] = useState<string>('');

  // 作品筛选状态
  const [postTypeFilter, setPostTypeFilter] = useState<string>('all');
  const [postStatusFilter, setPostStatusFilter] = useState<string>('all');
  const [postSearch, setPostSearch] = useState('');

  // 筛选逻辑
  const filtered = USERS.filter(u => {
    if (search && !(u.nickname.includes(search) || u.phone.includes(search) || String(u.id).includes(search))) return false;
    if (statusFilter !== 'all' && u.status !== statusFilter) return false;
    if (genderFilter !== 'all' && u.gender !== genderFilter) return false;
    if (regionFilter !== 'all' && !u.region.includes(regionFilter)) return false;
    if (dateRange && dateRange.length === 2) {
      const regDate = new Date(u.registerDate).getTime();
      if (regDate < dateRange[0].valueOf() || regDate > dateRange[1].valueOf()) return false;
    }
    return true;
  });

  const openDetail = (user: any, tab = 'info') => {
    setSelectedUser(user);
    setDetailTab(tab);
    setViewMode('detail');
  };

  const backToList = () => {
    setViewMode('list');
    setSelectedUser(null);
  };

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setGenderFilter('all');
    setRegionFilter('all');
    setDateRange(null);
  };

  // ── 列表视图 ──
  if (viewMode === 'list') {
    const columns = [
      { title: 'ID', dataIndex: 'id', width: 60 },
      { title: '昵称', dataIndex: 'nickname', width: 100 },
      { title: '手机号', dataIndex: 'phone', width: 120 },
      { title: '性别', dataIndex: 'gender', width: 60, render: (v: string) =>
        v === 'male' ? <ManOutlined style={{ color: '#1677ff' }} /> : <WomanOutlined style={{ color: '#eb2f96' }} /> },
      { title: '年龄', dataIndex: 'age', width: 60 },
      { title: '地区', dataIndex: 'region', width: 140 },
      { title: '注册日期', dataIndex: 'registerDate', width: 100 },
      { title: '标签数量', width: 100, render: (_: any, row: any) => {
        const count = row.tags ? row.tags.length : 0;
        return (
          <a
            onClick={() => {
              setEditUserTagUser(row);
              setEditUserTagIds(row.tags ? [...row.tags] : []);
              setUserTagPickerCatId('');
              setUserTagEditModal(true);
            }}
            style={{ color: PRIMARY, cursor: 'pointer' }}
          >
            <Tag color={count > 0 ? 'blue' : 'default'}>{count}</Tag>
          </a>
        );
      }},
      { title: '动态数', dataIndex: 'postCount', width: 80 },
      { title: '粉丝数', dataIndex: 'followers', width: 80 },
      { title: '积分', dataIndex: 'points', width: 80 },
      { title: '最后登录', dataIndex: 'lastLogin', width: 140 },
      { title: '状态', dataIndex: 'status', width: 80, render: (v: string) =>
        <Tag color={v === 'active' ? 'success' : 'error'}>{v === 'active' ? '正常' : '已封禁'}</Tag> },
      { title: '操作', width: 200, fixed: 'right' as const, render: (_: any, row: any) => (
        <Space size="small">
          <Button size="small" type="link" icon={<EyeOutlined />} onClick={() => openDetail(row)}>详情</Button>
          <Button size="small" type="link" icon={<BookOutlined />} onClick={() => openDetail(row, 'posts')}>作品</Button>
          <Popconfirm title={row.status === 'active' ? '确认封禁该用户？' : '确认解封该用户？'}
            okText="确认" cancelText="取消">
            <Button size="small" type="link" danger={row.status === 'active'}>
              {row.status === 'active' ? '封禁' : '解封'}
            </Button>
          </Popconfirm>
        </Space>
      )},
    ];

    const rowSelection = {
      selectedRowKeys,
      onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
    };

    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <Title level={4} style={{ margin: 0 }}>用户管理</Title>
        </div>

        {/* 统计卡片 */}
        <Row gutter={16} className="mb-4">
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="用户总数"
                value={USERS.length}
                prefix={<TeamOutlined style={{ color: PRIMARY }} />}
                valueStyle={{ color: PRIMARY, fontSize: 22 }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="正常用户"
                value={USERS.filter(u => u.status === 'active').length}
                prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
                valueStyle={{ color: '#52c41a', fontSize: 22 }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="已封禁"
                value={USERS.filter(u => u.status === 'banned').length}
                prefix={<StopOutlined style={{ color: '#ff4d4f' }} />}
                valueStyle={{ color: '#ff4d4f', fontSize: 22 }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="今日活跃"
                value={Math.floor(USERS.length * 0.6)}
                prefix={<FireOutlined style={{ color: '#fa8c16' }} />}
                valueStyle={{ color: '#fa8c16', fontSize: 22 }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="本周新增"
                value={Math.floor(USERS.length * 0.15)}
                prefix={<RiseOutlined style={{ color: '#1890ff' }} />}
                valueStyle={{ color: '#1890ff', fontSize: 22 }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="总动态数"
                value={USERS.reduce((sum, u) => sum + u.postCount, 0)}
                prefix={<FileTextOutlined style={{ color: '#722ed1' }} />}
                valueStyle={{ color: '#722ed1', fontSize: 22 }}
              />
            </Card>
          </Col>
        </Row>

        {/* 表格 */}
        <Card className="page-card" style={{ padding: 16 }}>
          <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Input
              placeholder="搜索昵称/手机号/ID"
              prefix={<SearchOutlined />}
              value={search}
              onChange={e => setSearch(e.target.value)}
              allowClear
              style={{ width: 200 }}
            />
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="active">正常</Select.Option>
              <Select.Option value="banned">已封禁</Select.Option>
            </Select>
            <Select value={genderFilter} onChange={setGenderFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部性别</Select.Option>
              <Select.Option value="male">男</Select.Option>
              <Select.Option value="female">女</Select.Option>
            </Select>
            <Select value={regionFilter} onChange={setRegionFilter} style={{ width: 140 }}>
              <Select.Option value="all">全部地区</Select.Option>
              <Select.Option value="渝中区">渝中区</Select.Option>
              <Select.Option value="南岸区">南岸区</Select.Option>
              <Select.Option value="江北区">江北区</Select.Option>
              <Select.Option value="沙坪坝区">沙坪坝区</Select.Option>
              <Select.Option value="九龙坡区">九龙坡区</Select.Option>
              <Select.Option value="渝北区">渝北区</Select.Option>
            </Select>
            <DatePicker.RangePicker
              value={dateRange}
              onChange={setDateRange}
              placeholder={['注册开始', '注册结束']}
              style={{ width: 280 }}
            />
            <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
            <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filtered.length} 条结果</span>
          </div>
          <Table
            dataSource={filtered}
            columns={columns}
            rowKey="id"
            rowSelection={rowSelection}
            pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }}
            scroll={{ x: 1400 }}
          />
        </Card>

        {/* 批量操作浮动栏 */}
        {selectedRowKeys.length > 0 && (
          <div style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            background: '#fff', padding: '12px 24px', borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)', zIndex: 1000,
          }}>
            <Space size="large">
              <Text>已选择 <Text strong style={{ color: PRIMARY }}>{selectedRowKeys.length}</Text> 项</Text>
              <Popconfirm title="确认批量封禁选中用户？" okText="确认" cancelText="取消">
                <Button danger>批量封禁</Button>
              </Popconfirm>
              <Popconfirm title="确认批量解封选中用户？" okText="确认" cancelText="取消">
                <Button>批量解封</Button>
              </Popconfirm>
              <Button onClick={() => setSelectedRowKeys([])}>取消选择</Button>
            </Space>
          </div>
        )}

        {/* 重置密码 Modal */}
        <Modal
          title={`重置密码 — ${resetTarget?.nickname}`}
          open={resetPwdModal}
          onCancel={() => setResetPwdModal(false)}
          width={420}
          footer={
            <Space>
              <Button onClick={() => setResetPwdModal(false)}>取消</Button>
              <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
                onClick={() => setResetPwdModal(false)}>确认重置</Button>
            </Space>
          }
        >
          <div className="text-sm text-gray-500 mb-4">
            将为用户 <Text strong>{resetTarget?.nickname}（{resetTarget?.phone}）</Text> 重置登录密码。
          </div>
          <Form layout="vertical">
            <Form.Item label="新密码" required>
              <Input.Password placeholder="请输入新密码（至少8位）" />
            </Form.Item>
            <Form.Item label="确认新密码" required>
              <Input.Password placeholder="请再次输入新密码" />
            </Form.Item>
          </Form>
          <div className="text-xs text-gray-400 mt-2">重置后用户需使用新密码重新登录，原密码立即失效。</div>
        </Modal>

        {/* 用户标签弹窗 - 当前已有标签 + 补充标签（参照作品标签 Modal） */}
        <Modal
          title={
            <Space>
              <span>用户标签</span>
              <Tag color="blue">共 {editUserTagIds.length} 个</Tag>
            </Space>
          }
          open={userTagEditModal}
          onCancel={() => { setUserTagEditModal(false); setEditUserTagUser(null); setEditUserTagIds([]); setUserTagPickerCatId(''); }}
          width={680}
          footer={[
            <Button key="cancel" onClick={() => { setUserTagEditModal(false); setEditUserTagUser(null); setEditUserTagIds([]); setUserTagPickerCatId(''); }}>取消</Button>,
            <Button key="confirm" type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
              onClick={() => {
                setUserTagEditModal(false);
                setEditUserTagUser(null);
                setEditUserTagIds([]);
                setUserTagPickerCatId('');
              }}>
              确认
            </Button>,
          ]}
        >
          {editUserTagUser && (
            <div>
              {/* 用户摘要 */}
              <div className="mb-4 p-3 bg-gray-50 rounded">
                <div className="flex items-center gap-3 mb-2">
                  <Avatar size={36} style={{ background: PRIMARY }}>{editUserTagUser.nickname[0]}</Avatar>
                  <div>
                    <Text strong style={{ fontSize: 15 }}>{editUserTagUser.nickname}</Text>
                    <br/>
                    <Text type="secondary" style={{ fontSize: 12 }}>{editUserTagUser.phone} · {editUserTagUser.region}</Text>
                  </div>
                </div>
              </div>

              {/* 当前已有标签 - 只读展示 */}
              <div className="mb-2">
                <Text strong style={{ fontSize: 14 }}>
                  <Tag color="orange" style={{ marginRight: 6 }}>当前</Tag>
                  当前用户已有标签：
                </Text>
              </div>

              {/* 按分类分组展示已有标签 */}
              <div className="mb-4 p-3" style={{ border: '1px solid #f0f0f0', borderRadius: 8, minHeight: 60 }}>
                {editUserTagIds.length === 0 ? (
                  <div className="text-center py-2">
                    <Text type="secondary">暂无标签</Text>
                  </div>
                ) : (
                  (() => {
                    const cats = TAG_CATEGORIES
                      .filter(c => c.targetType === 'user')
                      .sort((a, b) => a.sort - b.sort);
                    const lastCat = cats.slice(-1)[0];
                    return cats.map(cat => {
                      const catTags = TAGS.filter(t => t.categoryId === cat.id && editUserTagIds.includes(t.id));
                      if (catTags.length === 0) return null;
                      return (
                        <div key={cat.id} style={{ marginBottom: cat === lastCat ? 0 : 12 }}>
                          <Text type="secondary" style={{ fontSize: 12, marginBottom: 6, display: 'block' }}>
                            {cat.name}
                          </Text>
                          <div className="flex gap-2 flex-wrap">
                            {catTags.map(tag => (
                              <Tag
                                key={tag.id}
                                color={tag.color}
                                style={{ padding: '2px 10px', fontSize: 13 }}
                              >
                                {tag.name}
                              </Tag>
                            ))}
                          </div>
                        </div>
                      );
                    });
                  })()
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    );
  }

  // ── 详情视图 ──
  if (!selectedUser) return null;

  const userPosts = USER_POSTS[selectedUser.id] || [];
  const userFollows = USER_FOLLOWS[selectedUser.id] || [];
  const userFans = USER_FANS[selectedUser.id] || [];
  const userPointsRecords = USER_POINTS_RECORDS[selectedUser.id] || [];
  const userLoginLogs = USER_LOGIN_LOGS[selectedUser.id] || [];
  const userBanLogs = USER_BAN_LOGS[selectedUser.id] || [];

  const postStatusMap: Record<string, { color: string; label: string }> = {
    approved: { color: 'success', label: '已通过' },
    rejected: { color: 'error', label: '已拒绝' },
    pending: { color: 'warning', label: '待审核' },
  };

  const pointTypeMap: Record<string, { color: string; label: string }> = {
    earn: { color: 'success', label: '获得' },
    spend: { color: 'error', label: '消耗' },
    admin: { color: 'processing', label: '手动发放' },
  };

  const filteredPosts = userPosts.filter(p => {
    if (postTypeFilter !== 'all' && p.type !== postTypeFilter) return false;
    if (postStatusFilter !== 'all' && p.status !== postStatusFilter) return false;
    if (postSearch && !p.title.includes(postSearch)) return false;
    return true;
  });

  const postStats = {
    total: userPosts.length,
    image: userPosts.filter(p => p.type === 'image').length,
    video: userPosts.filter(p => p.type === 'video').length,
    pending: userPosts.filter(p => p.status === 'pending').length,
  };

  return (
    <div>
      {/* 顶部导航 */}
      <div className="flex items-center gap-3 mb-4">
        <Button icon={<ArrowLeftOutlined />} onClick={backToList}>返回</Button>
        <Breadcrumb items={[
          { title: '用户管理' },
          { title: selectedUser.nickname },
        ]} />
      </div>

      {/* 用户信息头部卡片 */}
      <Card className="mb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar size={80} style={{ background: PRIMARY, fontSize: 32 }}>
              {selectedUser.nickname[0]}
            </Avatar>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Text strong style={{ fontSize: 20 }}>{selectedUser.nickname}</Text>
                <Tag color={selectedUser.status === 'active' ? 'success' : 'error'}>
                  {selectedUser.status === 'active' ? '正常' : '已封禁'}
                </Tag>
              </div>
              <div className="text-gray-500 mb-1">{selectedUser.phone}</div>
              <Space size="large" className="text-sm text-gray-500">
                <span>{selectedUser.gender === 'male' ? <ManOutlined /> : <WomanOutlined />} {selectedUser.age}岁</span>
                <span><EnvironmentOutlined /> {selectedUser.region}</span>
                <span><ClockCircleOutlined /> 注册于 {selectedUser.registerDate}</span>
              </Space>
            </div>
          </div>
          <Space>
            <Button icon={<LockOutlined />} onClick={() => { setResetTarget(selectedUser); setResetPwdModal(true); }}>
              重置密码
            </Button>
            <Popconfirm title={selectedUser.status === 'active' ? '确认封禁该用户？' : '确认解封该用户？'}
              okText="确认" cancelText="取消">
              <Button danger={selectedUser.status === 'active'} icon={<StopOutlined />}>
                {selectedUser.status === 'active' ? '封禁用户' : '解封用户'}
              </Button>
            </Popconfirm>
          </Space>
        </div>

        {/* KPI 数字 */}
        <Divider />
        <Row gutter={24}>
          {[
            { label: '动态数', value: selectedUser.postCount, color: PRIMARY },
            { label: '粉丝数', value: selectedUser.followers, color: '#52c41a' },
            { label: '关注数', value: selectedUser.following, color: '#722ed1' },
            { label: '互关', value: Math.floor(selectedUser.followers * 0.3), color: '#fa8c16' },
            { label: '获赞数', value: Math.floor(selectedUser.postCount * 15), color: '#eb2f96' },
            { label: '收藏', value: Math.floor(selectedUser.postCount * 8), color: '#13c2c2' },
            { label: '积分', value: selectedUser.points, color: '#1677ff' },
            { label: '勋章', value: Math.floor(selectedUser.points / 500), color: '#faad14' },
            { label: '注册天数', value: Math.floor((new Date('2026-04-06').getTime() - new Date(selectedUser.registerDate).getTime()) / 86400000), color: '#9254de' },
          ].map(s => (
            <Col span={24/9} key={s.label}>
              <Statistic title={s.label} value={s.value}
                valueStyle={{ color: s.color, fontSize: 22, fontWeight: 700 }} />
            </Col>
          ))}
        </Row>
      </Card>

      {/* 6个 Tab 详情 */}
      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={detailTab} onChange={setDetailTab} style={{ padding: '0 16px' }}
          items={[
            { key: 'info', label: '基本信息' },
            { key: 'posts', label: `作品管理 (${userPosts.length})` },
            { key: 'social', label: '社交关系' },
            { key: 'tags', label: `用户标签 (${selectedUser?.tags?.length || 0})` },
            { key: 'points', label: '积分记录' },
            { key: 'logs', label: '登录日志' },
            { key: 'bans', label: '封禁记录' },
          ]}
        />
        <div style={{ padding: '0 16px 16px' }}>
          {/* Tab 1: 基本信息 */}
          {detailTab === 'info' && (
            <div>
              <Title level={5}>账号信息</Title>
              <Row gutter={[16, 16]} className="mb-4">
                <Col span={8}><Text type="secondary">用户ID</Text><br /><Text>{selectedUser.id}</Text></Col>
                <Col span={8}><Text type="secondary">手机号</Text><br /><Text>{selectedUser.phone}</Text></Col>
                <Col span={8}><Text type="secondary">注册日期</Text><br /><Text>{selectedUser.registerDate}</Text></Col>
                <Col span={8}><Text type="secondary">最后登录</Text><br /><Text>{selectedUser.lastLogin}</Text></Col>
                <Col span={8}><Text type="secondary">登录设备</Text><br /><Text>{selectedUser.device}</Text></Col>
              </Row>

              <Title level={5}>个人资料</Title>
              <Row gutter={[16, 16]} className="mb-4">
                <Col span={8}><Text type="secondary">昵称</Text><br /><Text>{selectedUser.nickname}</Text></Col>
                <Col span={8}><Text type="secondary">性别</Text><br /><Text>{selectedUser.gender === 'male' ? '男' : '女'}</Text></Col>
                <Col span={8}><Text type="secondary">年龄</Text><br /><Text>{selectedUser.age}岁</Text></Col>
                <Col span={8}><Text type="secondary">地区</Text><br /><Text>{selectedUser.region}</Text></Col>
              </Row>

              <Title level={5}>第三方授权</Title>
              <div className="space-y-2">
                {[
                  { label: '微信登录', bound: selectedUser.auths?.wechat },
                  { label: '支付宝登录', bound: selectedUser.auths?.alipay },
                  { label: 'QQ 登录', bound: selectedUser.auths?.qq },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <Text>{item.label}</Text>
                    <Space>
                      <Tag color={item.bound ? 'success' : 'default'}>{item.bound ? '已绑定' : '未绑定'}</Tag>
                      {item.bound && <Button size="small" danger>解绑</Button>}
                    </Space>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: 作品管理 */}
          {detailTab === 'posts' && (
            <div>
              {/* 统计摘要 */}
              <Row gutter={16} className="mb-4">
                <Col span={6}>
                  <Card size="small">
                    <Statistic title="总作品数" value={postStats.total} suffix="篇" valueStyle={{ color: PRIMARY }} />
                  </Card>
                </Col>
                <Col span={6}>
                  <Card size="small">
                    <Statistic title="图文" value={postStats.image} suffix="篇" valueStyle={{ color: '#1677ff' }} />
                  </Card>
                </Col>
                <Col span={6}>
                  <Card size="small">
                    <Statistic title="视频" value={postStats.video} suffix="个" valueStyle={{ color: '#722ed1' }} />
                  </Card>
                </Col>
                <Col span={6}>
                  <Card size="small">
                    <Statistic title="待审核" value={postStats.pending} suffix="篇" valueStyle={{ color: '#faad14' }} />
                  </Card>
                </Col>
              </Row>

              {/* 筛选栏 */}
              <div className="flex gap-3 mb-3">
                <Select value={postTypeFilter} onChange={setPostTypeFilter} style={{ width: 120 }}>
                  <Select.Option value="all">全部类型</Select.Option>
                  <Select.Option value="image">图文</Select.Option>
                  <Select.Option value="video">视频</Select.Option>
                </Select>
                <Select value={postStatusFilter} onChange={setPostStatusFilter} style={{ width: 120 }}>
                  <Select.Option value="all">全部状态</Select.Option>
                  <Select.Option value="approved">已通过</Select.Option>
                  <Select.Option value="pending">待审核</Select.Option>
                  <Select.Option value="rejected">已拒绝</Select.Option>
                </Select>
                <Input.Search
                  placeholder="搜索作品标题"
                  value={postSearch}
                  onChange={e => setPostSearch(e.target.value)}
                  style={{ width: 240 }}
                  allowClear
                />
              </div>

              {/* 作品卡片列表 */}
              <div className="space-y-3">
                {filteredPosts.map(post => (
                  <Card key={post.id} size="small" hoverable>
                    <div className="flex gap-4">
                      {/* 封面占位 */}
                      <div style={{
                        width: 120, height: 90, background: '#f0f0f0', borderRadius: 6,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#999', flexShrink: 0,
                      }}>
                        {post.type === 'video' ? <VideoCameraOutlined style={{ fontSize: 32 }} /> : <FileImageOutlined style={{ fontSize: 32 }} />}
                      </div>

                      {/* 内容 */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <Space>
                              <Text strong style={{ fontSize: 15 }}>{post.title}</Text>
                              <Tag color={post.type === 'video' ? 'purple' : 'blue'}>
                                {post.type === 'video' ? '视频' : '图文'}
                              </Tag>
                              <Tag color={postStatusMap[post.status]?.color}>
                                {postStatusMap[post.status]?.label}
                              </Tag>
                            </Space>
                          </div>
                          <Space>
                            <Button size="small" icon={<EyeOutlined />}
                              onClick={() => { setSelectedPost(post); setPostDetailModal(true); }}>
                              查看详情
                            </Button>
                            {post.status === 'approved' && (
                              <Popconfirm title="确认强制下架该作品？" okText="确认" cancelText="取消">
                                <Button size="small" danger>下架</Button>
                              </Popconfirm>
                            )}
                            <Popconfirm title="确认删除该作品？此操作不可恢复" okText="确认" cancelText="取消">
                              <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
                            </Popconfirm>
                          </Space>
                        </div>
                        <Text type="secondary" className="text-sm" ellipsis>{post.content}</Text>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span><HeartOutlined /> {post.likes}</span>
                          <span><MessageOutlined /> {post.comments}</span>
                          <span><StarOutlined /> {post.favorites}</span>
                          {post.type === 'video' && <span><PlayCircleOutlined /> {post.views} 播放</span>}
                          {post.type === 'video' && post.duration && <span><ClockCircleOutlined /> {post.duration}</span>}
                          <span className="ml-auto">{post.time}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
                {filteredPosts.length === 0 && (
                  <div className="text-center py-8 text-gray-400">暂无作品</div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: 社交关系 */}
          {detailTab === 'social' && (
            <Row gutter={16}>
              <Col span={12}>
                <Card title={`关注列表 (${userFollows.length})`} size="small">
                  <div className="space-y-2" style={{ maxHeight: 400, overflow: 'auto' }}>
                    {userFollows.map(u => (
                      <div key={u.id} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                        <Space>
                          <Avatar style={{ background: PRIMARY }}>{u.nickname[0]}</Avatar>
                          <div>
                            <div><Text strong>{u.nickname}</Text></div>
                            <div className="text-xs text-gray-400">{u.region} · {u.postCount}篇动态</div>
                          </div>
                        </Space>
                        <Button size="small" type="link" onClick={() => openDetail(USERS.find(user => user.id === u.id)!)}>
                          查看
                        </Button>
                      </div>
                    ))}
                    {userFollows.length === 0 && <div className="text-center py-4 text-gray-400">暂无关注</div>}
                  </div>
                </Card>
              </Col>
              <Col span={12}>
                <Card title={`粉丝列表 (${userFans.length})`} size="small">
                  <div className="space-y-2" style={{ maxHeight: 400, overflow: 'auto' }}>
                    {userFans.map(u => (
                      <div key={u.id} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                        <Space>
                          <Avatar style={{ background: PRIMARY }}>{u.nickname[0]}</Avatar>
                          <div>
                            <div><Text strong>{u.nickname}</Text></div>
                            <div className="text-xs text-gray-400">{u.region} · {u.postCount}篇动态</div>
                          </div>
                        </Space>
                        <Button size="small" type="link" onClick={() => openDetail(USERS.find(user => user.id === u.id)!)}>
                          查看
                        </Button>
                      </div>
                    ))}
                    {userFans.length === 0 && <div className="text-center py-4 text-gray-400">暂无粉丝</div>}
                  </div>
                </Card>
              </Col>
            </Row>
          )}

          {/* Tab 4: 用户标签 */}
          {detailTab === 'tags' && (
            <div>
              {(() => {
                const userTags = (selectedUser?.tags || [])
                  .map((tid: string) => TAGS.find(t => t.id === tid))
                  .filter(Boolean);
                return (
                  <Table
                    dataSource={userTags}
                    rowKey="id"
                    size="small"
                    pagination={false}
                    columns={[
                      {
                        title: '标签名称',
                        dataIndex: 'name',
                        render: (v: string, row: any) => (
                          <Tag color={row.color} style={{ marginRight: 0 }}>{v}</Tag>
                        ),
                      },
                      {
                        title: '所属分类',
                        width: 160,
                        render: (_: any, row: any) =>
                          TAG_CATEGORIES.find(c => c.id === row.categoryId)?.name || '-',
                      },
                      {
                        title: '标签分数',
                        dataIndex: 'score',
                        width: 120,
                        render: (v: number) => (
                          <span style={{
                            color: v > 0 ? '#52c41a' : v < 0 ? '#ff4d4f' : '#8c8c8c',
                            fontWeight: 600,
                          }}>
                            {v > 0 ? `+${v}` : v}
                          </span>
                        ),
                      },
                    ]}
                  />
                );
              })()}
            </div>
          )}

          {/* Tab 5: 积分记录 */}
          {detailTab === 'points' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <Statistic title="当前积分余额" value={selectedUser.points} suffix="分"
                  valueStyle={{ color: PRIMARY, fontSize: 32, fontWeight: 700 }} />
                <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
                  onClick={() => setGrantPointsModal(true)}>
                  手动发放积分
                </Button>
              </div>
              <Table
                dataSource={userPointsRecords}
                rowKey="id"
                size="small"
                pagination={{ pageSize: 10 }}
                columns={[
                  { title: '时间', dataIndex: 'time', width: 150 },
                  { title: '类型', dataIndex: 'type', width: 100, render: (v: string) =>
                    <Tag color={pointTypeMap[v]?.color}>{pointTypeMap[v]?.label}</Tag> },
                  { title: '积分变动', dataIndex: 'amount', width: 100, render: (v: number, row: any) =>
                    <span style={{ color: row.type === 'spend' ? '#ff4d4f' : '#52c41a', fontWeight: 600 }}>
                      {row.type === 'spend' ? `-${v}` : `+${v}`}
                    </span> },
                  { title: '原因', dataIndex: 'reason' },
                  { title: '余额', dataIndex: 'balance', width: 100 },
                ]}
              />
            </div>
          )}

          {/* Tab 6: 登录日志 */}
          {detailTab === 'logs' && (
            <Table
              dataSource={userLoginLogs}
              rowKey="time"
              size="small"
              pagination={{ pageSize: 10 }}
              columns={[
                { title: '登录时间', dataIndex: 'time' },
                { title: '设备型号', dataIndex: 'device' },
                { title: 'IP地址', dataIndex: 'ip' },
                { title: '登录地点', dataIndex: 'location' },
              ]}
            />
          )}

          {/* Tab 7: 封禁记录 */}
          {detailTab === 'bans' && (
            <div>
              {userBanLogs.length > 0 ? (
                <Timeline
                  items={userBanLogs.map(log => ({
                    color: log.status === 'active' ? 'red' : 'gray',
                    children: (
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <Text strong>{log.time}</Text>
                          <Tag color={log.status === 'active' ? 'error' : 'default'}>
                            {log.status === 'active' ? '封禁中' : '已解封'}
                          </Tag>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>封禁原因：{log.reason}</div>
                          <div>操作人：{log.operator}</div>
                          <div>封禁时长：{log.duration}</div>
                        </div>
                        {log.status === 'active' && (
                          <Popconfirm title="确认解封该用户？" okText="确认" cancelText="取消">
                            <Button size="small" type="primary" className="mt-2">立即解封</Button>
                          </Popconfirm>
                        )}
                      </div>
                    ),
                  }))}
                />
              ) : (
                <div className="text-center py-8 text-gray-400">该用户无封禁记录</div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* 作品详情 Modal */}
      <Modal
        title="作品详情"
        open={postDetailModal}
        onCancel={() => setPostDetailModal(false)}
        width={720}
        footer={null}
      >
        {selectedPost && (
          <div>
            <div className="mb-4">
              <Space>
                <Tag color={selectedPost.type === 'video' ? 'purple' : 'blue'}>
                  {selectedPost.type === 'video' ? '视频' : '图文'}
                </Tag>
                <Tag color={postStatusMap[selectedPost.status]?.color}>
                  {postStatusMap[selectedPost.status]?.label}
                </Tag>
              </Space>
            </div>
            <Title level={5}>{selectedPost.title}</Title>
            <div className="mb-4 p-4 bg-gray-50 rounded" style={{ minHeight: 200 }}>
              <Text>{selectedPost.content}</Text>
            </div>
            <Row gutter={16}>
              <Col span={6}><Statistic title="点赞" value={selectedPost.likes} /></Col>
              <Col span={6}><Statistic title="评论" value={selectedPost.comments} /></Col>
              <Col span={6}><Statistic title="收藏" value={selectedPost.favorites} /></Col>
              <Col span={6}><Statistic title="浏览" value={selectedPost.views} /></Col>
            </Row>
            <Divider />
            <div className="text-sm text-gray-500">发布时间：{selectedPost.time}</div>
          </div>
        )}
      </Modal>

      {/* 手动发放积分 Modal */}
      <Modal
        title="手动发放积分"
        open={grantPointsModal}
        onCancel={() => setGrantPointsModal(false)}
        width={440}
        footer={
          <Space>
            <Button onClick={() => setGrantPointsModal(false)}>取消</Button>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}>确认发放</Button>
          </Space>
        }
      >
        <div className="mb-4">
          <Text>目标用户：<Text strong>{selectedUser.nickname}（{selectedUser.phone}）</Text></Text>
        </div>
        <Form layout="vertical">
          <Form.Item label="发放积分数">
            <Input type="number" placeholder="请输入积分数量" min={1} />
          </Form.Item>
          <Form.Item label="发放原因">
            <Input.TextArea rows={2} placeholder="请输入发放原因，将显示在积分记录中" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 重置密码 Modal */}
      <Modal
        title={`重置密码 — ${resetTarget?.nickname}`}
        open={resetPwdModal}
        onCancel={() => setResetPwdModal(false)}
        width={420}
        footer={
          <Space>
            <Button onClick={() => setResetPwdModal(false)}>取消</Button>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
              onClick={() => setResetPwdModal(false)}>确认重置</Button>
          </Space>
        }
      >
        <div className="text-sm text-gray-500 mb-4">
          将为用户 <Text strong>{resetTarget?.nickname}（{resetTarget?.phone}）</Text> 重置登录密码。
        </div>
        <Form layout="vertical">
          <Form.Item label="新密码" required>
            <Input.Password placeholder="请输入新密码（至少8位）" />
          </Form.Item>
          <Form.Item label="确认新密码" required>
            <Input.Password placeholder="请再次输入新密码" />
          </Form.Item>
        </Form>
        <div className="text-xs text-gray-400 mt-2">重置后用户需使用新密码重新登录，原密码立即失效。</div>
      </Modal>
    </div>
  );
};

// ─── 组织管理 ────────────────────────────────────────────
const OrgPage: React.FC<{ setActivePage?: (page: string) => void; setSelectedUser?: (user: any) => void }> = ({ setActivePage, setSelectedUser }) => {
  const [selectedOrg, setSelectedOrg] = useState<string>('root');
  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [currentOrg, setCurrentOrg] = useState<any>(null);
  const [memberDetailModal, setMemberDetailModal] = useState(false);
  const [changeOrgModal, setChangeOrgModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [targetOrgs, setTargetOrgs] = useState<string[]>([]);
  const [showDirectOnly, setShowDirectOnly] = useState(false);

  // 筛选条件
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // 获取组织及其所有下级组织的成员
  const getOrgMembers = (orgKey: string, directOnly: boolean = false): any[] => {
    const directMembers = ORG_MEMBERS[orgKey] || [];

    // 如果只显示直属成员
    if (directOnly) {
      // 对于根组织，需要过滤掉那些同时属于子组织的成员
      if (orgKey === 'root') {
        return directMembers.filter(member => {
          // 检查该成员是否属于任何子组织
          const belongsToSubOrg = Object.keys(ORG_MEMBERS).some(key => {
            if (key === 'root') return false;
            const subMembers = ORG_MEMBERS[key] || [];
            return subMembers.find(m => m.id === member.id);
          });
          return !belongsToSubOrg; // 只返回不属于任何子组织的成员
        });
      }
      // 其他组织直接返回直属成员
      return directMembers;
    }

    // 获取所有下级组织的key
    const getChildOrgKeys = (key: string): string[] => {
      const childKeys: string[] = [];
      Object.keys(ORG_MEMBERS).forEach(k => {
        if (k.startsWith(key + '-') || (key === 'root' && k !== 'root')) {
          childKeys.push(k);
        }
      });
      return childKeys;
    };

    // 如果是root，返回所有成员
    if (orgKey === 'root') {
      return ORG_MEMBERS['root'];
    }

    // 收集当前组织和所有下级组织的成员
    const allMembers: any[] = [...directMembers];
    const childKeys = getChildOrgKeys(orgKey);

    childKeys.forEach(childKey => {
      const childMembers = ORG_MEMBERS[childKey] || [];
      childMembers.forEach(member => {
        // 避免重复添加
        if (!allMembers.find(m => m.id === member.id)) {
          allMembers.push(member);
        }
      });
    });

    return allMembers;
  };

  // 获取成员所属的所有组织名称
  const getMemberOrgs = (memberId: number): string => {
    const orgNames: string[] = [];
    const orgMap: Record<string, string> = {
      'root': '益寿巴渝平台',
      'org1': '渝中区老年大学',
      'org1-1': '书法班',
      'org1-2': '太极班',
      'org2': '南岸区夕阳红协会',
      'org2-1': '广场舞队',
      'org3': '江北区长者中心',
    };

    Object.keys(ORG_MEMBERS).forEach(orgKey => {
      const members = ORG_MEMBERS[orgKey] || [];
      if (members.find(m => m.id === memberId)) {
        orgNames.push(orgMap[orgKey] || orgKey);
      }
    });

    // 如果只在 root 组织中，显示"益寿巴渝平台"
    if (orgNames.length === 1 && orgNames[0] === '益寿巴渝平台') {
      return '益寿巴渝平台';
    }

    // 过滤掉 root，只显示具体的子组织
    const filteredOrgs = orgNames.filter(name => name !== '益寿巴渝平台');
    return filteredOrgs.length > 0 ? filteredOrgs.join('、') : '益寿巴渝平台';
  };

  const members = getOrgMembers(selectedOrg, showDirectOnly);

  // 筛选成员
  const filteredMembers = members.filter(member => {
    // 搜索筛选：昵称或手机号
    if (searchText && !(member.name.includes(searchText) || member.phone.includes(searchText))) {
      return false;
    }
    // 状态筛选
    if (statusFilter !== 'all' && member.status !== statusFilter) {
      return false;
    }
    return true;
  });

  // 组织穿梭框数据源
  const orgTransferData = [
    { key: 'root', title: '益寿巴渝平台' },
    { key: 'org1', title: '渝中区老年大学' },
    { key: 'org1-1', title: '渝中区老年大学 / 书法班' },
    { key: 'org1-2', title: '渝中区老年大学 / 太极班' },
    { key: 'org2', title: '南岸区夕阳红协会' },
    { key: 'org2-1', title: '南岸区夕阳红协会 / 广场舞队' },
    { key: 'org3', title: '江北区长者中心' },
  ];

  const handleEdit = (org: any) => {
    setCurrentOrg(org);
    setEditModal(true);
  };

  const handleDelete = (orgKey: string) => {
    message.success('组织已删除');
  };

  const handleAddChild = (org: any) => {
    setCurrentOrg(org);
    setAddModal(true);
  };

  const handleMemberDetail = (member: any) => {
    if (setActivePage && setSelectedUser) {
      // 尝试从 USERS 中找到对应的完整用户数据
      const fullUser = USERS.find(u => u.id === member.id);

      if (fullUser) {
        // 如果找到完整用户数据，使用完整数据
        setSelectedUser(fullUser);
      } else {
        // 如果没有找到，创建一个基础用户对象
        const userFromMember = {
          id: member.id,
          nickname: member.name,
          phone: member.phone,
          status: member.status,
          region: '重庆市渝中区',
          registerDate: '2025-01-15',
          postCount: 0,
          points: 0,
          followers: 0,
          following: 0,
          gender: 'male',
          age: 65,
          lastLogin: '2026-04-06 14:30',
          device: 'iPhone 14',
          auths: { wechat: false, alipay: false, qq: false },
        };
        setSelectedUser(userFromMember);
      }
      setActivePage('user');
    }
  };

  const handleChangeOrg = (member: any) => {
    setSelectedMember(member);
    // 模拟当前成员已加入的组织
    setTargetOrgs(['org1', 'org1-1']);
    setChangeOrgModal(true);
  };

  const handleToggleMemberStatus = (member: any) => {
    const isActive = member.status === 'active';
    Modal.confirm({
      title: isActive ? '确认封禁该用户？' : '确认解封该用户？',
      content: `确定要${isActive ? '封禁' : '解封'}"${member.name}"吗？`,
      okText: '确认',
      cancelText: '取消',
      onOk: () => message.success(isActive ? '用户已封禁' : '用户已解封'),
    });
  };

  const handleRemoveMember = (member: any) => {
    Modal.confirm({
      title: '确认移除',
      content: `确定要将"${member.name}"从当前组织移除吗？`,
      okText: '确认',
      cancelText: '取消',
      onOk: () => message.success('成员已移除'),
    });
  };

  const renderTreeTitle = (node: any) => (
    <div className="flex items-center justify-between group" style={{ width: '100%', paddingRight: 8 }}>
      <span className="flex items-center gap-2">
        <span style={{ color: PRIMARY }}>{node.icon}</span>
        <span>{node.title}</span>
      </span>
      <Dropdown
        menu={{
          items: [
            { key: 'edit', label: '编辑', icon: <EditOutlined />, onClick: () => handleEdit(node) },
            { key: 'add', label: '添加下级组织', icon: <PlusOutlined />, onClick: () => handleAddChild(node) },
            { key: 'delete', label: '删除', icon: <DeleteOutlined />, danger: true, onClick: () => {
              Modal.confirm({
                title: '确认删除',
                content: `确定要删除"${node.title}"吗？删除后该组织及其下级组织将被移除。`,
                okText: '确认',
                cancelText: '取消',
                onOk: () => handleDelete(node.key),
              });
            }},
          ],
        }}
        trigger={['click']}
      >
        <MoreOutlined
          className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-primary"
          style={{ fontSize: 16, padding: '4px' }}
          onClick={(e) => e.stopPropagation()}
        />
      </Dropdown>
    </div>
  );

  const treeDataWithActions = (nodes: any[]): any[] => {
    return nodes.map(node => ({
      ...node,
      title: renderTreeTitle(node),
      children: node.children ? treeDataWithActions(node.children) : undefined,
    }));
  };

  const memberCols = [
    { title: '昵称', dataIndex: 'name' },
    { title: '角色', dataIndex: 'role' },
    { title: '手机号', dataIndex: 'phone' },
    { title: '组织', render: (_: any, record: any) => {
      const orgs = getMemberOrgs(record.id);
      return (
        <Tooltip title={orgs}>
          <span style={{
            maxWidth: 200,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            display: 'inline-block'
          }}>
            {orgs}
          </span>
        </Tooltip>
      );
    }},
    { title: '状态', dataIndex: 'status', render: (v: string, record: any) => (
      <Tag
        color={v === 'active' ? 'success' : 'error'}
        style={{ cursor: 'pointer' }}
        onClick={() => handleToggleMemberStatus(record)}
      >
        {v === 'active' ? '正常' : '已封禁'}
      </Tag>
    )},
    { title: '操作', width: 80, render: (_: any, record: any) => (
      <Dropdown
        menu={{
          items: [
            { key: 'detail', label: '详情', icon: <EyeOutlined />, onClick: () => handleMemberDetail(record) },
            { key: 'change', label: '变更组织', icon: <SwapOutlined />, onClick: () => handleChangeOrg(record) },
            { key: 'remove', label: '移除组织', icon: <DeleteOutlined />, danger: true, onClick: () => handleRemoveMember(record) },
          ],
        }}
        trigger={['click']}
      >
        <Button size="small" icon={<MoreOutlined />} />
      </Dropdown>
    )},
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Title level={4} style={{ margin: 0 }}>组织管理</Title>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={8}>
          <Card size="small">
            <Statistic
              title="组织总数"
              value={9}
              prefix={<BankOutlined style={{ color: PRIMARY }} />}
              valueStyle={{ color: PRIMARY, fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card size="small">
            <Statistic
              title="成员总数"
              value={8}
              prefix={<TeamOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a', fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card size="small">
            <Statistic
              title="管理员数量"
              value={3}
              prefix={<UserOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontSize: 24 }}
            />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <div className="flex" style={{ minHeight: 480 }}>
          <div className="org-tree-container" style={{ width: 280 }}>
            <div className="text-xs text-gray-400 mb-2 px-1">组织架构</div>
            <Tree
              treeData={treeDataWithActions(ORGS)}
              defaultExpandAll
              selectedKeys={[selectedOrg]}
              onSelect={(keys) => keys[0] && setSelectedOrg(keys[0] as string)}
            />
          </div>
          <div className="flex-1 p-4">
            {/* 筛选条件 */}
            <Card className="mb-3" size="small" style={{ background: '#fafafa' }}>
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <Input
                    placeholder="搜索昵称/手机号"
                    prefix={<SearchOutlined />}
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    allowClear
                  />
                </Col>
                <Col span={6}>
                  <Select value={statusFilter} onChange={setStatusFilter} style={{ width: '100%' }}>
                    <Select.Option value="all">全部状态</Select.Option>
                    <Select.Option value="active">正常</Select.Option>
                    <Select.Option value="banned">已封禁</Select.Option>
                  </Select>
                </Col>
                <Col span={10} className="flex justify-end items-center">
                  <Button icon={<ReloadOutlined />} onClick={() => { setSearchText(''); setStatusFilter('all'); }}>
                    重置
                  </Button>
                </Col>
              </Row>
            </Card>

            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <Text strong>成员列表</Text>
                <Radio.Group value={showDirectOnly} onChange={(e) => setShowDirectOnly(e.target.value)} size="small">
                  <Radio value={false}>全部成员</Radio>
                  <Radio value={true}>仅直属成员</Radio>
                </Radio.Group>
              </div>
              <Space>
                <Button size="small" icon={<PlusOutlined />} onClick={() => { setCurrentOrg(null); setAddModal(true); }}>新增组织</Button>
                <Button size="small" type="primary" icon={<PlusOutlined />}
                  style={{ background: PRIMARY, borderColor: PRIMARY }}>添加成员</Button>
              </Space>
            </div>
            <Table dataSource={filteredMembers} columns={memberCols} rowKey="id"
              pagination={false} size="small" />
          </div>
        </div>
      </Card>

      {/* 编辑组织弹窗 */}
      <Modal
        title="编辑组织"
        open={editModal}
        onCancel={() => setEditModal(false)}
        onOk={() => { message.success('组织信息已更新'); setEditModal(false); }}
        okText="保存"
        cancelText="取消"
      >
        <Form layout="vertical">
          <Form.Item label="组织名称" required>
            <Input placeholder="请输入组织名称" defaultValue={currentOrg?.title} />
          </Form.Item>
        </Form>
      </Modal>

      {/* 添加下级组织弹窗 */}
      <Modal
        title={currentOrg ? `为"${currentOrg.title}"添加下级组织` : '新增组织'}
        open={addModal}
        onCancel={() => setAddModal(false)}
        onOk={() => { message.success('组织已添加'); setAddModal(false); }}
        okText="添加"
        cancelText="取消"
      >
        <Form layout="vertical">
          <Form.Item label="组织名称" required>
            <Input placeholder="请输入组织名称" />
          </Form.Item>
          <Form.Item label="上级组织">
            <Cascader
              options={[
                { value: 'root', label: '益寿巴渝平台', children: [
                  { value: 'org1', label: '渝中区老年大学', children: [
                    { value: 'org1-1', label: '书法班' },
                    { value: 'org1-2', label: '太极班' },
                  ]},
                  { value: 'org2', label: '南岸区夕阳红协会', children: [
                    { value: 'org2-1', label: '广场舞队' },
                  ]},
                  { value: 'org3', label: '江北区长者中心' },
                ]},
              ]}
              placeholder="请选择上级组织（不选则为顶级组织）"
              changeOnSelect
              defaultValue={currentOrg ? [currentOrg.key] : undefined}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* 成员详情弹窗 */}
      <Modal
        title="成员详情"
        open={memberDetailModal}
        onCancel={() => setMemberDetailModal(false)}
        footer={[
          <Button key="close" onClick={() => setMemberDetailModal(false)}>关闭</Button>
        ]}
      >
        {selectedMember && (
          <div>
            <p><strong>姓名：</strong>{selectedMember.name}</p>
            <p><strong>角色：</strong>{selectedMember.role}</p>
            <p><strong>手机号：</strong>{selectedMember.phone}</p>
            <p><strong>状态：</strong>
              <Tag color={selectedMember.status === 'active' ? 'success' : 'error'}>
                {selectedMember.status === 'active' ? '正常' : '已封禁'}
              </Tag>
            </p>
          </div>
        )}
      </Modal>

      {/* 变更组织弹窗 */}
      <Modal
        title="变更组织"
        open={changeOrgModal}
        onCancel={() => setChangeOrgModal(false)}
        onOk={() => { message.success('组织变更成功'); setChangeOrgModal(false); }}
        okText="确认变更"
        cancelText="取消"
        width={700}
      >
        <div className="mb-3">
          <Text>成员：<strong>{selectedMember?.name}</strong></Text>
          <div className="text-xs text-gray-400 mt-1">可以选择多个组织，该成员将同时属于这些组织</div>
        </div>
        <Transfer
          dataSource={orgTransferData}
          titles={['可选组织', '已加入组织']}
          targetKeys={targetOrgs}
          onChange={setTargetOrgs}
          render={item => item.title}
          listStyle={{ width: 280, height: 400 }}
          showSearch
          filterOption={(inputValue, item) => item.title.indexOf(inputValue) !== -1}
          locale={{ itemUnit: '项', itemsUnit: '项' }}
        />
      </Modal>
    </div>
  );
};

// ─── 内容管理 ────────────────────────────────────────────
const ContentPage: React.FC<{
  setActivePage: (page: string) => void;
  setSelectedUser: (user: any) => void;
  mode?: 'review' | 'list'; // review=审核 only pending, list=已审核列表 approved/rejected
}> = ({ setActivePage, setSelectedUser, mode = 'review' }) => {
  const [typeFilter, setTypeFilter] = useState<'all' | 'image' | 'video'>('all');
  const [authorSearch, setAuthorSearch] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);
  const [keywordSearch, setKeywordSearch] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [detailModal, setDetailModal] = useState(false);
  const [selectedContent, setSelectedContent] = useState<any>(null);
  const [rejectModal, setRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectType, setRejectType] = useState('custom');
  const [batchReject, setBatchReject] = useState(false);
  // 打标相关状态
  const [taggingModal, setTaggingModal] = useState(false);
  const [taggingContent, setTaggingContent] = useState<any>(null);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  // 批量打标相关状态
  const [batchTagging, setBatchTagging] = useState(false);
  const [batchTaggingIds, setBatchTaggingIds] = useState<(string | number)[]>([]);
  // 查看/编辑标签弹窗
  const [tagEditModal, setTagEditModal] = useState(false);
  const [editTagContent, setEditTagContent] = useState<any>(null);
  const [editTagIds, setEditTagIds] = useState<string[]>([]);
  // 补充标签：1 级分类选择
  const [contentTagPickerCatId, setContentTagPickerCatId] = useState<string>('');

  // 帮用户批量上传作品
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadUserId, setUploadUserId] = useState<number | undefined>(undefined);
  const [uploadFileList, setUploadFileList] = useState<any[]>([]);

  const statusMap: Record<string, {color: string; label: string}> = {
    pending: { color: 'warning', label: '待审核' },
    approved: { color: 'success', label: '已通过' },
    rejected: { color: 'error', label: '已拒绝' },
  };

  // 审核模式：只显示待审核内容；列表模式：显示已审核内容
  const getDefaultStatus = () => {
    if (mode === 'review') return 'pending';
    return 'all';
  };
  const [statusFilter, setStatusFilter] = useState(getDefaultStatus());

  // 当 mode 改变时，重置 statusFilter
  React.useEffect(() => {
    setStatusFilter(getDefaultStatus());
  }, [mode]);

  // 筛选逻辑
  const filteredContents = CONTENTS.filter(c => {
    // 内容类型筛选
    if (typeFilter !== 'all' && c.type !== typeFilter) return false;
    // 审核模式：只显示待审核；列表模式：只显示已审核
    if (mode === 'review') {
      if (c.status !== 'pending') return false;
    } else {
      if (c.status === 'pending') return false;
    }
    // 状态筛选
    if (mode === 'list' && statusFilter !== 'all' && c.status !== statusFilter) return false;
    // 作者筛选
    if (authorSearch && !c.author.includes(authorSearch) && !c.authorId.toString().includes(authorSearch)) return false;
    // 日期筛选
    if (dateRange && dateRange[0] && dateRange[1]) {
      const createTime = new Date(c.createTime);
      if (createTime < dateRange[0] || createTime > dateRange[1]) return false;
    }
    // 关键词筛选
    if (keywordSearch && !c.title.includes(keywordSearch) && !c.content.includes(keywordSearch)) return false;
    return true;
  });

  // 统计数据
  const stats = {
    pending: CONTENTS.filter(c => c.status === 'pending').length,
    todayReviewed: CONTENTS.filter(c => c.reviewedAt && c.reviewedAt.startsWith('2026-04-06')).length,
    todayApproved: CONTENTS.filter(c => c.reviewedAt && c.reviewedAt.startsWith('2026-04-06') && c.status === 'approved').length,
    total: CONTENTS.length,
    approved: CONTENTS.filter(c => c.status === 'approved').length,
    rejected: CONTENTS.filter(c => c.status === 'rejected').length,
  };
  const todayPassRate = stats.todayReviewed > 0 ? ((stats.todayApproved / stats.todayReviewed) * 100).toFixed(1) : '0';

  // 重置筛选
  const resetFilters = () => {
    setStatusFilter(getDefaultStatus());
    setTypeFilter('all');
    setAuthorSearch('');
    setDateRange(null);
    setKeywordSearch('');
  };

  // 查看详情
  const viewDetail = (record: any) => {
    setSelectedContent(record);
    setDetailModal(true);
  };

  // 单条通过 → 打开审核弹窗（展示当前内容已有标签，不再打标）
  const handleApprove = (record: any) => {
    setTaggingContent(record);
    setSelectedTagIds(record.tags || []);
    setBatchTagging(false);
    setBatchTaggingIds([]);
    setTaggingModal(true);
  };

  // 单条拒绝 → 直接打开拒绝原因弹窗
  const handleReject = (record: any) => {
    setSelectedContent(record);
    setBatchReject(false);
    setRejectModal(true);
  };

  // 审核弹窗：确认通过（不再为内容打标，仅维持作品既有标签）
  const confirmTaggingApprove = () => {
    if (batchTagging) {
      CONTENTS.filter(c => batchTaggingIds.includes(c.id)).forEach(c => {
        c.status = 'approved';
        c.reviewedAt = dayjs().format('YYYY-MM-DD HH:mm:ss');
        c.reviewer = '当前审核员';
      });
      message.success(`已批量通过 ${batchTaggingIds.length} 条内容`);
      setSelectedRowKeys([]);
    } else if (taggingContent) {
      taggingContent.status = 'approved';
      taggingContent.reviewedAt = dayjs().format('YYYY-MM-DD HH:mm:ss');
      taggingContent.reviewer = '当前审核员';
      message.success('审核通过');
    }
    setTaggingModal(false);
    setTaggingContent(null);
    setSelectedTagIds([]);
    setBatchTagging(false);
    setBatchTaggingIds([]);
  };


  // 批量通过 → 打开打标弹窗
  const handleBatchApprove = () => {
    setBatchTagging(true);
    setBatchTaggingIds([...selectedRowKeys]);
    setSelectedTagIds([]);
    setTaggingModal(true);
  };

  // 批量拒绝 → 直接打开拒绝原因弹窗
  const handleBatchReject = () => {
    setBatchReject(true);
    setRejectModal(true);
  };

  // 确认拒绝
  const confirmReject = () => {
    if (!rejectReason || rejectReason.length < 10) {
      message.error('拒绝原因至少需要10个字');
      return;
    }
    if (batchReject) {
      CONTENTS.filter(c => selectedRowKeys.includes(c.id)).forEach(c => {
        c.status = 'rejected';
        c.rejectReason = rejectReason;
        c.reviewedAt = dayjs().format('YYYY-MM-DD HH:mm:ss');
        c.reviewer = '当前审核员';
      });
      message.success(`已批量拒绝 ${selectedRowKeys.length} 条内容`);
      setSelectedRowKeys([]);
    } else {
      if (selectedContent) {
        selectedContent.status = 'rejected';
        selectedContent.rejectReason = rejectReason;
        selectedContent.reviewedAt = dayjs().format('YYYY-MM-DD HH:mm:ss');
        selectedContent.reviewer = '当前审核员';
      }
      message.success('已拒绝');
    }
    setBatchReject(false);
    setRejectModal(false);
    setRejectReason('');
    setRejectType('custom');
  };

  // ─── 帮用户批量上传作品 ───
  // 打开弹窗（重置全部状态）
  const openUploadModal = () => {
    setUploadUserId(undefined);
    setUploadFileList([]);
    setUploadModal(true);
  };

  // 释放图片缩略图占用的 blob URL
  const revokeThumb = (f: any) => {
    if (f?.thumb && String(f.thumb).startsWith('blob:')) URL.revokeObjectURL(f.thumb);
  };

  // 上传文件变化：标题、描述默认取文件名（去扩展名）；仅图片生成 blob 缩略图
  const handleUploadChange = ({ fileList }: any) => {
    const next = fileList.map((f: any) => {
      if (f.title !== undefined) return f;
      const isVideo = (f.type || '').startsWith('video') || /\.(mp4|mov|avi|mkv|webm)$/i.test(f.name || '');
      let thumb = '';
      if (!isVideo && f.originFileObj) {
        try { thumb = URL.createObjectURL(f.originFileObj); } catch { thumb = ''; }
      }
      const base = (f.name || '').replace(/\.[^.]+$/, '');
      return {
        ...f,
        mediaType: isVideo ? 'video' : 'image',
        thumb,
        title: base,
        content: base,
      };
    });
    setUploadFileList(next);
  };

  // 修改某一行
  const updateUploadRow = (uid: string, patch: any) => {
    setUploadFileList(prev => prev.map(f => f.uid === uid ? { ...f, ...patch } : f));
  };

  // 删除某一行
  const removeUploadRow = (uid: string) => {
    setUploadFileList(prev => {
      prev.filter(f => f.uid === uid).forEach(revokeThumb);
      return prev.filter(f => f.uid !== uid);
    });
  };

  // 关闭弹窗（取消）：释放缩略图并清空
  const closeUploadModal = () => {
    uploadFileList.forEach(revokeThumb);
    setUploadFileList([]);
    setUploadModal(false);
  };


  // 确认上传 → 以「待审核」状态插入内容列表
  const submitUpload = () => {
    if (uploadUserId === undefined) { message.error('请选择上传用户'); return; }
    if (uploadFileList.length === 0) { message.error('请至少上传一个作品'); return; }
    const emptyTitle = uploadFileList.findIndex((f: any) => !String(f.title || '').trim());
    if (emptyTitle >= 0) { message.error(`第 ${emptyTitle + 1} 个作品缺少标题，请补全`); return; }
    const emptyDesc = uploadFileList.findIndex((f: any) => !String(f.content || '').trim());
    if (emptyDesc >= 0) { message.error(`第 ${emptyDesc + 1} 个作品缺少描述，请补全`); return; }
    const user = USERS.find(u => u.id === uploadUserId);
    const now = dayjs().format('YYYY-MM-DD HH:mm:ss');
    let maxId = CONTENTS.reduce((m, c) => Math.max(m, c.id), 0);
    uploadFileList.forEach((f: any) => {
      maxId += 1;
      CONTENTS.unshift({
        id: maxId,
        type: f.mediaType,
        title: String(f.title).trim(),
        author: user ? user.nickname : '未知用户',
        authorId: uploadUserId,
        createTime: now,
        status: 'pending',
        content: f.content || '',
        likes: 0, comments: 0, favorites: 0, views: 0, shares: 0,
        thumbnail: f.thumb || `https://picsum.photos/seed/${maxId}/400/300`,
        duration: f.mediaType === 'video' ? '00:00' : undefined,
      } as any);
    });
    message.success(`已为「${user ? user.nickname : '该用户'}」上传 ${uploadFileList.length} 个作品，等待审核`);
    // 缩略图已交由内容列表继续使用，此处只清空列表、不释放 blob
    setUploadFileList([]);
    setUploadModal(false);
  };

  const cols = [
    { title: '序号', width: 60, render: (_: any, __: any, index: number) => index + 1 },
    { title: '类型', dataIndex: 'type', width: 80, render: (v: string) =>
      v === 'image' ? <FileImageOutlined style={{ fontSize: 18, color: '#1890ff' }} /> : <PlayCircleOutlined style={{ fontSize: 18, color: '#52c41a' }} />
    },
    { title: '标题', dataIndex: 'title', render: (v: string, row: any) =>
      <a onClick={() => viewDetail(row)} style={{ color: PRIMARY }}>{v}</a>
    },
    { title: '作者', dataIndex: 'author', render: (v: string, row: any) =>
      <a onClick={() => { setActivePage('user'); setSelectedUser(USERS.find(u => u.id === row.authorId)); }} style={{ color: PRIMARY }}>{v}</a>
    },
    { title: '标签数量', width: 100, render: (_: any, row: any) => {
      const count = row.tags ? row.tags.length : 0;
      return (
        <a
          onClick={() => {
            setEditTagContent(row);
            setEditTagIds(row.tags ? [...row.tags] : []);
            setContentTagPickerCatId('');
            setTagEditModal(true);
          }}
          style={{ color: PRIMARY, cursor: 'pointer' }}
        >
          <Tag color={count > 0 ? 'blue' : 'default'}>{count}</Tag>
        </a>
      );
    }},
    { title: '发布时间', dataIndex: 'createTime', width: 150 },
    { title: '互动数据', width: 180, render: (_: any, row: any) => (
      <Space size={16}>
        <span><LikeOutlined /> {row.likes}</span>
        <span><CommentOutlined /> {row.comments}</span>
        <span><EyeOutlined /> {row.views}</span>
      </Space>
    )},
    { title: '状态', dataIndex: 'status', width: 100, render: (v: string) =>
      <Tag color={statusMap[v]?.color}>{statusMap[v]?.label}</Tag> },
    { title: '操作', width: mode === 'review' ? 200 : 80, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => viewDetail(row)}>详情</Button>
        {mode === 'review' && row.status === 'pending' && (
          <>
            <Button size="small" style={{ color: '#52c41a', borderColor: '#52c41a' }} onClick={() => handleApprove(row)}>通过</Button>
            <Button size="small" danger onClick={() => handleReject(row)}>拒绝</Button>
          </>
        )}
      </Space>
    )},
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Title level={4} style={{ margin: 0 }}>{mode === 'review' ? '内容审核' : '内容列表'}</Title>
      </div>

      {/* 统计卡片 */}
      {mode === 'review' ? (
        <div className="grid grid-cols-4 gap-4 mb-4">
          <Card size="small">
            <Statistic title="待审核" value={stats.pending} valueStyle={{ color: PRIMARY }} />
          </Card>
          <Card size="small">
            <Statistic title="今日已审核" value={stats.todayReviewed} />
          </Card>
          <Card size="small">
            <Statistic title="今日通过率" value={todayPassRate} suffix="%" valueStyle={{ color: '#52c41a' }} />
          </Card>
          <Card size="small">
            <Statistic title="累计审核" value={stats.total} />
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 mb-4">
          <Card size="small">
            <Statistic title="已通过" value={stats.approved} valueStyle={{ color: '#52c41a' }} />
          </Card>
          <Card size="small">
            <Statistic title="已拒绝" value={stats.rejected} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
          <Card size="small">
            <Statistic title="总计" value={stats.approved + stats.rejected} />
          </Card>
        </div>
      )}

      <Card className="page-card" style={{ padding: 0 }}>
        {/* 筛选栏 */}
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 mb-3 items-center flex-wrap">
            {mode === 'review' ? (
              // 审核模式：显示类型筛选 + 作者 + 关键词 + 日期
              <>
                <div className="flex items-center gap-2">
                  <Text type="secondary">内容类型:</Text>
                  <Radio.Group value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                    <Radio.Button value="all">全部</Radio.Button>
                    <Radio.Button value="image">图文</Radio.Button>
                    <Radio.Button value="video">视频</Radio.Button>
                  </Radio.Group>
                </div>
                <Input placeholder="搜索作者（昵称/ID）" value={authorSearch} onChange={e => setAuthorSearch(e.target.value)}
                  style={{ width: 200 }} prefix={<SearchOutlined />} allowClear />
                <Input placeholder="搜索关键词（标题/内容）" value={keywordSearch} onChange={e => setKeywordSearch(e.target.value)}
                  style={{ width: 240 }} prefix={<SearchOutlined />} allowClear />
                <DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始日期', '结束日期']} style={{ width: 280 }} />
                <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
                <Button type="primary" icon={<UploadOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={openUploadModal}>
                  批量上传
                </Button>
              </>
            ) : (
              // 列表模式：显示类型筛选 + 状态筛选 + 作者 + 关键词 + 日期
              <>
                <div className="flex items-center gap-2">
                  <Text type="secondary">内容类型:</Text>
                  <Radio.Group value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                    <Radio.Button value="all">全部</Radio.Button>
                    <Radio.Button value="image">图文</Radio.Button>
                    <Radio.Button value="video">视频</Radio.Button>
                  </Radio.Group>
                </div>
                <div className="flex items-center gap-2">
                  <Text type="secondary">审核状态:</Text>
                  <Radio.Group value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                    <Radio.Button value="all">全部</Radio.Button>
                    <Radio.Button value="approved">已通过</Radio.Button>
                    <Radio.Button value="rejected">已拒绝</Radio.Button>
                  </Radio.Group>
                </div>
                <Input placeholder="搜索作者（昵称/ID）" value={authorSearch} onChange={e => setAuthorSearch(e.target.value)}
                  style={{ width: 200 }} prefix={<SearchOutlined />} allowClear />
                <Input placeholder="搜索关键词（标题/内容）" value={keywordSearch} onChange={e => setKeywordSearch(e.target.value)}
                  style={{ width: 240 }} prefix={<SearchOutlined />} allowClear />
                <DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始日期', '结束日期']} style={{ width: 280 }} />
                <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
              </>
            )}
          </div>
        </div>

        <Table
          dataSource={filteredContents}
          columns={cols}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          size="middle"
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
            getCheckboxProps: (record: any) => ({
              disabled: record.status !== 'pending',
            }),
          }}
        />

        {/* 批量操作浮动栏 - 仅审核模式 */}
        {mode === 'review' && selectedRowKeys.length > 0 && (
          <div style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            background: '#fff', padding: '12px 24px', borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)', zIndex: 1000,
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <Text>已选 <Text strong style={{ color: PRIMARY }}>{selectedRowKeys.length}</Text> 项</Text>
            <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }} onClick={handleBatchApprove}>批量通过</Button>
            <Button danger onClick={handleBatchReject}>批量拒绝</Button>
            <Button onClick={() => setSelectedRowKeys([])}>取消选择</Button>
          </div>
        )}
      </Card>

      {/* 内容详情 Modal */}
      <Modal
        title="内容详情"
        open={detailModal}
        onCancel={() => setDetailModal(false)}
        width={720}
        footer={selectedContent?.status === 'pending' ? [
          <Button key="cancel" onClick={() => setDetailModal(false)}>关闭</Button>,
          <Button key="approve" type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}
            onClick={() => { handleApprove(selectedContent); setDetailModal(false); }}>通过</Button>,
          <Button key="reject" danger onClick={() => { setDetailModal(false); handleReject(selectedContent); }}>拒绝</Button>,
        ] : [
          <Button key="close" onClick={() => setDetailModal(false)}>关闭</Button>
        ]}
      >
        {selectedContent && (
          <div>
            <div className="mb-4">
              <Title level={5} className="mb-2">{selectedContent.title}</Title>
              <Space>
                <Tag color={selectedContent.type === 'image' ? 'blue' : 'green'}>
                  {selectedContent.type === 'image' ? '图文' : '视频'}
                </Tag>
                <Tag color={statusMap[selectedContent.status]?.color}>
                  {statusMap[selectedContent.status]?.label}
                </Tag>
              </Space>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <Avatar size={40} style={{ background: PRIMARY }}>{selectedContent.author[0]}</Avatar>
              <div>
                <div><Text strong>{selectedContent.author}</Text></div>
                <Text type="secondary" style={{ fontSize: 12 }}>{selectedContent.createTime}</Text>
              </div>
            </div>

            <div className="mb-4">
              {/* 内容缩略图/视频占位 */}
              {selectedContent.type === 'image' ? (
                <div className="rounded overflow-hidden mb-4" style={{ maxHeight: 200 }}>
                  <img src={selectedContent.thumbnail} alt="缩略图" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div className="rounded mb-4 flex items-center justify-center relative overflow-hidden" style={{ height: 200, background: '#000' }}>
                  <img src={selectedContent.thumbnail} alt="视频封面" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircleOutlined style={{ fontSize: 64, color: '#fff' }} />
                  </div>
                  {selectedContent.duration && (
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 px-2 py-1 rounded text-white text-sm">
                      {selectedContent.duration}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mb-4 p-4 bg-gray-50 rounded" style={{ minHeight: 80 }}>
              <Text>{selectedContent.content}</Text>
              {selectedContent.type === 'video' && selectedContent.duration && (
                <div className="mt-3">
                  <Tag icon={<PlayCircleOutlined />}>时长: {selectedContent.duration}</Tag>
                </div>
              )}
            </div>

            <div className="flex justify-between gap-2 mb-4">
              <Statistic title="点赞" value={selectedContent.likes} prefix={<LikeOutlined />} />
              <Statistic title="评论" value={selectedContent.comments} prefix={<CommentOutlined />} />
              <Statistic title="收藏" value={selectedContent.favorites} prefix={<StarOutlined />} />
              <Statistic title="分享" value={selectedContent.shares || 0} prefix={<ShareAltOutlined />} />
              <Statistic title="浏览" value={selectedContent.views} prefix={<EyeOutlined />} />
            </div>

            {/* 已有标签展示 */}
            {selectedContent.tags && selectedContent.tags.length > 0 && (
              <div className="mb-4">
                <Text type="secondary" style={{ fontSize: 12, marginBottom: 6, display: 'block' }}>内容标签：</Text>
                <div className="flex gap-2 flex-wrap">
                  {selectedContent.tags.map((tid: string) => {
                    const tag = TAGS.find(t => t.id === tid);
                    return tag ? <Tag key={tid} color={tag.color}>{tag.name}</Tag> : null;
                  })}
                </div>
              </div>
            )}

            {selectedContent.reviewedAt && (
              <div className="mt-4 p-3 bg-blue-50 rounded">
                <Text strong>审核信息</Text>
                <div className="mt-2">
                  <div><Text type="secondary">审核时间:</Text> {selectedContent.reviewedAt}</div>
                  <div><Text type="secondary">审核员:</Text> {selectedContent.reviewer}</div>
                  {selectedContent.rejectReason && (
                    <div className="mt-2">
                      <Text type="secondary">拒绝原因:</Text>
                      <div className="mt-1 p-2 bg-white rounded">
                        <Text>{selectedContent.rejectReason}</Text>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* 审核弹窗 - 通过时查看当前内容已有标签（不再打标） */}
      <Modal
        title={
          <Space>
            <span>审核通过</span>
            {taggingContent && !batchTagging && (taggingContent.tags?.length || 0) > 0 && (
              <Tag color="blue">共 {taggingContent.tags.length} 个标签</Tag>
            )}
            {batchTagging && (
              <Tag color="blue">共 {batchTaggingIds.length} 条</Tag>
            )}
          </Space>
        }
        open={taggingModal}
        onCancel={() => {
          setTaggingModal(false);
          setTaggingContent(null);
          setSelectedTagIds([]);
          setBatchTagging(false);
          setBatchTaggingIds([]);
        }}
        width={batchTagging ? 720 : 640}
        footer={[
          <Button key="cancel" onClick={() => {
            setTaggingModal(false);
            setTaggingContent(null);
            setSelectedTagIds([]);
            setBatchTagging(false);
            setBatchTaggingIds([]);
          }}>
            取消
          </Button>,
          <Button key="approve" type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}
            onClick={confirmTaggingApprove}>
            确认
          </Button>,
        ]}
      >
        {(taggingContent || batchTagging) && (
          <div>
            {/* 内容摘要 */}
            {batchTagging ? (
              <div className="mb-4 p-3 bg-gray-50 rounded">
                <div className="flex items-center gap-3 mb-2">
                  <Tag color="blue">批量通过</Tag>
                  <Text strong style={{ fontSize: 15 }}>共 {batchTaggingIds.length} 条作品</Text>
                </div>
                <Text type="secondary">通过后将保留各作品现有标签</Text>
                <div className="mt-2 flex gap-2 flex-wrap" style={{ maxHeight: 80, overflowY: 'auto' }}>
                  {CONTENTS.filter(c => batchTaggingIds.includes(c.id)).slice(0, 5).map(c => (
                    <Tag key={c.id} color={c.type === 'image' ? 'blue' : 'green'}>{c.title}</Tag>
                  ))}
                  {batchTaggingIds.length > 5 && <Tag>+{batchTaggingIds.length - 5}</Tag>}
                </div>
              </div>
            ) : (
              <div className="mb-4 p-3 bg-gray-50 rounded">
                <div className="flex items-center gap-3 mb-2">
                  <Tag color={taggingContent.type === 'image' ? 'blue' : 'green'}>
                    {taggingContent.type === 'image' ? '图文' : '视频'}
                  </Tag>
                  <Text strong style={{ fontSize: 15 }}>{taggingContent.title}</Text>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar size={28} style={{ background: PRIMARY }}>{taggingContent.author[0]}</Avatar>
                  <Text type="secondary">{taggingContent.author}</Text>
                  <Text type="secondary">·</Text>
                  <Text type="secondary">{taggingContent.createTime}</Text>
                </div>
              </div>
            )}

            {/* 标签展示区域 - 仅展示已有标签，不再允许打标 */}
            <div className="mb-2">
              <Text strong style={{ fontSize: 14 }}>
                <Tag color="orange" style={{ marginRight: 6 }}>查看</Tag>
                当前内容已有标签：
              </Text>
            </div>

            {/* 标签展示（按当前内容归属的分类合并，仅展示该内容已选中的标签） */}
            <div className="mb-3 p-3" style={{ border: '1px solid #f0f0f0', borderRadius: 8, maxHeight: 360, overflowY: 'auto' }}>
              {(() => {
                const existingIds: string[] = batchTagging
                  ? Array.from(new Set(
                      CONTENTS.filter(c => batchTaggingIds.includes(c.id))
                        .flatMap(c => c.tags || [])
                    ))
                  : (taggingContent?.tags || []);
                const existingSet = new Set(existingIds);
                if (existingIds.length === 0) {
                  return (
                    <div className="text-center py-6">
                      <Text type="secondary">该内容暂无标签</Text>
                    </div>
                  );
                }
                const cats = TAG_CATEGORIES
                  .filter(c => c.targetType === 'content')
                  .sort((a, b) => a.sort - b.sort);
                const lastCat = cats.slice(-1)[0];
                return cats.map(cat => {
                  const catTags = TAGS.filter(t => t.categoryId === cat.id && existingSet.has(t.id));
                  if (catTags.length === 0) return null;
                  return (
                    <div key={cat.id} style={{ marginBottom: cat === lastCat ? 0 : 16 }}>
                      <Text type="secondary" style={{ fontSize: 12, marginBottom: 8, display: 'block' }}>
                        {cat.name}
                      </Text>
                      <div className="flex gap-2 flex-wrap">
                        {catTags.map(tag => (
                          <Tag
                            key={tag.id}
                            color={tag.color}
                            style={{ padding: '2px 10px', fontSize: 13 }}
                          >
                            {tag.name}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>

            {batchTagging && (
              <div className="p-3 rounded" style={{ background: '#f6ffed', border: '1px solid #b7eb8f' }}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  批量通过后，每条作品的标签将保持原有标签不变。
                </Text>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* 作品标签弹窗 - 展示当前标签 + 补充标签 */}
      <Modal
        title={
          <Space>
            <span>作品标签</span>
            <Tag color="blue">共 {editTagIds.length} 个</Tag>
          </Space>
        }
        open={tagEditModal}
        onCancel={() => { setTagEditModal(false); setEditTagContent(null); setEditTagIds([]); setContentTagPickerCatId(''); }}
        width={680}
        footer={[
          <Button key="cancel" onClick={() => { setTagEditModal(false); setEditTagContent(null); setEditTagIds([]); setContentTagPickerCatId(''); }}>取消</Button>,
          <Button key="confirm" type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => {
              setTagEditModal(false);
              setEditTagContent(null);
              setEditTagIds([]);
              setContentTagPickerCatId('');
            }}>
            确认
          </Button>,
        ]}
      >
        {editTagContent && (
          <div>
            {/* 内容摘要 */}
            <div className="mb-4 p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-3 mb-2">
                <Tag color={editTagContent.type === 'image' ? 'blue' : 'green'}>
                  {editTagContent.type === 'image' ? '图文' : '视频'}
                </Tag>
                <Text strong style={{ fontSize: 15 }}>{editTagContent.title}</Text>
              </div>
              <div className="flex items-center gap-3">
                <Avatar size={28} style={{ background: PRIMARY }}>{editTagContent.author[0]}</Avatar>
                <Text type="secondary">{editTagContent.author}</Text>
                <Text type="secondary">·</Text>
                <Text type="secondary">{editTagContent.createTime}</Text>
              </div>
            </div>

            {/* 当前标签展示 - 只读 */}
            <div className="mb-2">
              <Text strong style={{ fontSize: 14 }}>
                <Tag color="orange" style={{ marginRight: 6 }}>当前</Tag>
                当前作品已有标签：
              </Text>
            </div>

            {/* 标签展示 */}
            <div className="mb-4 p-3" style={{ border: '1px solid #f0f0f0', borderRadius: 8, minHeight: 60 }}>
              {editTagIds.length === 0 ? (
                <div className="text-center py-2">
                  <Text type="secondary">暂无标签</Text>
                </div>
              ) : (
                (() => {
                  const cats = TAG_CATEGORIES
                    .filter(c => c.targetType === 'content')
                    .sort((a, b) => a.sort - b.sort);
                  const lastCat = cats.slice(-1)[0];
                  return cats.map(cat => {
                    const catTags = TAGS.filter(t => t.categoryId === cat.id && editTagIds.includes(t.id));
                    if (catTags.length === 0) return null;
                    return (
                      <div key={cat.id} style={{ marginBottom: cat === lastCat ? 0 : 12 }}>
                        <Text type="secondary" style={{ fontSize: 12, marginBottom: 6, display: 'block' }}>
                          {cat.name}
                        </Text>
                        <div className="flex gap-2 flex-wrap">
                          {catTags.map(tag => (
                            <Tag
                              key={tag.id}
                              color={tag.color}
                              style={{ padding: '2px 10px', fontSize: 13 }}
                            >
                              {tag.name}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    );
                  });
                })()
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* 拒绝原因 Modal */}
      <Modal
        title={batchReject ? `批量拒绝 ${selectedRowKeys.length} 条内容` : '拒绝内容'}
        open={rejectModal}
        onCancel={() => { setRejectModal(false); setRejectReason(''); setRejectType('custom'); }}
        onOk={confirmReject}
        okText="确认拒绝"
        okButtonProps={{ danger: true }}
      >
        <div className="mb-4">
          <Text strong>常用原因:</Text>
          <Radio.Group value={rejectType} onChange={e => {
            setRejectType(e.target.value);
            if (e.target.value !== 'custom') {
              const reasons: Record<string, string> = {
                violation: '内容违规：包含违反平台规范的内容',
                sensitive: '涉及敏感信息：包含敏感或不当信息',
                lowquality: '低质量内容：内容质量不符合平台标准',
                fake: '虚假信息：传播未经证实的虚假信息',
              };
              setRejectReason(reasons[e.target.value] || '');
            } else {
              setRejectReason('');
            }
          }} className="mt-2">
            <Radio value="violation">内容违规</Radio>
            <Radio value="sensitive">涉及敏感信息</Radio>
            <Radio value="lowquality">低质量内容</Radio>
            <Radio value="fake">虚假信息</Radio>
            <Radio value="custom">其他（自定义）</Radio>
          </Radio.Group>
        </div>
        <div>
          <Text strong>拒绝原因 <Text type="danger">*</Text></Text>
          <Text type="secondary" style={{ fontSize: 12 }}> （至少10个字）</Text>
          <Input.TextArea
            value={rejectReason}
            onChange={e => setRejectReason(e.target.value)}
            placeholder="请详细说明拒绝原因..."
            rows={4}
            className="mt-2"
            maxLength={200}
            showCount
          />
        </div>
      </Modal>

      {/* 帮用户批量上传作品 Modal */}
      <Modal
        title="帮用户批量上传作品"
        open={uploadModal}
        onCancel={closeUploadModal}
        width={800}
        footer={[
          <Button key="cancel" onClick={closeUploadModal}>取消</Button>,
          <Button key="ok" type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={submitUpload}>
            确认上传
          </Button>,
        ]}
      >
        {/* ① 选择用户 */}
        <div className="mb-4">
          <Text strong>选择用户 <Text type="danger">*</Text></Text>
          <Select
            className="mt-2"
            style={{ width: '100%' }}
            showSearch
            placeholder="搜索昵称 / 手机号"
            value={uploadUserId}
            optionFilterProp="label"
            onChange={(v: any) => setUploadUserId(v)}
            options={USERS.filter(u => !(u as any).isOfficial).map(u => ({ label: `${u.nickname}（${u.phone}）`, value: u.id }))}
          />
        </div>

        {/* ② 上传作品（标题、描述默认取文件名，可逐条修改） */}
        <div className="mb-2">
          <Text strong>上传作品 <Text type="danger">*</Text></Text>
          <Text type="secondary" style={{ fontSize: 12 }}>（可多选，支持图文 / 视频，标题与描述自动取文件名）</Text>
        </div>
        <Upload.Dragger
          multiple
          accept="image/*,video/*"
          showUploadList={false}
          fileList={uploadFileList}
          beforeUpload={() => false}
          onChange={handleUploadChange}
          style={{ padding: '4px 0', marginBottom: 12 }}
        >
          <p className="ant-upload-drag-icon" style={{ marginBottom: 4 }}><UploadOutlined style={{ color: PRIMARY }} /></p>
          <p className="ant-upload-text" style={{ fontSize: 13 }}>点击或拖拽文件到此处上传</p>
        </Upload.Dragger>

        {uploadFileList.length > 0 ? (
          <div style={{ maxHeight: 300, overflowY: 'auto' }}>
            {uploadFileList.map((f: any) => (
              <div key={f.uid} className="flex gap-3 items-start p-2 mb-2" style={{ border: '1px solid #f0f0f0', borderRadius: 8 }}>
                {f.thumb ? (
                  <img src={f.thumb} alt="" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                ) : (
                  <div style={{ width: 56, height: 56, borderRadius: 6, flexShrink: 0, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {f.mediaType === 'video' ? <PlayCircleOutlined style={{ color: '#52c41a' }} /> : <FileImageOutlined style={{ color: '#1890ff' }} />}
                  </div>
                )}
                <div className="flex-1" style={{ minWidth: 0 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Tag color={f.mediaType === 'video' ? 'green' : 'blue'} style={{ marginRight: 0 }}>
                      {f.mediaType === 'video' ? '视频' : '图文'}
                    </Tag>
                    <Text type="secondary" style={{ fontSize: 12, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</Text>
                    <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={() => removeUploadRow(f.uid)} />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Text type="secondary" style={{ fontSize: 12, width: 28, flexShrink: 0 }}>标题</Text>
                    <Input size="small" value={f.title} placeholder="作品标题（必填）"
                      onChange={e => updateUploadRow(f.uid, { title: e.target.value })} />
                  </div>
                  <div className="flex items-start gap-2">
                    <Text type="secondary" style={{ fontSize: 12, width: 28, flexShrink: 0, lineHeight: '24px' }}>描述</Text>
                    <Input.TextArea size="small" style={{ flex: 1 }} rows={1} value={f.content} placeholder="作品描述（必填）"
                      onChange={e => updateUploadRow(f.uid, { content: e.target.value })} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-3" style={{ color: '#bbb', fontSize: 12 }}>尚未上传作品</div>
        )}
      </Modal>
    </div>
  );
};

// ─── 圈子管理（卡片 + 详情 + 圈子活动合并）────────────────
const CirclePage: React.FC<{ setActivePage?: (page: string) => void; setSelectedUser?: (user: any) => void }> = ({ setActivePage, setSelectedUser }) => {
  const [detail, setDetail] = useState<any>(null); // null = 列表, object = 详情
  const [activityModal, setActivityModal] = useState(false);
  const [detailTab, setDetailTab] = useState('info');

  // 新建/编辑圈子
  const [circleModal, setCircleModal] = useState(false);
  const [editingCircle, setEditingCircle] = useState<any>(null);
  const [circleForm] = Form.useForm();

  // 新增管理员
  const [adminModal, setAdminModal] = useState(false);

  // 列表页筛选
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');

  // 活动管理相关
  const [activityForm] = Form.useForm();
  const [activityDetailModal, setActivityDetailModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [activityRejectModal, setActivityRejectModal] = useState(false);
  const [activityRejectReason, setActivityRejectReason] = useState('');

  // 活动筛选条件
  const [activityApprovalFilter, setActivityApprovalFilter] = useState('all');
  const [activityStatusFilter, setActivityStatusFilter] = useState('all');
  const [activityScopeFilter, setActivityScopeFilter] = useState('all');
  const [activityScopeDetailFilter, setActivityScopeDetailFilter] = useState<any>(null);
  const [activityCircleFilter, setActivityCircleFilter] = useState<number | null>(null);
  const [activityKeyword, setActivityKeyword] = useState('');
  const [activityTimeRange, setActivityTimeRange] = useState<any>(null);

  const categoryColor: Record<string, string> = {
    兴趣爱好: 'magenta', 健康养生: 'green', 文化艺术: 'blue', 运动健身: 'orange', 社区服务: 'cyan',
  };

  const activityApprovalStatusMap: Record<string, { color: string; label: string }> = {
    pending: { color: 'warning', label: '待审核' },
    approved: { color: 'success', label: '已通过' },
    rejected: { color: 'error', label: '已拒绝' },
  };

  const activityStatusMap: Record<string, { color: string; label: string }> = {
    upcoming: { color: 'processing', label: '即将开始' },
    ongoing: { color: 'cyan', label: '进行中' },
    ended: { color: 'default', label: '已结束' },
  };

  // 新建/编辑圈子处理
  const handleCircleSubmit = () => {
    circleForm.validateFields().then(values => {
      if (editingCircle) {
        message.success('圈子信息已更新');
      } else {
        message.success('圈子创建成功');
      }
      setCircleModal(false);
      setEditingCircle(null);
      circleForm.resetFields();
    });
  };

  const openCircleModal = (circle?: any) => {
    if (circle) {
      setEditingCircle(circle);
      circleForm.setFieldsValue(circle);
    } else {
      setEditingCircle(null);
      circleForm.resetFields();
    }
    setCircleModal(true);
  };

  // 新增管理员处理
  const handleAddAdmin = () => {
    message.success('管理员添加成功');
    setAdminModal(false);
  };

  // 筛选逻辑
  const filteredCircles = CIRCLES.filter(c => {
    if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (searchKeyword && !c.name.includes(searchKeyword) && !c.description.includes(searchKeyword)) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'latest') return new Date(b.createTime).getTime() - new Date(a.createTime).getTime();
    if (sortBy === 'members') return b.memberCount - a.memberCount;
    if (sortBy === 'posts') return b.postCount - a.postCount;
    if (sortBy === 'active') return b.activeToday - a.activeToday;
    return 0;
  });

  const circleActivities = detail
    ? CIRCLE_ACTIVITIES.filter(a => a.circleId === detail.id)
    : CIRCLE_ACTIVITIES;

  const activityCols = [
    { title: '活动名称', dataIndex: 'title', render: (text: string, row: any) => (
      <a style={{ color: PRIMARY }} onClick={() => {
        // 转换圈子活动数据为平台活动格式
        const platformActivity = {
          id: row.id,
          title: row.title,
          startTime: row.startTime,
          endTime: row.endTime,
          location: row.location,
          maxEnroll: row.maxEnroll,
          enrollCount: row.enrollCount,
          description: row.description,
          promotionalImages: row.promotionalImages,
          status: 'published',
          scopeType: 'org',
          scope: `圈子：${CIRCLES.find(c => c.id === row.circleId)?.name || ''}`,
          creator: row.creator,
          createTime: row.createTime,
        };
        (window as any).__selectedActivity = platformActivity;
        setActivePage?.('activity');
      }}>{text}</a>
    )},
    { title: '活动时间', render: (_: any, row: any) => (
      <div style={{ fontSize: 12 }}>
        <div>{row.startTime}</div>
        <div style={{ color: '#999' }}>至 {row.endTime}</div>
      </div>
    )},
    { title: '活动地点', dataIndex: 'location', ellipsis: true },
    { title: '参与范围', render: (_: any, row: any) => {
      const circle = CIRCLES.find(c => c.id === row.circleId);
      return <Tag color="purple">{circle?.name || '未知圈子'}</Tag>;
    }},
    { title: '报名情况', render: (_: any, row: any) => (
      <div style={{ width: 120 }}>
        <div style={{ fontSize: 12, marginBottom: 4 }}>{row.enrollCount} / {row.maxEnroll} 人</div>
        <Progress percent={Math.round((row.enrollCount / row.maxEnroll) * 100)} size="small" strokeColor={PRIMARY} />
      </div>
    )},
    { title: '状态', dataIndex: 'activityStatus', render: (v: string) =>
      <Tag color={activityStatusMap[v]?.color}>{activityStatusMap[v]?.label}</Tag> },
    { title: '操作', width: 120, render: (_: any, row: any) => (
      <Space size="small">
        <Button size="small" type="link" onClick={() => {
          // 转换圈子活动数据为平台活动格式
          const platformActivity = {
            id: row.id,
            title: row.title,
            startTime: row.startTime,
            endTime: row.endTime,
            location: row.location,
            maxEnroll: row.maxEnroll,
            enrollCount: row.enrollCount,
            description: row.description,
            promotionalImages: row.promotionalImages,
            status: 'published',
            scopeType: 'org',
            scope: `圈子：${CIRCLES.find(c => c.id === row.circleId)?.name || ''}`,
            creator: row.creator,
            createTime: row.createTime,
          };
          (window as any).__selectedActivity = platformActivity;
          setActivePage?.('activity');
        }}>详情</Button>
      </Space>
    )},
  ];

  // 成员管理列
  const memberCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户', render: (_: any, row: any) => (
      <Space>
        <Avatar size={32} style={{ background: PRIMARY }}>{row.userName[0]}</Avatar>
        <span
          style={{ color: PRIMARY, cursor: 'pointer' }}
          onClick={() => {
            if (setActivePage && setSelectedUser) {
              const user = USERS.find(u => u.id === row.userId);
              if (user) {
                setSelectedUser(user);
                setActivePage('user');
              }
            }
          }}
        >
          {row.userName}
        </span>
      </Space>
    )},
    { title: '角色', dataIndex: 'role', render: (v: string) =>
      <Tag color={v === 'admin' ? 'orange' : 'default'}>{v === 'admin' ? '管理员' : '普通成员'}</Tag> },
    { title: '加入时间', dataIndex: 'joinTime' },
    { title: '发帖数', dataIndex: 'postCount' },
    { title: '最后活跃', dataIndex: 'lastActive' },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={v === 'active' ? 'success' : 'default'}>{v === 'active' ? '活跃' : '沉默'}</Tag> },
    { title: '操作', render: (_: any, row: any) => (
      <Space>
        <Button size="small" onClick={() => {
          if (setActivePage && setSelectedUser) {
            const user = USERS.find(u => u.id === row.userId);
            if (user) {
              setSelectedUser(user);
              setActivePage('user');
            }
          }
        }}>查看详情</Button>
        {row.role === 'member' ? (
          <Popconfirm title="确认设为管理员？">
            <Button size="small" style={{ color: PRIMARY, borderColor: PRIMARY }}>设为管理员</Button>
          </Popconfirm>
        ) : (
          <Popconfirm title="确认移除管理员？">
            <Button size="small" danger>移除管理员</Button>
          </Popconfirm>
        )}
        <Popconfirm title="确认移出圈子？">
          <Button size="small" danger>移出圈子</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  // 帖子管理列
  const postCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '类型', dataIndex: 'type', width: 80, render: (v: string) =>
      v === 'image' ? <FileImageOutlined style={{ fontSize: 18, color: '#1677ff' }} /> : <VideoCameraOutlined style={{ fontSize: 18, color: '#722ed1' }} /> },
    { title: '标题', dataIndex: 'title', render: (text: string, row: any) => (
      <span style={{ color: row.isPinned ? PRIMARY : 'inherit', fontWeight: row.isPinned ? 600 : 400 }}>
        {row.isPinned && <Tag color="orange" style={{ marginRight: 4 }}>置顶</Tag>}
        {text}
      </span>
    )},
    { title: '作者', render: (_: any, row: any) => (
      <span
        style={{ color: PRIMARY, cursor: 'pointer' }}
        onClick={() => {
          if (setActivePage && setSelectedUser) {
            const user = USERS.find(u => u.id === row.authorId);
            if (user) {
              setSelectedUser(user);
              setActivePage('user');
            }
          }
        }}
      >
        {row.author}
      </span>
    )},
    { title: '发布时间', dataIndex: 'createTime' },
    { title: '互动数据', render: (_: any, row: any) => (
      <Space size={16}>
        <span><LikeOutlined style={{ color: '#999', marginRight: 4 }} />{row.likes}</span>
        <span><CommentOutlined style={{ color: '#999', marginRight: 4 }} />{row.comments}</span>
        <span><EyeOutlined style={{ color: '#999', marginRight: 4 }} />{row.views}</span>
      </Space>
    )},
    { title: '状态', dataIndex: 'status', render: (v: string) => {
      const map: Record<string, { color: string; label: string }> = {
        normal: { color: 'success', label: '正常' },
        pinned: { color: 'orange', label: '已置顶' },
        deleted: { color: 'error', label: '已删除' },
      };
      return <Tag color={map[v]?.color}>{map[v]?.label}</Tag>;
    }},
    { title: '操作', render: (_: any, row: any) => row.status !== 'deleted' ? (
      <Space>
        <Button size="small">查看详情</Button>
        {row.isPinned ? (
          <Popconfirm title="确认取消置顶？">
            <Button size="small">取消置顶</Button>
          </Popconfirm>
        ) : (
          <Popconfirm title="确认置顶该帖子？">
            <Button size="small" style={{ color: PRIMARY, borderColor: PRIMARY }}>置顶</Button>
          </Popconfirm>
        )}
        <Popconfirm title="确认删除该帖子？">
          <Button size="small" danger>删除</Button>
        </Popconfirm>
      </Space>
    ) : <Text type="secondary">已删除</Text> },
  ];

  // ── 圈子详情页（全页面展示）──
  if (detail) {
    const members = CIRCLE_MEMBERS.filter(m => m.circleId === detail.id);
    const posts = CIRCLE_POSTS.filter(p => p.circleId === detail.id);
    const activities = CIRCLE_ACTIVITIES.filter(a => a.circleId === detail.id);

    const stats = {
      totalMembers: members.length,
      newThisWeek: members.filter(m => {
        const joinDate = new Date(m.joinTime);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return joinDate >= weekAgo;
      }).length,
      activeMembers: members.filter(m => m.status === 'active').length,
      silentMembers: members.filter(m => m.status === 'silent').length,
      totalPosts: posts.length,
      todayPosts: posts.filter(p => p.createTime.startsWith('2026-04-06')).length,
      normalPosts: posts.filter(p => p.status === 'normal' || p.status === 'pinned').length,
      deletedPosts: posts.filter(p => p.status === 'deleted').length,
      totalActivities: activities.length,
      upcomingActivities: activities.filter(a => a.status === 'upcoming').length,
      endedActivities: activities.filter(a => a.status === 'ended').length,
    };

    return (
      <div>
        {/* 顶部导航 */}
        <div className="flex items-center gap-2 mb-4">
          <Button icon={<ArrowLeftOutlined />} onClick={() => setDetail(null)}>返回</Button>
          <Breadcrumb items={[
            { title: '圈子管理' },
            { title: detail.name },
          ]} />
        </div>

        {/* 圈子信息头部卡片 */}
        <Card className="page-card mb-4">
          <div className="flex gap-6">
            {/* 左侧封面 */}
            <div style={{ width: 180, height: 180, background: `${PRIMARY}15`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Avatar size={120} style={{ background: PRIMARY, fontSize: 48 }}>{detail.name[0]}</Avatar>
            </div>
            {/* 右侧信息 */}
            <div className="flex-1">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <Title level={3} style={{ margin: 0, marginBottom: 8 }}>{detail.name}</Title>
                  <Space size={8}>
                    <Tag color={categoryColor[detail.category] ?? 'default'}>{detail.category}</Tag>
                    <Tag color={detail.status === 'normal' ? 'success' : 'error'}>
                      {detail.status === 'normal' ? '正常' : '已禁用'}
                    </Tag>
                    <Tag color="blue">{detail.joinType === 'public' ? '公开' : detail.joinType === 'approval' ? '需审核' : '邀请制'}</Tag>
                  </Space>
                </div>
                <Space>
                  <Button icon={<EditOutlined />} onClick={() => openCircleModal(detail)}>编辑</Button>
                  <Popconfirm title={detail.status === 'disabled' ? '确认启用该圈子？' : '确认禁用该圈子？'} onConfirm={() => message.success(detail.status === 'disabled' ? '圈子已启用' : '圈子已禁用')}>
                    <Button danger={detail.status !== 'disabled'}>
                      {detail.status === 'disabled' ? '启用' : '禁用'}
                    </Button>
                  </Popconfirm>
                </Space>
              </div>
              <Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>{detail.description}</Text>
              <div style={{ color: '#999', fontSize: 13, marginBottom: 16 }}>
                创建时间：{detail.createTime} · 创建人：{detail.creator}
              </div>
              {/* KPI 数字 */}
              <Row gutter={24}>
                <Col span={4}>
                  <Statistic title="成员总数" value={detail.memberCount} valueStyle={{ color: PRIMARY, fontSize: 24 }} />
                </Col>
                <Col span={4}>
                  <Statistic title="帖子总数" value={detail.postCount} valueStyle={{ color: '#1677ff', fontSize: 24 }} />
                </Col>
                <Col span={4}>
                  <Statistic title="活动总数" value={detail.activityCount} valueStyle={{ color: '#722ed1', fontSize: 24 }} />
                </Col>
                <Col span={4}>
                  <Statistic title="今日活跃" value={detail.activeToday} valueStyle={{ color: '#52c41a', fontSize: 24 }} />
                </Col>
                <Col span={4}>
                  <Statistic title="本周新增" value={detail.newThisWeek} valueStyle={{ color: '#faad14', fontSize: 24 }} />
                </Col>
              </Row>
            </div>
          </div>
        </Card>

        {/* Tab 详情区 */}
        <Card className="page-card" style={{ padding: 0 }}>
          <Tabs activeKey={detailTab} onChange={setDetailTab} style={{ padding: '0 16px' }}
            items={[
              { key: 'info', label: '基本信息' },
              { key: 'members', label: `成员管理 (${members.length})` },
              { key: 'posts', label: `帖子管理 (${posts.length})` },
              { key: 'activities', label: `活动管理 (${activities.length})` },
              { key: 'stats', label: '数据统计' },
            ]}
          />
          <div style={{ padding: '0 16px 16px' }}>
            {/* 基本信息 Tab */}
            {detailTab === 'info' && (
              <div>
                <Title level={5} className="mb-3">圈子信息</Title>
                <div style={{ background: '#fafafa', padding: 16, borderRadius: 8, marginBottom: 24 }}>
                  <Row gutter={[16, 16]}>
                    <Col span={8}><Text type="secondary">圈子名称：</Text><Text strong>{detail.name}</Text></Col>
                    <Col span={8}><Text type="secondary">分类：</Text><Tag color={categoryColor[detail.category]}>{detail.category}</Tag></Col>
                    <Col span={8}><Text type="secondary">状态：</Text><Tag color={detail.status === 'normal' ? 'success' : 'error'}>{detail.status === 'normal' ? '正常' : '已禁用'}</Tag></Col>
                    <Col span={8}><Text type="secondary">创建时间：</Text><Text>{detail.createTime}</Text></Col>
                    <Col span={8}><Text type="secondary">创建人：</Text><Text>{detail.creator}</Text></Col>
                    <Col span={8}><Text type="secondary">加入方式：</Text><Tag color="blue">{detail.joinType === 'public' ? '公开' : detail.joinType === 'approval' ? '需审核' : '邀请制'}</Tag></Col>
                    <Col span={24}><Text type="secondary">简介：</Text><Text>{detail.description}</Text></Col>
                  </Row>
                </div>

                <div className="flex justify-between items-center mb-3">
                  <Title level={5} style={{ margin: 0 }}>管理员列表</Title>
                  <Button type="primary" size="small" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
                    onClick={() => setAdminModal(true)}>添加管理员</Button>
                </div>
                <Table
                  dataSource={members.filter(m => m.role === 'admin')}
                  columns={[
                    { title: '用户', render: (_: any, row: any) => (
                      <Space>
                        <Avatar size={32} style={{ background: PRIMARY }}>{row.userName[0]}</Avatar>
                        <span>{row.userName}</span>
                      </Space>
                    )},
                    { title: '加入时间', dataIndex: 'joinTime' },
                    { title: '发帖数', dataIndex: 'postCount' },
                    { title: '最后活跃', dataIndex: 'lastActive' },
                    { title: '操作', render: (_: any, row: any) => (
                      <Space>
                        <Button size="small" onClick={() => {
                          if (setActivePage && setSelectedUser) {
                            const user = USERS.find(u => u.id === row.userId);
                            if (user) {
                              setSelectedUser(user);
                              setActivePage('user');
                            }
                          }
                        }}>查看详情</Button>
                        <Popconfirm title="确认移除管理员？" onConfirm={() => message.success('已移除管理员')}>
                          <Button size="small" danger>移除管理员</Button>
                        </Popconfirm>
                      </Space>
                    )},
                  ]}
                  rowKey="id"
                  pagination={false}
                />
              </div>
            )}

            {/* 成员管理 Tab */}
            {detailTab === 'members' && (
              <div>
                {/* 统计摘要 */}
                <Row gutter={16} className="mb-4">
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="总成员数" value={stats.totalMembers} valueStyle={{ color: PRIMARY }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="本周新增" value={stats.newThisWeek} valueStyle={{ color: '#52c41a' }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="活跃成员" value={stats.activeMembers} valueStyle={{ color: '#1677ff' }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="沉默成员" value={stats.silentMembers} valueStyle={{ color: '#999' }} />
                    </Card>
                  </Col>
                </Row>
                <Table dataSource={members} columns={memberCols} rowKey="id" pagination={{ pageSize: 10 }} />
              </div>
            )}

            {/* 帖子管理 Tab */}
            {detailTab === 'posts' && (
              <div>
                {/* 统计摘要 */}
                <Row gutter={16} className="mb-4">
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="总帖子数" value={stats.totalPosts} valueStyle={{ color: PRIMARY }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="今日新增" value={stats.todayPosts} valueStyle={{ color: '#52c41a' }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="正常帖子" value={stats.normalPosts} valueStyle={{ color: '#1677ff' }} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="已删除" value={stats.deletedPosts} valueStyle={{ color: '#ff4d4f' }} />
                    </Card>
                  </Col>
                </Row>
                <Table dataSource={posts} columns={postCols} rowKey="id" pagination={{ pageSize: 10 }} />
              </div>
            )}

            {/* 活动管理 Tab */}
            {detailTab === 'activities' && (
              <div>
                {/* 筛选栏 */}
                <Card size="small" className="mb-4">
                  <Row gutter={[16, 16]}>
                    <Col span={5}>
                      <div>
                        <Text type="secondary" style={{ fontSize: 12 }}>活动状态</Text>
                        <Select
                          value={activityStatusFilter}
                          onChange={setActivityStatusFilter}
                          style={{ width: '100%', marginTop: 4 }}
                          options={[
                            { value: 'all', label: '全部状态' },
                            { value: 'draft', label: '草稿' },
                            { value: 'pending', label: '未开始' },
                            { value: 'ongoing', label: '进行中' },
                            { value: 'finished', label: '已结束' },
                            { value: 'offline', label: '已下架' },
                          ]}
                        />
                      </div>
                    </Col>
                    <Col span={5}>
                      <div>
                        <Text type="secondary" style={{ fontSize: 12 }}>参与范围</Text>
                        <Select
                          value={activityScopeFilter}
                          onChange={(val) => { setActivityScopeFilter(val); setActivityScopeDetailFilter(null); }}
                          style={{ width: '100%', marginTop: 4 }}
                          options={[
                            { value: 'all', label: '全部范围' },
                            { value: 'all', label: '全平台' },
                            { value: 'region', label: '按区域' },
                            { value: 'org', label: '按组织' },
                            { value: 'circle', label: '按圈子' },
                          ]}
                        />
                      </div>
                    </Col>
                    {activityScopeFilter === 'region' && (
                      <Col span={5}>
                        <div>
                          <Text type="secondary" style={{ fontSize: 12 }}>选择区域</Text>
                          <Cascader
                            value={activityScopeDetailFilter}
                            onChange={setActivityScopeDetailFilter}
                            style={{ width: '100%', marginTop: 4 }}
                            placeholder="选择区域"
                            options={[
                              { value: '500000', label: '重庆市', children: [
                                { value: '500103', label: '渝中区' },
                                { value: '500104', label: '大渡口区' },
                                { value: '500105', label: '江北区' },
                                { value: '500106', label: '沙坪坝区' },
                                { value: '500107', label: '九龙坡区' },
                                { value: '500108', label: '南岸区' },
                                { value: '500109', label: '北碚区' },
                                { value: '500110', label: '綦江区' },
                                { value: '500111', label: '大足区' },
                                { value: '500112', label: '渝北区' },
                                { value: '500113', label: '巴南区' },
                              ]}
                            ]}
                          />
                        </div>
                      </Col>
                    )}
                    {activityScopeFilter === 'org' && (
                      <Col span={5}>
                        <div>
                          <Text type="secondary" style={{ fontSize: 12 }}>选择组织</Text>
                          <Select
                            mode="multiple"
                            value={activityScopeDetailFilter}
                            onChange={setActivityScopeDetailFilter}
                            style={{ width: '100%', marginTop: 4 }}
                            placeholder="选择组织"
                            options={[
                              { value: 101, label: '渝中区老年大学' },
                              { value: 102, label: '南岸区夕阳红协会' },
                              { value: 103, label: '沙坪坝区老年协会' },
                              { value: 104, label: '江北区长者中心' },
                              { value: 105, label: '渝北区老年活动中心' },
                            ]}
                          />
                        </div>
                      </Col>
                    )}
                    {activityScopeFilter === 'circle' && (
                      <Col span={5}>
                        <div>
                          <Text type="secondary" style={{ fontSize: 12 }}>选择圈子</Text>
                          <Select
                            mode="multiple"
                            value={activityScopeDetailFilter}
                            onChange={setActivityScopeDetailFilter}
                            style={{ width: '100%', marginTop: 4 }}
                            placeholder="选择圈子"
                            options={CIRCLES.filter(c => c.status === 'normal').map(c => ({
                              value: c.id,
                              label: c.name,
                            }))}
                          />
                        </div>
                      </Col>
                    )}
                    <Col span={activityScopeFilter !== 'all' ? 4 : 8}>
                      <div>
                        <Text type="secondary" style={{ fontSize: 12 }}>活动时间</Text>
                        <DatePicker.RangePicker
                          value={activityTimeRange}
                          onChange={setActivityTimeRange}
                          style={{ width: '100%', marginTop: 4 }}
                          placeholder={['开始时间', '结束时间']}
                        />
                      </div>
                    </Col>
                    <Col span={activityScopeFilter !== 'all' ? 5 : 6}>
                      <div>
                        <Text type="secondary" style={{ fontSize: 12 }}>关键词搜索</Text>
                        <Input
                          value={activityKeyword}
                          onChange={e => setActivityKeyword(e.target.value)}
                          placeholder="搜索活动名称/地点"
                          style={{ marginTop: 4 }}
                          allowClear
                        />
                      </div>
                    </Col>
                    <Col span={activityScopeFilter !== 'all' ? 5 : 5}>
                      <div style={{ marginTop: 20 }}>
                        <Space>
                          <Button
                            onClick={() => {
                              setActivityStatusFilter('all');
                              setActivityScopeFilter('all');
                              setActivityScopeDetailFilter(null);
                              setActivityKeyword('');
                              setActivityTimeRange(null);
                            }}
                          >
                            重置
                          </Button>
                          <Text type="secondary">
                            共找到 {activities.filter(a => {
                              if (activityStatusFilter !== 'all' && a.activityStatus !== activityStatusFilter) return false;
                              if (activityScopeFilter !== 'all' && a.scopeType !== activityScopeFilter) return false;
                              if (activityScopeDetailFilter) {
                                if (activityScopeFilter === 'region' && a.scopeType === 'region') {
                                  const regionCode = activityScopeDetailFilter[activityScopeDetailFilter.length - 1];
                                  if (!a.scopeDetail || !a.scopeDetail.includes(regionCode)) return false;
                                }
                                if (activityScopeFilter === 'org' && a.scopeType === 'org') {
                                  if (!a.scopeDetail || !activityScopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
                                }
                                if (activityScopeFilter === 'circle' && a.scopeType === 'circle') {
                                  if (!a.scopeDetail || !activityScopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
                                }
                              }
                              if (activityKeyword && !a.title.includes(activityKeyword) && !a.location.includes(activityKeyword)) return false;
                              if (activityTimeRange && activityTimeRange[0] && activityTimeRange[1]) {
                                const startTime = new Date(a.startTime);
                                if (startTime < activityTimeRange[0] || startTime > activityTimeRange[1]) return false;
                              }
                              return true;
                            }).length} 条活动
                          </Text>
                        </Space>
                      </div>
                    </Col>
                  </Row>
                </Card>
                <Table dataSource={activities.filter(a => {
                  if (activityStatusFilter !== 'all' && a.activityStatus !== activityStatusFilter) return false;
                  if (activityScopeFilter !== 'all' && a.scopeType !== activityScopeFilter) return false;
                  if (activityScopeDetailFilter) {
                    if (activityScopeFilter === 'region' && a.scopeType === 'region') {
                      const regionCode = activityScopeDetailFilter[activityScopeDetailFilter.length - 1];
                      if (!a.scopeDetail || !a.scopeDetail.includes(regionCode)) return false;
                    }
                    if (activityScopeFilter === 'org' && a.scopeType === 'org') {
                      if (!a.scopeDetail || !activityScopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
                    }
                    if (activityScopeFilter === 'circle' && a.scopeType === 'circle') {
                      if (!a.scopeDetail || !activityScopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
                    }
                  }
                  if (activityKeyword && !a.title.includes(activityKeyword) && !a.location.includes(activityKeyword)) return false;
                  if (activityTimeRange && activityTimeRange[0] && activityTimeRange[1]) {
                    const startTime = new Date(a.startTime);
                    if (startTime < activityTimeRange[0] || startTime > activityTimeRange[1]) return false;
                  }
                  return true;
                })} columns={activityCols} rowKey="id" pagination={{ pageSize: 10 }} />
              </div>
            )}

            {/* 数据统计 Tab */}
            {detailTab === 'stats' && (
              <div>
                <Title level={5} className="mb-3">成员增长趋势</Title>
                <div style={{ height: 300, marginBottom: 32 }}>
                  <div ref={(node) => {
                    if (node && detail) {
                      const chart = echarts.init(node);
                      chart.setOption({
                        tooltip: { trigger: 'axis' },
                        xAxis: { type: 'category', data: ['第1周', '第2周', '第3周', '第4周'] },
                        yAxis: { type: 'value', name: '新增成员' },
                        series: [{
                          data: [12, 18, 23, 15],
                          type: 'line',
                          smooth: true,
                          itemStyle: { color: PRIMARY },
                          areaStyle: { color: `${PRIMARY}20` }
                        }]
                      });
                    }
                  }} style={{ width: '100%', height: '100%' }} />
                </div>

                <Title level={5} className="mb-3">帖子发布趋势</Title>
                <div style={{ height: 300, marginBottom: 32 }}>
                  <div ref={(node) => {
                    if (node && detail) {
                      const chart = echarts.init(node);
                      chart.setOption({
                        tooltip: { trigger: 'axis' },
                        xAxis: { type: 'category', data: ['第1周', '第2周', '第3周', '第4周'] },
                        yAxis: { type: 'value', name: '发布帖子' },
                        series: [{
                          data: [45, 67, 89, 78],
                          type: 'bar',
                          itemStyle: { color: '#1677ff' }
                        }]
                      });
                    }
                  }} style={{ width: '100%', height: '100%' }} />
                </div>

                <Title level={5} className="mb-3">活跃度趋势</Title>
                <div style={{ height: 300 }}>
                  <div ref={(node) => {
                    if (node && detail) {
                      const chart = echarts.init(node);
                      chart.setOption({
                        tooltip: { trigger: 'axis' },
                        legend: { data: ['日活跃', '周活跃'] },
                        xAxis: { type: 'category', data: ['第1周', '第2周', '第3周', '第4周'] },
                        yAxis: { type: 'value', name: '活跃人数' },
                        series: [
                          {
                            name: '日活跃',
                            data: [120, 145, 156, 142],
                            type: 'line',
                            smooth: true,
                            itemStyle: { color: '#52c41a' }
                          },
                          {
                            name: '周活跃',
                            data: [450, 520, 580, 540],
                            type: 'line',
                            smooth: true,
                            itemStyle: { color: '#faad14' }
                          }
                        ]
                      });
                    }
                  }} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 新建/编辑活动 Modal */}
        <Modal
          title={selectedActivity ? '编辑活动' : '新建圈子活动'}
          open={activityModal}
          onCancel={() => { setActivityModal(false); setSelectedActivity(null); activityForm.resetFields(); }}
          width={640}
          footer={
            <Space>
              <Button onClick={() => { setActivityModal(false); setSelectedActivity(null); activityForm.resetFields(); }}>取消</Button>
              <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => {
                activityForm.validateFields().then(() => {
                  message.success(selectedActivity ? '活动编辑成功' : '活动创建成功');
                  setActivityModal(false);
                  setSelectedActivity(null);
                  activityForm.resetFields();
                });
              }}>保存</Button>
            </Space>
          }
        >
          <Form layout="vertical" form={activityForm}>
            <Form.Item label="活动名称" name="title" rules={[{ required: true, message: '请输入活动名称' }]}>
              <Input placeholder="请输入活动名称" maxLength={50} />
            </Form.Item>

            <Form.Item label="所属圈子" name="circleId" rules={[{ required: true, message: '请选择圈子' }]}>
              <Select placeholder="请选择圈子" options={CIRCLES.map(c => ({ value: c.id, label: c.name }))} />
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label="开始时间" name="startTime" rules={[{ required: true, message: '请选择开始时间' }]}>
                  <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} placeholder="选择开始时间" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="结束时间" name="endTime" rules={[{ required: true, message: '请选择结束时间' }]}>
                  <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} placeholder="选择结束时间" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="活动地点" name="location" rules={[{ required: true, message: '请输入活动地点' }]}>
              <Input placeholder="请输入活动地点" />
            </Form.Item>

            <Form.Item label="最大报名人数" name="maxEnroll" rules={[{ required: true, message: '请输入人数上限' }]}>
              <InputNumber min={1} placeholder="请输入人数上限" style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item label="活动简介" name="description" rules={[{ required: true, message: '请输入活动简介' }]}>
              <Input.TextArea rows={4} placeholder="请输入活动简介" maxLength={500} showCount />
            </Form.Item>

            <Form.Item label="宣传图片" name="promotionalImages">
              <div>
                <Button icon={<UploadOutlined />}>上传图片</Button>
                <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
                  建议尺寸：750x400，支持 JPG、PNG 格式，最多上传 3 张
                </div>
              </div>
            </Form.Item>
            <Form.Item label="注意事项">
              <Form.List name="notices">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <Form.Item {...restField} name={[name]} style={{ marginBottom: 0, flex: 1 }}
                          rules={[{ required: true, message: '请输入注意事项' }]}>
                          <Input placeholder="请输入注意事项" maxLength={100} />
                        </Form.Item>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ fontSize: 18, color: '#FF4D4F', cursor: 'pointer', flexShrink: 0 }}
                        />
                      </div>
                    ))}
                    <Button type="dashed" onClick={() => add()} block icon={<PlusCircleOutlined />}>
                      添加注意事项
                    </Button>
                  </>
                )}
              </Form.List>
            </Form.Item>
          </Form>
        </Modal>

        {/* 新增管理员 Modal */}
        <Modal title="添加管理员" open={adminModal} onCancel={() => setAdminModal(false)} width={480}
          footer={<Space><Button onClick={() => setAdminModal(false)}>取消</Button>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={handleAddAdmin}>确认添加</Button></Space>}>
          <Form layout="vertical">
            <Form.Item label="选择成员" required>
              <Select
                placeholder="请选择要设为管理员的成员"
                showSearch
                filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                options={members.filter(m => m.role === 'member').map(m => ({ value: m.userId, label: m.userName }))}
              />
            </Form.Item>
            <Text type="secondary" style={{ fontSize: 13 }}>
              只能从当前圈子成员中选择，管理员将拥有圈子管理权限
            </Text>
          </Form>
        </Modal>

        {/* 活动详情 Modal */}
        <Modal
          title="活动详情"
          open={activityDetailModal}
          onCancel={() => { setActivityDetailModal(false); setSelectedActivity(null); }}
          width={800}
          footer={
            selectedActivity?.approvalStatus === 'pending' ? [
              <Button key="cancel" onClick={() => { setActivityDetailModal(false); setSelectedActivity(null); }}>关闭</Button>,
              <Popconfirm
                key="approve"
                title="确认通过该活动？"
                onConfirm={() => {
                  message.success('活动审核通过');
                  setActivityDetailModal(false);
                  setSelectedActivity(null);
                }}
                okText="通过"
                okButtonProps={{ style: { background: '#52c41a', borderColor: '#52c41a' } }}
              >
                <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}>通过</Button>
              </Popconfirm>,
              <Button
                key="reject"
                danger
                onClick={() => {
                  setActivityDetailModal(false);
                  setActivityRejectModal(true);
                }}
              >
                拒绝
              </Button>,
            ] : selectedActivity?.approvalStatus === 'approved' ? [
              <Button key="cancel" onClick={() => { setActivityDetailModal(false); setSelectedActivity(null); }}>关闭</Button>,
              <Button
                key="edit"
                type="primary"
                style={{ background: PRIMARY, borderColor: PRIMARY }}
                onClick={() => {
                  setActivityDetailModal(false);
                  setActivityModal(true);
                }}
              >
                编辑
              </Button>,
              <Popconfirm
                key="delete"
                title="确认删除该活动？"
                onConfirm={() => {
                  message.success('活动已删除');
                  setActivityDetailModal(false);
                  setSelectedActivity(null);
                }}
              >
                <Button danger>删除</Button>
              </Popconfirm>,
            ] : [
              <Button key="close" onClick={() => { setActivityDetailModal(false); setSelectedActivity(null); }}>关闭</Button>,
              <Popconfirm
                key="delete"
                title="确认删除该活动？"
                onConfirm={() => {
                  message.success('活动已删除');
                  setActivityDetailModal(false);
                  setSelectedActivity(null);
                }}
              >
                <Button danger>删除</Button>
              </Popconfirm>,
            ]
          }
        >
          {selectedActivity && (
            <div>
              {/* 顶部标题和状态 */}
              <div style={{ marginBottom: 24 }}>
                <Title level={4} style={{ marginBottom: 8 }}>{selectedActivity.title}</Title>
                <Space>
                  <Tag color={activityApprovalStatusMap[selectedActivity.approvalStatus]?.color}>
                    {activityApprovalStatusMap[selectedActivity.approvalStatus]?.label}
                  </Tag>
                  <Tag color={activityStatusMap[selectedActivity.activityStatus]?.color}>
                    {activityStatusMap[selectedActivity.activityStatus]?.label}
                  </Tag>
                </Space>
              </div>

              {/* 基本信息 */}
              <div style={{ marginBottom: 24 }}>
                <Title level={5} style={{ marginBottom: 12 }}>基本信息</Title>
                <Row gutter={[16, 12]}>
                  <Col span={12}>
                    <Text type="secondary">所属圈子：</Text>
                    <a style={{ color: PRIMARY }} onClick={() => {
                      const circle = CIRCLES.find(c => c.id === selectedActivity.circleId);
                      if (circle) {
                        setActivityDetailModal(false);
                        setDetail(circle);
                      }
                    }}>{selectedActivity.circleName}</a>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">活动地点：</Text>
                    <Text>{selectedActivity.location}</Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">开始时间：</Text>
                    <Text>{selectedActivity.startTime}</Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">结束时间：</Text>
                    <Text>{selectedActivity.endTime}</Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">创建人：</Text>
                    <Text>{selectedActivity.creator}</Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">创建时间：</Text>
                    <Text>{selectedActivity.createTime}</Text>
                  </Col>
                </Row>
              </div>

              {/* 报名情况 */}
              <div style={{ marginBottom: 24 }}>
                <Title level={5} style={{ marginBottom: 12 }}>报名情况</Title>
                <div style={{ marginBottom: 8 }}>
                  <Text>已报名 {selectedActivity.enrollCount} 人 / 上限 {selectedActivity.maxEnroll} 人</Text>
                </div>
                <Progress
                  percent={Math.round((selectedActivity.enrollCount / selectedActivity.maxEnroll) * 100)}
                  strokeColor={PRIMARY}
                />
              </div>

              {/* 活动简介 */}
              <div style={{ marginBottom: 24 }}>
                <Title level={5} style={{ marginBottom: 12 }}>活动简介</Title>
                <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 8 }}>
                  <Text>{selectedActivity.description}</Text>
                </div>
              </div>

              {/* 宣传图片 */}
              {selectedActivity.promotionalImages && selectedActivity.promotionalImages.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                  <Title level={5} style={{ marginBottom: 12 }}>宣传图片</Title>
                  <Space size={12}>
                    {selectedActivity.promotionalImages.map((img: string, idx: number) => (
                      <div key={idx} style={{ width: 120, height: 80, background: '#f0f0f0', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Text type="secondary">图片 {idx + 1}</Text>
                      </div>
                    ))}
                  </Space>
                </div>
              )}

              {/* 审核历史 */}
              {(selectedActivity.reviewedAt || selectedActivity.approvalStatus !== 'pending') && (
                <div>
                  <Title level={5} style={{ marginBottom: 12 }}>审核历史</Title>
                  <Timeline>
                    <Timeline.Item color="blue">
                      <Text type="secondary">{selectedActivity.createTime}</Text>
                      <div>活动创建，等待审核</div>
                    </Timeline.Item>
                    {selectedActivity.reviewedAt && (
                      <Timeline.Item color={selectedActivity.approvalStatus === 'approved' ? 'green' : 'red'}>
                        <Text type="secondary">{selectedActivity.reviewedAt}</Text>
                        <div>
                          {selectedActivity.reviewer} {selectedActivity.approvalStatus === 'approved' ? '审核通过' : '审核拒绝'}
                        </div>
                        {selectedActivity.rejectReason && (
                          <div style={{ marginTop: 4, color: '#ff4d4f' }}>
                            拒绝原因：{selectedActivity.rejectReason}
                          </div>
                        )}
                      </Timeline.Item>
                    )}
                  </Timeline>
                </div>
              )}
            </div>
          )}
        </Modal>

        {/* 活动拒绝原因 Modal */}
        <Modal
          title="拒绝活动"
          open={activityRejectModal}
          onCancel={() => { setActivityRejectModal(false); setActivityRejectReason(''); }}
          width={520}
          footer={
            <Space>
              <Button onClick={() => { setActivityRejectModal(false); setActivityRejectReason(''); }}>取消</Button>
              <Button
                danger
                onClick={() => {
                  if (!activityRejectReason || activityRejectReason.length < 10) {
                    message.error('请输入至少10个字的拒绝原因');
                    return;
                  }
                  message.success('活动已拒绝');
                  setActivityRejectModal(false);
                  setActivityRejectReason('');
                  setSelectedActivity(null);
                }}
              >
                确认拒绝
              </Button>
            </Space>
          }
        >
          <div style={{ marginBottom: 16 }}>
            <Text strong>常用原因</Text>
            <Radio.Group
              style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}
              onChange={(e) => {
                const presets: Record<string, string> = {
                  incomplete: '活动信息不完整，缺少必要的活动详情和注意事项',
                  conflict: '活动时间与其他活动或场地安排冲突，建议调整时间',
                  violation: '活动内容不符合平台规范，请修改后重新提交',
                  sensitive: '活动涉及敏感内容，不适合作为圈子活动',
                };
                if (e.target.value !== 'custom') {
                  setActivityRejectReason(presets[e.target.value] || '');
                } else {
                  setActivityRejectReason('');
                }
              }}
            >
              <Radio value="incomplete">活动信息不完整</Radio>
              <Radio value="conflict">活动时间冲突</Radio>
              <Radio value="violation">活动内容不符合规范</Radio>
              <Radio value="sensitive">涉及敏感内容</Radio>
              <Radio value="custom">其他（自定义）</Radio>
            </Radio.Group>
          </div>
          <div>
            <Text strong>拒绝原因 <Text type="danger">*</Text></Text>
            <Text type="secondary" style={{ fontSize: 12 }}> （至少10个字）</Text>
            <Input.TextArea
              value={activityRejectReason}
              onChange={e => setActivityRejectReason(e.target.value)}
              placeholder="请详细说明拒绝原因..."
              rows={4}
              className="mt-2"
              maxLength={200}
              showCount
            />
          </div>
        </Modal>
      </div>
    );
  }

  // ── 圈子列表（卡片视图，4列布局）──
  const totalCircles = CIRCLES.length;
  const normalCircles = CIRCLES.filter(c => c.status === 'normal').length;
  const disabledCircles = CIRCLES.filter(c => c.status === 'disabled').length;
  const totalMembers = CIRCLES.reduce((sum, c) => sum + c.memberCount, 0);
  const totalPosts = Object.values(CIRCLE_POSTS).flat().length;
  const totalActivities = CIRCLE_ACTIVITIES.length;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Title level={4} style={{ margin: 0 }}>圈子管理</Title>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic title="圈子总数" value={totalCircles} suffix="个" valueStyle={{ color: PRIMARY }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="正常圈子" value={normalCircles} suffix="个" valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="圈子成员" value={totalMembers} suffix="人" valueStyle={{ color: '#1677ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="圈子帖子" value={totalPosts} suffix="条" valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>

      {/* 筛选栏和卡片网格 */}
      <Card className="page-card" style={{ padding: 16 }}>
        {/* 筛选条件 */}
        <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Select
            placeholder="分类筛选"
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: '全部分类' },
              { value: '兴趣爱好', label: '兴趣爱好' },
              { value: '健康养生', label: '健康养生' },
              { value: '文化艺术', label: '文化艺术' },
              { value: '运动健身', label: '运动健身' },
              { value: '社区服务', label: '社区服务' },
            ]}
          />
          <Select
            placeholder="状态筛选"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 120 }}
            options={[
              { value: 'all', label: '全部状态' },
              { value: 'normal', label: '正常' },
              { value: 'disabled', label: '已禁用' },
            ]}
          />
          <Select
            placeholder="排序方式"
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 140 }}
            options={[
              { value: 'latest', label: '最新创建' },
              { value: 'members', label: '成员最多' },
              { value: 'posts', label: '帖子最多' },
              { value: 'active', label: '最活跃' },
            ]}
          />
          <Input.Search
            placeholder="搜索圈子名称/简介"
            value={searchKeyword}
            onChange={e => setSearchKeyword(e.target.value)}
            onSearch={setSearchKeyword}
            allowClear
            style={{ width: 240 }}
          />
          <Button icon={<ReloadOutlined />} onClick={() => {
            setCategoryFilter('all');
            setStatusFilter('all');
            setSortBy('latest');
            setSearchKeyword('');
          }}>重置</Button>
          <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => openCircleModal()}>新建圈子</Button>
          <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>
            共 {filteredCircles.length} 个圈子
          </span>
        </div>

        {/* 卡片网格（4列布局）*/}
        <Row gutter={[16, 16]}>
          {filteredCircles.map(circle => {
            const activities = CIRCLE_ACTIVITIES.filter(a => a.circleId === circle.id);
            return (
              <Col xs={24} sm={12} md={8} lg={6} key={circle.id}>
                <Card
                  className="kpi-card"
                  hoverable
                  style={{ cursor: 'pointer' }}
                  onClick={() => { setDetail(circle); setDetailTab('info'); }}
                  bodyStyle={{ padding: 12 }}
                  actions={[
                    <Popconfirm
                      key="toggle"
                      title={circle.status === 'disabled' ? '确认启用该圈子？' : '确认禁用该圈子？'}
                      okText="确认" cancelText="取消"
                      onPopupClick={e => e.stopPropagation()}
                      onConfirm={(e) => { e?.stopPropagation(); message.success(circle.status === 'disabled' ? '圈子已启用' : '圈子已禁用'); }}
                    >
                      <span onClick={e => e.stopPropagation()}
                        style={{ color: circle.status === 'disabled' ? '#52c41a' : '#ff4d4f', fontSize: 12 }}>
                        {circle.status === 'disabled' ? '启用' : '禁用'}
                      </span>
                    </Popconfirm>,
                    <span key="edit" onClick={e => { e.stopPropagation(); openCircleModal(circle); }}
                      style={{ color: PRIMARY, fontSize: 12 }}>
                      <EditOutlined /> 编辑
                    </span>,
                    <span key="detail" style={{ color: PRIMARY, fontSize: 12 }}>
                      详情 →
                    </span>,
                  ]}
                >
                  {/* 标题行：图标 + 名称 */}
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar size={36} style={{ background: PRIMARY, fontSize: 16, flexShrink: 0 }}>
                      {circle.name[0]}
                    </Avatar>
                    <div className="flex-1" style={{ minWidth: 0 }}>
                      <Text strong style={{ fontSize: 14, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {circle.name}
                      </Text>
                    </div>
                  </div>

                  {/* 标签行 */}
                  <div className="mb-2">
                    <Space size={4}>
                      <Tag color={categoryColor[circle.category] ?? 'default'} style={{ fontSize: 11, margin: 0 }}>
                        {circle.category}
                      </Tag>
                      <Tag color={circle.status === 'normal' ? 'success' : 'error'} style={{ fontSize: 11, margin: 0 }}>
                        {circle.status === 'normal' ? '正常' : '已禁用'}
                      </Tag>
                    </Space>
                  </div>

                  {/* 统计数据 */}
                  <Row gutter={8}>
                    <Col span={8} className="text-center">
                      <div style={{ color: PRIMARY, fontWeight: 600, fontSize: 16 }}>{circle.memberCount.toLocaleString()}</div>
                      <div style={{ color: '#999', fontSize: 11 }}>成员</div>
                    </Col>
                    <Col span={8} className="text-center">
                      <div style={{ color: '#1677ff', fontWeight: 600, fontSize: 16 }}>{circle.postCount.toLocaleString()}</div>
                      <div style={{ color: '#999', fontSize: 11 }}>帖子</div>
                    </Col>
                    <Col span={8} className="text-center">
                      <div style={{ color: '#722ed1', fontWeight: 600, fontSize: 16 }}>{activities.length}</div>
                      <div style={{ color: '#999', fontSize: 11 }}>活动</div>
                    </Col>
                  </Row>
                </Card>
              </Col>
            );
          })}
        </Row>

        {filteredCircles.length === 0 && (
          <div style={{ padding: 48, textAlign: 'center' }}>
            <Empty description="暂无符合条件的圈子" />
          </div>
        )}
      </Card>

      {/* 新建/编辑圈子 Modal */}
      <Modal
        title={editingCircle ? '编辑圈子' : '新建圈子'}
        open={circleModal}
        onCancel={() => { setCircleModal(false); setEditingCircle(null); circleForm.resetFields(); }}
        width={600}
        footer={<Space>
          <Button onClick={() => { setCircleModal(false); setEditingCircle(null); circleForm.resetFields(); }}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={handleCircleSubmit}>
            {editingCircle ? '保存' : '创建'}
          </Button>
        </Space>}>
        <Form form={circleForm} layout="vertical">
          <Form.Item label="圈子头像" name="avatar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Avatar size={64} style={{ background: PRIMARY, fontSize: 24 }}>
                {circleForm.getFieldValue('name')?.[0] || '圈'}
              </Avatar>
              <div>
                <Button size="small" icon={<UploadOutlined />}>上传头像</Button>
                <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
                  建议尺寸：200x200，支持 JPG、PNG 格式
                </div>
              </div>
            </div>
          </Form.Item>
          <Form.Item label="圈子名称" name="name" rules={[{ required: true, message: '请输入圈子名称' }]}>
            <Input placeholder="请输入圈子名称" maxLength={20} showCount />
          </Form.Item>
          <Form.Item label="分类" name="category" rules={[{ required: true, message: '请选择分类' }]}>
            <Select placeholder="请选择分类" options={[
              { value: '兴趣爱好', label: '兴趣爱好' },
              { value: '健康养生', label: '健康养生' },
              { value: '文化艺术', label: '文化艺术' },
              { value: '运动健身', label: '运动健身' },
              { value: '社区服务', label: '社区服务' },
            ]} />
          </Form.Item>
          <Form.Item label="加入方式" name="joinType" rules={[{ required: true, message: '请选择加入方式' }]}>
            <Radio.Group>
              <Radio value="public">公开（任何人可加入）</Radio>
              <Radio value="approval">需审核（需管理员审批）</Radio>
              <Radio value="invite">邀请制（仅限邀请）</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="圈子简介" name="description" rules={[{ required: true, message: '请输入圈子简介' }]}>
            <Input.TextArea rows={4} placeholder="请输入圈子简介" maxLength={200} showCount />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 活动管理 ────────────────────────────────────────────
const ActivityPage: React.FC<{ setActivePage?: (page: string) => void }> = ({ setActivePage }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [scopeType, setScopeType] = useState<'all'|'region'|'org'|'circle'>('all');
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [editingActivity, setEditingActivity] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [scopeDetailFilter, setScopeDetailFilter] = useState<any>(null);
  const [timeRange, setTimeRange] = useState<any>(null);
  const [activityNameKeyword, setActivityNameKeyword] = useState('');
  const [locationKeyword, setLocationKeyword] = useState('');
  const [activityTypeFilter, setActivityTypeFilter] = useState('all');
  const [activityType, setActivityType] = useState<'online' | 'offline'>('online');
  const [activityForm] = Form.useForm();

  // 检查是否从圈子活动跳转过来
  React.useEffect(() => {
    if ((window as any).__selectedActivity) {
      setSelectedActivity((window as any).__selectedActivity);
      delete (window as any).__selectedActivity;
    }
  }, []);

  const statusMap: Record<string, {color:string;label:string}> = {
    draft: { color: 'default', label: '草稿' },
    pending: { color: 'blue', label: '未开始' },
    ongoing: { color: 'success', label: '进行中' },
    finished: { color: 'default', label: '已结束' },
    offline: { color: 'warning', label: '已下架' },
  };

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '活动名称', dataIndex: 'title', render: (text: string, row: any) => (
      <a style={{ color: PRIMARY }} onClick={() => setSelectedActivity(row)}>{text}</a>
    )},
    { title: '活动类型', dataIndex: 'activityType', width: 90, render: (v: string) => {
      const type = v || 'offline';
      return <Tag color={type === 'online' ? 'blue' : 'orange'}>{type === 'online' ? '线上' : '线下'}</Tag>;
    } },
    { title: '活动时间', render: (_: any, row: any) => (
      <div style={{ fontSize: 12 }}>
        <div>{row.startTime}</div>
        <div style={{ color: '#999' }}>至 {row.endTime}</div>
      </div>
    )},
    { title: '活动地点', dataIndex: 'location', ellipsis: true, render: (v: string) => v || <Text type="secondary">-</Text> },
    { title: '参与范围', render: (_: any, row: any) => (
      <Tag color="blue">全平台</Tag>
    )},
    { title: '报名情况', render: (_: any, row: any) => (
      <div style={{ width: 120 }}>
        <div style={{ fontSize: 12, marginBottom: 4 }}>{row.enrollCount} / {row.maxEnroll} 人</div>
        <Progress percent={Math.round((row.enrollCount / row.maxEnroll) * 100)} size="small" strokeColor={PRIMARY} />
      </div>
    )},
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={statusMap[v]?.color}>{statusMap[v]?.label}</Tag> },
    { title: '操作', width: 160, render: (_: any, row: any) => (
      <Space size="small">
        <Button size="small" type="link" onClick={() => setSelectedActivity(row)}>详情</Button>
        <Dropdown menu={{ items: (() => {
          const items: any[] = [];
          const editItem = { key: 'edit', label: '编辑', onClick: () => {
            setEditingActivity(row);
            setScopeType(row.scopeType || 'all');
            activityForm.setFieldsValue({
              ...row,
              startTime: row.startTime ? dayjs(row.startTime, 'YYYY-MM-DD HH:mm') : null,
              endTime: row.endTime ? dayjs(row.endTime, 'YYYY-MM-DD HH:mm') : null,
            });
            setModalOpen(true);
          }};
          if (['draft', 'pending', 'ongoing'].includes(row.status)) items.push(editItem);
          if (row.status === 'draft') { items.push({ key: 'online', label: '上架', onClick: () => message.success('活动已上架') }); items.push({ key: 'delete', label: '删除', danger: true, onClick: () => message.success('活动已删除') }); }
          if (['pending', 'ongoing', 'finished'].includes(row.status)) items.push({ key: 'offline', label: '下架', onClick: () => message.success('活动已下架') });
          if (row.status === 'offline') { items.push({ key: 'republish', label: '重新发布', onClick: () => message.success('活动已重新发布') }); items.push({ key: 'delete', label: '删除', danger: true, onClick: () => message.success('活动已删除') }); }
          return items;
        })() }} trigger={['click']}>
          <Button size="small" type="link">更多<DownOutlined style={{ fontSize: 10 }} /></Button>
        </Dropdown>
      </Space>
    )},
  ];
  const filteredActivities = ACTIVITIES.filter(a => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    if (scopeFilter !== 'all' && a.scopeType !== scopeFilter) return false;

    // 参与范围详细筛选
    if (scopeDetailFilter) {
      if (scopeFilter === 'region' && a.scopeType === 'region') {
        const regionCode = scopeDetailFilter[scopeDetailFilter.length - 1];
        if (!a.scopeDetail || !a.scopeDetail.includes(regionCode)) return false;
      }
      if (scopeFilter === 'org' && a.scopeType === 'org') {
        if (!a.scopeDetail || !scopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
      }
      if (scopeFilter === 'circle' && a.scopeType === 'circle') {
        if (!a.scopeDetail || !scopeDetailFilter.some((id: number) => a.scopeDetail.includes(id))) return false;
      }
    }

    if (timeRange && timeRange[0] && timeRange[1]) {
      const startTime = new Date(a.startTime);
      if (startTime < timeRange[0] || startTime > timeRange[1]) return false;
    }
    if (activityNameKeyword && !a.title.includes(activityNameKeyword)) return false;
    if (locationKeyword && !a.location?.includes(locationKeyword)) return false;
    const aType = a.activityType || 'offline';
    if (activityTypeFilter === 'online' && aType !== 'online') return false;
    if (activityTypeFilter === 'offline' && aType !== 'offline') return false;
    return true;
  });

  if (selectedActivity) {
    return <ActivityDetailPage activity={selectedActivity} onBack={() => setSelectedActivity(null)} setActivePage={setActivePage} />;
  }

  const draftCount = ACTIVITIES.filter(a => a.status === 'draft').length;
  const pendingCount = ACTIVITIES.filter(a => a.status === 'pending').length;
  const ongoingCount = ACTIVITIES.filter(a => a.status === 'ongoing').length;
  const finishedCount = ACTIVITIES.filter(a => a.status === 'finished').length;
  const totalEnrollCount = ACTIVITIES.reduce((sum, a) => sum + a.enrollCount, 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Title level={4} style={{ margin: 0 }}>活动管理</Title>
      </div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic title="草稿活动" value={draftCount} suffix="个" valueStyle={{ color: '#999' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="未开始活动" value={pendingCount} suffix="个" valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="进行中活动" value={ongoingCount} suffix="个" valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="累计报名人数" value={totalEnrollCount} suffix="人" valueStyle={{ color: PRIMARY }} />
          </Card>
        </Col>
      </Row>
      <Card className="page-card" style={{ padding: 16 }}>
        <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="draft">草稿</Select.Option>
            <Select.Option value="pending">未开始</Select.Option>
            <Select.Option value="ongoing">进行中</Select.Option>
            <Select.Option value="finished">已结束</Select.Option>
            <Select.Option value="offline">已下架</Select.Option>
          </Select>
          <Select placeholder="参与范围" value={scopeFilter} onChange={(val) => { setScopeFilter(val); setScopeDetailFilter(null); }} style={{ width: 120 }}>
            <Select.Option value="all">全部范围</Select.Option>
            <Select.Option value="all">全平台</Select.Option>
            <Select.Option value="region">按区域</Select.Option>
            <Select.Option value="org">按组织</Select.Option>
            <Select.Option value="circle">按圈子</Select.Option>
          </Select>
          {scopeFilter === 'region' && (
            <Select mode="multiple" placeholder="选择区域" value={scopeDetailFilter} onChange={setScopeDetailFilter} style={{ width: 200 }} options={[
              { value: '500103', label: '渝中区' },
              { value: '500108', label: '南岸区' },
              { value: '500105', label: '江北区' },
              { value: '500106', label: '沙坪坝区' },
              { value: '500107', label: '九龙坡区' },
              { value: '500104', label: '大渡口区' },
              { value: '500109', label: '北碚区' },
              { value: '500112', label: '渝北区' },
              { value: '500113', label: '巴南区' },
            ]} />
          )}
          {scopeFilter === 'org' && (
            <Select mode="multiple" placeholder="选择组织" value={scopeDetailFilter} onChange={setScopeDetailFilter} style={{ width: 200 }} options={[
              { value: 101, label: '渝中区老年大学' },
              { value: 102, label: '南岸区夕阳红协会' },
              { value: 103, label: '沙坪坝区老年协会' },
              { value: 104, label: '江北区长者中心' },
              { value: 105, label: '渝北区老年活动中心' },
            ]} />
          )}
          {scopeFilter === 'circle' && (
            <Select mode="multiple" placeholder="选择圈子" value={scopeDetailFilter} onChange={setScopeDetailFilter} style={{ width: 200 }} options={CIRCLES.filter(c => c.status === 'normal').map(c => ({
              value: c.id,
              label: c.name,
            }))} />
          )}
          <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} value={timeRange} onChange={setTimeRange} style={{ width: 280 }} />
          <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>活动类型</Text>
            <Select value={activityTypeFilter} onChange={setActivityTypeFilter} style={{ width: 100 }}>
              <Select.Option value="all">全部</Select.Option>
              <Select.Option value="offline">线下活动</Select.Option>
              <Select.Option value="online">线上活动</Select.Option>
            </Select></span>
          <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>活动名称</Text><Input placeholder="搜索活动名称" value={activityNameKeyword} onChange={e => setActivityNameKeyword(e.target.value)} style={{ width: 160 }} allowClear /></span>
          <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>活动地点</Text><Input placeholder="搜索活动地点" value={locationKeyword} onChange={e => setLocationKeyword(e.target.value)} style={{ width: 160 }} allowClear /></span>
          <Button icon={<ReloadOutlined />} onClick={() => { setStatusFilter('all'); setScopeFilter('all'); setScopeDetailFilter(null); setTimeRange(null); setActivityNameKeyword(''); setLocationKeyword(''); setActivityTypeFilter('all'); }}>重置</Button>
          <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { setEditingActivity(null); activityForm.resetFields(); setModalOpen(true); }}>新建活动</Button>
          <span style={{ lineHeight: '32px', color: '#999', marginLeft: 'auto' }}>共 {filteredActivities.length} 条结果</span>
        </div>
        <Table dataSource={filteredActivities} columns={cols} rowKey="id"
          pagination={{ pageSize: 10 }} />
      </Card>
      <Modal title={editingActivity ? '编辑活动' : '新建活动'} open={modalOpen} onCancel={() => setModalOpen(false)} width={640}
        footer={<Space>
          <Button onClick={() => setModalOpen(false)}>取消</Button>
          <Button onClick={() => { message.success('活动已保存为草稿'); setModalOpen(false); }}>保存为草稿</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { message.success('活动已保存并发布'); setModalOpen(false); }}>保存并发布</Button>
        </Space>}>
        <Form layout="vertical" form={activityForm}>
          <Form.Item label="活动名称" name="title" rules={[{ required: true, message: '请输入活动名称' }]}>
            <Input placeholder="请输入活动名称" maxLength={50} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="开始时间" name="startTime" rules={[{ required: true, message: '请选择开始时间' }]}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="结束时间" name="endTime" rules={[{ required: true, message: '请选择结束时间' }]}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="活动类型" name="activityType" rules={[{ required: true }]}>
            <Radio.Group value="online" onChange={e => setActivityType(e.target.value)}>
              <Radio value="online">线上活动</Radio>
              <Radio value="offline">线下活动</Radio>
            </Radio.Group>
          </Form.Item>
          {activityType === 'offline' && (
            <Form.Item label="活动地点" name="location" rules={[{ required: true, message: '请输入活动地点' }]}>
              <Input placeholder="请输入活动地点" />
            </Form.Item>
          )}
          <Form.Item label="最大报名人数" name="maxEnroll" rules={[{ required: true, message: '请输入最大报名人数' }]}>
            <InputNumber min={1} placeholder="请输入人数上限" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="参与范围" name="scopeType" rules={[{ required: true, message: '请选择参与范围' }]}>
            <Radio.Group value="all" onChange={e => setScopeType(e.target.value)}>
              <Radio value="all">全平台</Radio>
              <Radio value="region" disabled>按区域</Radio>
              <Radio value="org" disabled>按组织</Radio>
              <Radio value="circle" disabled>按圈子</Radio>
            </Radio.Group>
            <div style={{ marginTop: 12 }}>
              {scopeType === 'region' && (
                <Cascader
                  options={[
                    { value: 'yuzhong', label: '渝中区', children: [
                      { value: 'jiefangbei', label: '解放碑街道' },
                      { value: 'chaotianmen', label: '朝天门街道' },
                    ]},
                    { value: 'nanan', label: '南岸区', children: [
                      { value: 'nanping', label: '南坪街道' },
                      { value: 'nanshan', label: '南山街道' },
                    ]},
                    { value: 'jiangbei', label: '江北区', children: [
                      { value: 'guanyinqiao', label: '观音桥街道' },
                      { value: 'jiangbeizui', label: '江北嘴街道' },
                    ]},
                  ]}
                  placeholder="请选择区域"
                  multiple
                  maxTagCount="responsive"
                  style={{ width: '100%' }}
                />
              )}
              {scopeType === 'org' && (
                <Transfer
                  dataSource={[
                    { key: 'org1', title: '渝中区老年大学' },
                    { key: 'org2', title: '南岸区夕阳红协会' },
                    { key: 'org3', title: '江北区文化中心' },
                    { key: 'org4', title: '九龙坡区社区服务中心' },
                  ]}
                  titles={['可选组织', '已选组织']}
                  targetKeys={[]}
                  render={item => item.title}
                  listStyle={{ width: 240, height: 300 }}
                  showSearch
                  filterOption={(inputValue, item) => item.title.indexOf(inputValue) !== -1}
                  locale={{ itemUnit: '项', itemsUnit: '项' }}
                />
              )}
              {scopeType === 'circle' && (
                <Select
                  mode="multiple"
                  placeholder="请选择圈子"
                  style={{ width: '100%' }}
                  maxTagCount="responsive"
                  options={[
                    { value: 'circle1', label: '广场舞爱好者圈' },
                    { value: 'circle2', label: '养生交流圈' },
                    { value: 'circle3', label: '书法艺术圈' },
                    { value: 'circle4', label: '摄影分享圈' },
                    { value: 'circle5', label: '健康生活圈' },
                  ]}
                />
              )}
            </div>
          </Form.Item>
          <Form.Item label="活动简介" name="description" rules={[{ required: true, message: '请输入活动简介' }]}>
            <Input.TextArea rows={4} placeholder="请输入活动简介" maxLength={500} showCount />
          </Form.Item>
          <Form.Item label="宣传图片" name="promotionalImages" rules={[{ required: true, message: '请上传宣传图片' }]} getValueFromEvent={(e: any) => e?.fileList}>
            <Upload listType="picture" maxCount={3} multiple beforeUpload={() => false}>
              <Button icon={<UploadOutlined />}>上传图片</Button>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
              建议尺寸：750x400，支持 JPG、PNG 格式，最多上传 3 张
            </div>
          </Form.Item>
          <Form.Item label="注意事项">
            <Form.List name="notices">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <Form.Item {...restField} name={[name]} style={{ marginBottom: 0, flex: 1 }}
                        rules={[{ required: true, message: '请输入注意事项' }]}>
                        <Input placeholder="请输入注意事项" maxLength={100} />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ fontSize: 18, color: '#FF4D4F', cursor: 'pointer', flexShrink: 0 }}
                      />
                    </div>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusCircleOutlined />}>
                    添加注意事项
                  </Button>
                </>
              )}
            </Form.List>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 活动详情页 ────────────────────────────────────────────
const ActivityDetailPage: React.FC<{ activity: any; onBack: () => void; setActivePage?: (page: string) => void }> = ({ activity, onBack, setActivePage }) => {
  const [activeTab, setActiveTab] = useState('info');
  const [editingActivity, setEditingActivity] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [scopeType, setScopeType] = useState<'all'|'region'|'org'|'circle'>('all');
  const [activityForm] = Form.useForm();
  const [worksModalOpen, setWorksModalOpen] = useState(false);
  const [worksModalUser, setWorksModalUser] = useState<any>(null);
  const [enrollNickname, setEnrollNickname] = useState('');
  const [enrollPhone, setEnrollPhone] = useState('');
  const [enrollRegion, setEnrollRegion] = useState('');
  const [enrollDateRange, setEnrollDateRange] = useState<any>(null);
  const [enrollStatus, setEnrollStatus] = useState('all');

  const statusMap: Record<string, {color:string;label:string}> = {
    draft: { color: 'default', label: '草稿' },
    pending: { color: 'blue', label: '未开始' },
    ongoing: { color: 'success', label: '进行中' },
    finished: { color: 'default', label: '已结束' },
    offline: { color: 'warning', label: '已下架' },
  };

  const enrollments = (ACTIVITY_ENROLLMENTS[activity.id] || []).filter((e: any) => {
    if (enrollNickname && !e.nickname.includes(enrollNickname)) return false;
    if (enrollPhone && !e.phone.includes(enrollPhone)) return false;
    if (enrollRegion && !e.region.includes(enrollRegion)) return false;
    if (enrollDateRange?.[0] && e.enrollTime < enrollDateRange[0].format('YYYY-MM-DD HH:mm')) return false;
    if (enrollDateRange?.[1] && e.enrollTime > enrollDateRange[1].format('YYYY-MM-DD HH:mm')) return false;
    if (enrollStatus === 'confirmed' && e.status !== 'confirmed') return false;
    if (enrollStatus === 'pending' && e.status !== 'pending') return false;
    return true;
  });
  const enrollStatusMap: Record<string, {color:string;label:string}> = {
    confirmed: { color: 'success', label: '已参与' },
    pending: { color: 'orange', label: '已报名' },
  };

  const enrollCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户昵称', dataIndex: 'nickname', render: (text: string, row: any) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar size={32} style={{ background: PRIMARY }}>{text[0]}</Avatar>
        <span>{text}</span>
      </div>
    )},
    { title: '姓名', dataIndex: 'realName', width: 100, render: (v: string) => v || row.nickname },
    { title: '年龄', dataIndex: 'userId', width: 60, render: (v: number) => 60 + (v % 30) },
    { title: '手机号', dataIndex: 'phone' },
    { title: '自拍照', dataIndex: 'selfie', width: 80, render: (v: string) => v ? (
      <img
        src={v}
        alt="自拍照"
        style={{ width: 48, height: 48, borderRadius: 6, objectFit: 'cover', cursor: 'pointer' }}
        onClick={() => {
          Modal.info({
            title: '自拍照',
            width: 420,
            icon: null,
            content: <img src={v} alt="自拍照" style={{ width: '100%', borderRadius: 8 }} />,
            okText: '关闭',
          });
        }}
      />
    ) : <Text type="secondary">暂无</Text> },
    { title: '所在地区', dataIndex: 'region', render: (v: string) => v || '重庆市渝中区' },
    { title: '报名时间', dataIndex: 'enrollTime' },
    { title: '参与作品', width: 140, render: (_: any, row: any) => {
      const works = (ACTIVITY_WORKS[activity.id] || []).filter(w => w.userId === row.userId);
      const count = works.length;
      if (count === 0) return <span>0 <Button size="small" type="link" disabled>查看</Button></span>;
      const allWorks = (ACTIVITY_WORKS[activity.id] || []).slice().sort((a, b) => b.likes - a.likes);
      const ranks = works.map(w => allWorks.findIndex(x => x.id === w.id) + 1).filter(r => r <= 4).sort((a, b) => a - b);
      const rankColors = ['linear-gradient(135deg, #ff4d4f, #ff7a45)', 'linear-gradient(135deg, #fa8c16, #ffa940)', 'linear-gradient(135deg, #fadb14, #ffc53d)', 'linear-gradient(135deg, #52c41a, #73d13d)'];
      return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>{count}个 <Button size="small" type="link" onClick={() => { setWorksModalUser(row); setWorksModalOpen(true); }}>查看</Button>{ranks.map(r => <span key={r} style={{ background: rankColors[r-1], color: '#fff', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10, lineHeight: '16px', whiteSpace: 'nowrap' }}>TOP{r}</span>)}</span>;
    } },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={enrollStatusMap[v]?.color}>{enrollStatusMap[v]?.label}</Tag> },
    { title: '操作', render: (_: any, row: any) => (
      <Space size="small">
        <Button size="small" type="link" onClick={() => {
          const user = USERS.find(u => u.id === row.userId);
          if (user) {
            (window as any).__selectedUser = user;
            setActivePage?.('user');
          } else {
            message.error('用户不存在');
          }
        }}>查看用户</Button>
      </Space>
    )},
  ];

  return (
    <div>
      <div className="flex items-center mb-4">
        <Button icon={<ArrowLeftOutlined />} onClick={onBack} style={{ marginRight: 16 }}>返回</Button>
        <Title level={4} style={{ margin: 0, marginRight: 12 }}>{activity.title}</Title>
        <Tag color={(activity.activityType || 'offline') === 'online' ? 'blue' : 'orange'}>{(activity.activityType || 'offline') === 'online' ? '线上活动' : '线下活动'}</Tag>
        <Tag color={statusMap[activity.status]?.color}>{statusMap[activity.status]?.label}</Tag>
      </div>
      <Card className="page-card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <Row gutter={[24, 16]}>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>活动时间</div>
                <div>{activity.startTime} ~ {activity.endTime}</div>
              </Col>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>活动地点</div>
                <div>{activity.location || '-'}</div>
              </Col>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>参与范围</div>
                <div><Tag color="blue">全平台</Tag></div>
              </Col>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>报名情况</div>
                <div style={{ marginBottom: 4 }}>{activity.enrollCount} / {activity.maxEnroll} 人</div>
                <Progress percent={Math.round((activity.enrollCount / activity.maxEnroll) * 100)} strokeColor={PRIMARY} />
              </Col>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>创建人</div>
                <div>{activity.creator || '-'}</div>
              </Col>
              <Col span={12}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>创建时间</div>
                <div>{activity.createTime || '-'}</div>
              </Col>
              {activity.publishTime && (
                <Col span={12}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>发布时间</div>
                  <div>{activity.publishTime || '-'}</div>
                </Col>
              )}
            </Row>
            <Row gutter={24} style={{ marginTop: 16 }}>
              <Col span={activity.notes ? 12 : 24}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>活动简介</div>
                <div style={{ background: '#fafafa', padding: 12, borderRadius: 4, lineHeight: 1.8, fontSize: 13 }}>{activity.description}</div>
              </Col>
              {activity.notes && (
                <Col span={12}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>注意事项</div>
                  <div style={{ background: '#fafafa', padding: 12, borderRadius: 4, lineHeight: 1.8, fontSize: 13 }}>
                    {activity.notes.split('\n').map((note: string, i: number) => (
                      <div key={i}>{i + 1}、{note}</div>
                    ))}
                  </div>
                </Col>
              )}
            </Row>
            {activity.promotionalImages && activity.promotionalImages.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>宣传图片</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {activity.promotionalImages.map((img: string, idx: number) => (
                    <img key={idx} src={img} alt={`宣传图${idx+1}`} style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 4 }} />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div>
            <Space>
              {activity.status === 'draft' && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => {
                    setEditingActivity(activity);
                    setScopeType(activity.scopeType || 'all');
                    activityForm.setFieldsValue({
                      ...activity,
                      startTime: activity.startTime ? dayjs(activity.startTime, 'YYYY-MM-DD HH:mm') : null,
                      endTime: activity.endTime ? dayjs(activity.endTime, 'YYYY-MM-DD HH:mm') : null,
                    });
                    setModalOpen(true);
                  }}>编辑</Button>
                  <Popconfirm title="确认开始该活动？" onConfirm={() => message.success('活动已开始')}>
                    <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}>开始活动</Button>
                  </Popconfirm>
                  <Popconfirm title="确认删除该活动？" onConfirm={() => { message.success('活动已删除'); onBack(); }}>
                    <Button danger>删除</Button>
                  </Popconfirm>
                </>
              )}
              {activity.status === 'pending' && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => {
                    setEditingActivity(activity);
                    setScopeType(activity.scopeType || 'all');
                    activityForm.setFieldsValue({
                      ...activity,
                      startTime: activity.startTime ? dayjs(activity.startTime, 'YYYY-MM-DD HH:mm') : null,
                      endTime: activity.endTime ? dayjs(activity.endTime, 'YYYY-MM-DD HH:mm') : null,
                    });
                    setModalOpen(true);
                  }}>编辑</Button>
                  <Popconfirm title="确认开始该活动？" onConfirm={() => message.success('活动已开始')}>
                    <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}>开始活动</Button>
                  </Popconfirm>
                  <Popconfirm title="确认下架该活动？" onConfirm={() => message.success('活动已下架')}>
                    <Button style={{ color: '#faad14', borderColor: '#faad14' }}>下架活动</Button>
                  </Popconfirm>
                </>
              )}
              {activity.status === 'ongoing' && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => {
                    setEditingActivity(activity);
                    setScopeType(activity.scopeType || 'all');
                    activityForm.setFieldsValue({
                      ...activity,
                      startTime: activity.startTime ? dayjs(activity.startTime, 'YYYY-MM-DD HH:mm') : null,
                      endTime: activity.endTime ? dayjs(activity.endTime, 'YYYY-MM-DD HH:mm') : null,
                    });
                    setModalOpen(true);
                  }}>编辑</Button>
                  <Popconfirm title="确认结束该活动？" onConfirm={() => message.success('活动已结束')}>
                    <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}>结束活动</Button>
                  </Popconfirm>
                  <Popconfirm title="确认下架该活动？" onConfirm={() => message.success('活动已下架')}>
                    <Button style={{ color: '#faad14', borderColor: '#faad14' }}>下架活动</Button>
                  </Popconfirm>
                </>
              )}
              {activity.status === 'finished' && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => {
                    setEditingActivity(activity);
                    setScopeType(activity.scopeType || 'all');
                    activityForm.setFieldsValue({
                      ...activity,
                      startTime: activity.startTime ? dayjs(activity.startTime, 'YYYY-MM-DD HH:mm') : null,
                      endTime: activity.endTime ? dayjs(activity.endTime, 'YYYY-MM-DD HH:mm') : null,
                    });
                    setModalOpen(true);
                  }}>编辑</Button>
                  <Popconfirm title="确认删除该活动？" onConfirm={() => { message.success('活动已删除'); onBack(); }}>
                    <Button danger>删除活动</Button>
                  </Popconfirm>
                  <Popconfirm title="确认下架该活动？" onConfirm={() => message.success('活动已下架')}>
                    <Button style={{ color: '#faad14', borderColor: '#faad14' }}>下架活动</Button>
                  </Popconfirm>
                </>
              )}
              {activity.status === 'offline' && (
                <>
                  <Button icon={<EditOutlined />} onClick={() => {
                    setEditingActivity(activity);
                    setScopeType(activity.scopeType || 'all');
                    activityForm.setFieldsValue({
                      ...activity,
                      startTime: activity.startTime ? dayjs(activity.startTime, 'YYYY-MM-DD HH:mm') : null,
                      endTime: activity.endTime ? dayjs(activity.endTime, 'YYYY-MM-DD HH:mm') : null,
                    });
                    setModalOpen(true);
                  }}>编辑</Button>
                  <Popconfirm title="确认删除该活动？" onConfirm={() => { message.success('活动已删除'); onBack(); }}>
                    <Button danger>删除活动</Button>
                  </Popconfirm>
                  <Popconfirm title="确认重新发布该活动？" onConfirm={() => message.success('活动已重新发布')}>
                    <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}>重新发布</Button>
                  </Popconfirm>
                </>
              )}
            </Space>
          </div>
        </div>
      </Card>
      <Card className="page-card">
        <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>报名成员 ({enrollments.length})</div>
        <div className="flex gap-2 flex-wrap mb-3">
          <Input placeholder="昵称" value={enrollNickname} onChange={e => setEnrollNickname(e.target.value)} style={{ width: 120 }} allowClear />
          <Input placeholder="手机号" value={enrollPhone} onChange={e => setEnrollPhone(e.target.value)} style={{ width: 140 }} allowClear />
          <Input placeholder="所在地区" value={enrollRegion} onChange={e => setEnrollRegion(e.target.value)} style={{ width: 140 }} allowClear />
          <DatePicker.RangePicker value={enrollDateRange} onChange={setEnrollDateRange} placeholder={['报名开始', '报名结束']} style={{ width: 240 }} />
          <Select value={enrollStatus} onChange={setEnrollStatus} style={{ width: 100 }}>
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="confirmed">已参与</Select.Option>
            <Select.Option value="pending">已报名</Select.Option>
          </Select>
          <Button icon={<ReloadOutlined />} onClick={() => { setEnrollNickname(''); setEnrollPhone(''); setEnrollRegion(''); setEnrollDateRange(null); setEnrollStatus('all'); }}>重置</Button>
        </div>
        <Table dataSource={enrollments} columns={enrollCols} rowKey="id" pagination={{ pageSize: 20 }} />
      </Card>
      <Modal title={editingActivity ? '编辑活动' : '新建活动'} open={modalOpen} onCancel={() => setModalOpen(false)} width={640}
        footer={<Space>
          <Button onClick={() => setModalOpen(false)}>取消</Button>
          <Button onClick={() => { message.success('活动已保存为草稿'); setModalOpen(false); }}>保存为草稿</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { message.success('活动已保存并发布'); setModalOpen(false); }}>保存并发布</Button>
        </Space>}>
        <Form layout="vertical" form={activityForm}>
          <Form.Item label="活动名称" name="title" rules={[{ required: true, message: '请输入活动名称' }]}>
            <Input placeholder="请输入活动名称" maxLength={50} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="开始时间" name="startTime" rules={[{ required: true, message: '请选择开始时间' }]}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="结束时间" name="endTime" rules={[{ required: true, message: '请选择结束时间' }]}>
                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="活动地点" name="location" rules={[{ required: true, message: '请输入活动地点' }]}>
            <Input placeholder="请输入活动地点" />
          </Form.Item>
          <Form.Item label="最大报名人数" name="maxEnroll" rules={[{ required: true, message: '请输入最大报名人数' }]}>
            <InputNumber min={1} placeholder="请输入人数上限" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="参与范围" name="scopeType" rules={[{ required: true, message: '请选择参与范围' }]}>
            <Radio.Group onChange={e => setScopeType(e.target.value)}>
              <Radio value="all">全平台</Radio>
              <Radio value="region">按区域</Radio>
              <Radio value="org">按组织</Radio>
              <Radio value="circle">按圈子</Radio>
            </Radio.Group>
            <div style={{ marginTop: 12 }}>
              {scopeType === 'region' && (
                <Cascader
                  options={[
                    { value: 'yuzhong', label: '渝中区', children: [
                      { value: 'jiefangbei', label: '解放碑街道' },
                      { value: 'chaotianmen', label: '朝天门街道' },
                    ]},
                    { value: 'nanan', label: '南岸区', children: [
                      { value: 'nanping', label: '南坪街道' },
                      { value: 'nanshan', label: '南山街道' },
                    ]},
                    { value: 'jiangbei', label: '江北区', children: [
                      { value: 'guanyinqiao', label: '观音桥街道' },
                      { value: 'jiangbeizui', label: '江北嘴街道' },
                    ]},
                  ]}
                  placeholder="请选择区域"
                  multiple
                  maxTagCount="responsive"
                  style={{ width: '100%' }}
                />
              )}
              {scopeType === 'org' && (
                <Transfer
                  dataSource={[
                    { key: 'org1', title: '渝中区老年大学' },
                    { key: 'org2', title: '南岸区夕阳红协会' },
                    { key: 'org3', title: '江北区文化中心' },
                    { key: 'org4', title: '九龙坡区社区服务中心' },
                  ]}
                  titles={['可选组织', '已选组织']}
                  targetKeys={[]}
                  render={item => item.title}
                  listStyle={{ width: 240, height: 300 }}
                  showSearch
                  filterOption={(inputValue, item) => item.title.indexOf(inputValue) !== -1}
                  locale={{ itemUnit: '项', itemsUnit: '项' }}
                />
              )}
              {scopeType === 'circle' && (
                <Select
                  mode="multiple"
                  placeholder="请选择圈子"
                  style={{ width: '100%' }}
                  maxTagCount="responsive"
                  options={[
                    { value: 'circle1', label: '广场舞爱好者圈' },
                    { value: 'circle2', label: '养生交流圈' },
                    { value: 'circle3', label: '书法艺术圈' },
                    { value: 'circle4', label: '摄影分享圈' },
                    { value: 'circle5', label: '健康生活圈' },
                  ]}
                />
              )}
            </div>
          </Form.Item>
          <Form.Item label="活动简介" name="description" rules={[{ required: true, message: '请输入活动简介' }]}>
            <Input.TextArea rows={4} placeholder="请输入活动简介" maxLength={500} showCount />
          </Form.Item>
          <Form.Item label="宣传图片" name="promotionalImages">
            <div>
              <Button icon={<UploadOutlined />}>上传图片</Button>
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
                建议尺寸：750x400，支持 JPG、PNG 格式，最多上传 3 张
              </div>
            </div>
          </Form.Item>
          <Form.Item label="注意事项">
            <Form.List name="notices">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <Form.Item {...restField} name={[name]} style={{ marginBottom: 0, flex: 1 }}
                        rules={[{ required: true, message: '请输入注意事项' }]}>
                        <Input placeholder="请输入注意事项" maxLength={100} />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ fontSize: 18, color: '#FF4D4F', cursor: 'pointer', flexShrink: 0 }}
                      />
                    </div>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusCircleOutlined />}>
                    添加注意事项
                  </Button>
                </>
              )}
            </Form.List>
          </Form.Item>
        </Form>
      </Modal>

      {/* 查看所有作品 Modal */}
      <Modal title={`${worksModalUser?.nickname || ''} - 参与作品`} open={worksModalOpen} onCancel={() => { setWorksModalOpen(false); setWorksModalUser(null); }} width={640} footer={null}>
        {(() => {
          const works = (ACTIVITY_WORKS[activity.id] || []).filter(w => w.userId === worksModalUser?.userId);
          if (works.length === 0) return <div style={{ textAlign: 'center', color: '#999', padding: 40 }}>暂无作品</div>;
          const allWorks = (ACTIVITY_WORKS[activity.id] || []).slice().sort((a, b) => b.likes - a.likes);
          const rankColors = ['linear-gradient(135deg, #ff4d4f, #ff7a45)', 'linear-gradient(135deg, #fa8c16, #ffa940)', 'linear-gradient(135deg, #fadb14, #ffc53d)', 'linear-gradient(135deg, #52c41a, #73d13d)'];
          return works.map(w => {
            const rank = allWorks.findIndex(x => x.id === w.id) + 1;
            return (
              <div key={w.id} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ width: 80, height: 80, background: '#e8e8e8', borderRadius: 6, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileImageOutlined style={{ fontSize: 28, color: '#bbb' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>
                    {w.title}
                    {rank <= 4 && <span style={{ background: rankColors[rank-1], color: '#fff', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10, marginLeft: 8 }}>TOP{rank}</span>}
                    {rank === 1 && <span style={{ marginLeft: 6, fontSize: 11, color: '#ff4d4f', fontWeight: 600 }}>点赞数最多</span>}
                  </div>
                  <Space size={20}>
                    <span><HeartOutlined style={{ marginRight: 4 }} />{w.likes}</span>
                    <span><StarOutlined style={{ marginRight: 4 }} />{w.collects}</span>
                    <span><CommentOutlined style={{ marginRight: 4 }} />{w.comments}</span>
                    <span><ShareAltOutlined style={{ marginRight: 4 }} />{w.shares}</span>
                  </Space>
                </div>
              </div>
            );
          });
        })()}
      </Modal>
    </div>
  );
};

// ─── 服务管理（方案A：服务订单 + 服务商管理）────────────────
const ServiceOrderPage: React.FC = () => {
  const [serviceTab, setServiceTab] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);
  const [orderDetailModal, setOrderDetailModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const services = ['助餐', '助浴', '助洁', '助医', '助急', '助行', '疗养', '活动'];
  const mockOrders = [
    { id: 'SO202604001', user: '张大爷', phone: '138****1234', address: '渝中区解放碑街道108号', time: '2026-04-06 09:00', status: 'pending', service: '助餐', provider: '渝中区爱心助餐中心', amount: 25 },
    { id: 'SO202604002', user: '李奶奶', phone: '139****5678', address: '南岸区南坪街道56号', time: '2026-04-05 14:30', status: 'done', service: '助浴', provider: '南岸区暖心护理服务', amount: 80 },
    { id: 'SO202604003', user: '赵阿姨', phone: '136****3456', address: '沙坪坝区三峡广场22号', time: '2026-04-04 10:00', status: 'cancelled', service: '助洁', provider: '洁家帮家政服务', amount: 120 },
    { id: 'SO202604004', user: '王大爷', phone: '137****7890', address: '江北区观音桥街道88号', time: '2026-04-06 08:00', status: 'pending', service: '助医', provider: '重庆三甲陪诊服务', amount: 200 },
    { id: 'SO202604005', user: '陈大妈', phone: '135****9012', address: '九龙坡区杨家坪街道15号', time: '2026-04-05 16:00', status: 'processing', service: '助餐', provider: '渝中区爱心助餐中心', amount: 25 },
    { id: 'SO202604006', user: '刘师傅', phone: '134****3456', address: '渝北区新南路街道33号', time: '2026-04-04 11:00', status: 'done', service: '助行', provider: '安心出行专车', amount: 50 },
    { id: 'SO202604007', user: '周大爷', phone: '133****7890', address: '北碚区天生街道72号', time: '2026-04-03 09:30', status: 'done', service: '疗养', provider: '巴渝颐养疗养院', amount: 350 },
    { id: 'SO202604008', user: '吴奶奶', phone: '132****2345', address: '大渡口区九宫庙街道44号', time: '2026-04-06 15:00', status: 'pending', service: '助急', provider: '急救先锋应急服务', amount: 150 },
  ];

  const orderStatusMap: Record<string, { color: string; label: string }> = {
    pending: { color: 'warning', label: '待处理' },
    processing: { color: 'processing', label: '进行中' },
    done: { color: 'success', label: '已完成' },
    cancelled: { color: 'error', label: '已取消' },
  };

  const filteredOrders = mockOrders.filter(o => {
    if (serviceTab !== 'all' && o.service !== serviceTab) return false;
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (keyword) {
      const kw = keyword.toLowerCase();
      if (!o.id.toLowerCase().includes(kw) &&
          !o.user.includes(keyword) &&
          !o.phone.includes(keyword) &&
          !o.address.includes(keyword) &&
          !o.provider.includes(keyword)) return false;
    }
    if (dateRange && dateRange[0] && dateRange[1]) {
      const orderDate = new Date(o.time);
      if (orderDate < dateRange[0] || orderDate > dateRange[1]) return false;
    }
    return true;
  });

  const stats = {
    total: mockOrders.length,
    pending: mockOrders.filter(o => o.status === 'pending').length,
    processing: mockOrders.filter(o => o.status === 'processing').length,
    done: mockOrders.filter(o => o.status === 'done').length,
  };

  const orderCols = [
    { title: '序号', width: 60, render: (_: any, __: any, index: number) => index + 1 },
    { title: '订单编号', dataIndex: 'id', width: 120 },
    { title: '服务类型', dataIndex: 'service', width: 90, render: (v: string) => <Tag color="orange">{v}</Tag> },
    { title: '服务商', dataIndex: 'provider', width: 160 },
    { title: '用户', dataIndex: 'user', width: 80 },
    { title: '手机号', dataIndex: 'phone', width: 120 },
    { title: '服务地址', dataIndex: 'address', ellipsis: true },
    { title: '预约时间', dataIndex: 'time', width: 150 },
    { title: '金额', dataIndex: 'amount', width: 80, render: (v: number) => <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{v}</span> },
    { title: '状态', dataIndex: 'status', width: 90, render: (v: string) => <Tag color={orderStatusMap[v]?.color}>{orderStatusMap[v]?.label}</Tag> },
    { title: '操作', width: 120, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => { setSelectedOrder(row); setOrderDetailModal(true); }}>详情</Button>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">服务订单</Title>

      {/* 订单统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card className="kpi-card" size="small">
            <Statistic title="总订单数" value={stats.total} prefix={<ShoppingOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card" size="small">
            <Statistic title="待处理" value={stats.pending} valueStyle={{ color: '#faad14' }} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card" size="small">
            <Statistic title="进行中" value={stats.processing} valueStyle={{ color: '#1890ff' }} prefix={<PlayCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card" size="small">
            <Statistic title="已完成" value={stats.done} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        {/* 服务类型 Tab */}
        <Tabs activeKey={serviceTab} onChange={setServiceTab} style={{ padding: '0 16px' }}
          items={[{ key: 'all', label: '全部' }, ...services.map(s => ({ key: s, label: s }))]} />

        {/* 筛选条件 */}
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="pending">待处理</Select.Option>
              <Select.Option value="processing">进行中</Select.Option>
              <Select.Option value="done">已完成</Select.Option>
              <Select.Option value="cancelled">已取消</Select.Option>
            </Select>
            <DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始日期', '结束日期']} style={{ width: 280 }} />
            <Input.Search placeholder="搜索订单号/用户/服务商" value={keyword} onChange={e => setKeyword(e.target.value)} onSearch={setKeyword} style={{ width: 220 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => { setStatusFilter('all'); setKeyword(''); setDateRange(null); }}>重置</Button>
            <span style={{ marginLeft: 'auto', color: '#999' }}>共 <Text strong>{filteredOrders.length}</Text> 条订单</span>
          </div>
        </div>

        <Table dataSource={filteredOrders} columns={orderCols} rowKey="id" pagination={{ pageSize: 10 }} size="middle" />
      </Card>

      {/* 订单详情 Modal */}
      <Modal title="订单详情" open={orderDetailModal} onCancel={() => setOrderDetailModal(false)} width={560} footer={null}>
        {selectedOrder && (
          <div>
            <Card size="small" className="mb-3" title="订单信息">
              <Row gutter={16}>
                <Col span={12}><Text type="secondary">订单编号：</Text><Text strong>{selectedOrder.id}</Text></Col>
                <Col span={12}><Text type="secondary">预约时间：</Text><Text strong>{selectedOrder.time}</Text></Col>
                <Col span={12}><Text type="secondary">服务类型：</Text><Tag color="orange">{selectedOrder.service}</Tag></Col>
                <Col span={12}><Text type="secondary">订单金额：</Text><Text strong style={{ color: PRIMARY }}>¥{selectedOrder.amount}</Text></Col>
              </Row>
            </Card>
            <Card size="small" className="mb-3" title="用户信息">
              <Row gutter={16}>
                <Col span={12}><Text type="secondary">用户姓名：</Text><Text strong>{selectedOrder.user}</Text></Col>
                <Col span={12}><Text type="secondary">手机号码：</Text><Text strong>{selectedOrder.phone}</Text></Col>
                <Col span={24}><Text type="secondary">服务地址：</Text><Text>{selectedOrder.address}</Text></Col>
              </Row>
            </Card>
            <Card size="small" className="mb-3" title="服务商信息">
              <Row gutter={16}>
                <Col span={24}><Text type="secondary">服务商名称：</Text><Text strong>{selectedOrder.provider}</Text></Col>
              </Row>
            </Card>
            <Card size="small" title="订单状态">
              <div className="flex items-center gap-3">
                <Tag color={orderStatusMap[selectedOrder.status]?.color} style={{ fontSize: 14, padding: '4px 12px' }}>
                  {orderStatusMap[selectedOrder.status]?.label}
                </Tag>
                {selectedOrder.status === 'pending' && (
                  <Space>
                    <Popconfirm title="确认开始处理该订单？" onConfirm={() => message.success('订单已开始处理')}>
                      <Button type="primary" size="small" style={{ background: '#1890ff', borderColor: '#1890ff' }}>开始处理</Button>
                    </Popconfirm>
                    <Popconfirm title="确认取消该订单？" onConfirm={() => message.success('订单已取消')}>
                      <Button size="small" danger>取消订单</Button>
                    </Popconfirm>
                  </Space>
                )}
                {selectedOrder.status === 'processing' && (
                  <Popconfirm title="确认完成该订单？" onConfirm={() => message.success('订单已完成')}>
                    <Button type="primary" size="small" style={{ background: '#52c41a', borderColor: '#52c41a' }}>确认完成</Button>
                  </Popconfirm>
                )}
              </div>
            </Card>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ─── 服务商管理 ────────────────────────────────────────────
const ServiceProviderPage: React.FC = () => {
  const [providerModal, setProviderModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceTypeFilter, setServiceTypeFilter] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [form] = Form.useForm();

  const services = ['助餐', '助浴', '助洁', '助医', '助急', '助行', '疗养', '活动'];

  const filteredProviders = PROVIDERS.filter(p => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (serviceTypeFilter !== 'all' && p.service !== serviceTypeFilter) return false;
    if (keyword) {
      if (!p.name.includes(keyword) && !p.contact.includes(keyword) && !p.region.includes(keyword)) return false;
    }
    return true;
  });

  const stats = {
    total: PROVIDERS.length,
    active: PROVIDERS.filter(p => p.status === 'active').length,
    inactive: PROVIDERS.filter(p => p.status === 'inactive').length,
  };

  const providerCols = [
    { title: '序号', width: 60, render: (_: any, __: any, index: number) => index + 1 },
    { title: '服务商名称', dataIndex: 'name', width: 180 },
    { title: '服务类型', dataIndex: 'service', width: 90, render: (v: string) => <Tag color="orange">{v}</Tag> },
    { title: '联系方式', dataIndex: 'contact', width: 130 },
    { title: '服务区域', dataIndex: 'region', width: 100 },
    { title: '评分', dataIndex: 'rating', width: 80, render: (v: number) => <span style={{ color: '#faad14', fontWeight: 600 }}>★ {v}</span> },
    { title: '订单数', dataIndex: 'orderCount', width: 80 },
    { title: '入驻时间', dataIndex: 'createTime', width: 120 },
    { title: '状态', dataIndex: 'status', width: 90, render: (v: string) =>
      <Tag color={v === 'active' ? 'success' : 'default'}>{v === 'active' ? '正常' : '已停用'}</Tag> },
    { title: '操作', width: 150, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => { setSelectedProvider(row); form.setFieldsValue(row); setProviderModal(true); }}>查看</Button>
        <Popconfirm title={row.status === 'active' ? '确认停用该服务商？' : '确认启用该服务商？'} onConfirm={() => message.success(row.status === 'active' ? '服务商已停用' : '服务商已启用')}>
          <Button size="small" danger={row.status === 'active'} type="text">{row.status === 'active' ? '停用' : '启用'}</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">服务商管理</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={8}>
          <Card className="kpi-card" size="small">
            <Statistic title="服务商总数" value={stats.total} prefix={<ShopOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={8}>
          <Card className="kpi-card" size="small">
            <Statistic title="正常运营" value={stats.active} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={8}>
          <Card className="kpi-card" size="small">
            <Statistic title="已停用" value={stats.inactive} valueStyle={{ color: '#999' }} prefix={<StopOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <Button type="primary" size="small" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
              onClick={() => { setSelectedProvider(null); form.resetFields(); setProviderModal(true); }}>新增服务商</Button>
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="active">正常</Select.Option>
              <Select.Option value="inactive">已停用</Select.Option>
            </Select>
            <Select value={serviceTypeFilter} onChange={setServiceTypeFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部类型</Select.Option>
              {services.map(s => <Select.Option key={s} value={s}>{s}</Select.Option>)}
            </Select>
            <Input.Search placeholder="搜索名称/联系方式/区域" value={keyword} onChange={e => setKeyword(e.target.value)} onSearch={setKeyword} style={{ width: 220 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => { setStatusFilter('all'); setServiceTypeFilter('all'); setKeyword(''); }}>重置</Button>
            <span style={{ marginLeft: 'auto', color: '#999' }}>共 <Text strong>{filteredProviders.length}</Text> 家服务商</span>
          </div>
        </div>

        <Table dataSource={filteredProviders} columns={providerCols} rowKey="id" pagination={{ pageSize: 10 }} size="middle" />
      </Card>

      {/* 新增/编辑/查看服务商 Modal */}
      <Modal
        title={selectedProvider ? (selectedProvider._viewOnly ? '服务商详情' : '编辑服务商') : '新增服务商'}
        open={providerModal}
        onCancel={() => setProviderModal(false)}
        width={480}
        footer={selectedProvider?._viewOnly ? (
          <Button onClick={() => setProviderModal(false)}>关闭</Button>
        ) : (
          <Space>
            <Button onClick={() => setProviderModal(false)}>取消</Button>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { form.validateFields().then(() => message.success(selectedProvider ? '服务商信息已更新' : '服务商添加成功')); setProviderModal(false); }}>保存</Button>
          </Space>
        )}
      >
        <Form form={form} layout="vertical" initialValues={selectedProvider ? { ...selectedProvider, _viewOnly: undefined } : {}}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item label="服务商名称" name="name" rules={[{ required: true, message: '请输入服务商名称' }]}>
                <Input placeholder="请输入服务商名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="服务类型" name="service" rules={[{ required: true, message: '请选择服务类型' }]}>
                <Select placeholder="请选择">
                  {services.map(s => <Select.Option key={s} value={s}>{s}</Select.Option>)}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="联系方式" name="contact" rules={[{ required: true, message: '请输入联系方式' }]}>
                <Input placeholder="请输入联系方式" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="服务区域" name="region" rules={[{ required: true, message: '请输入服务区域' }]}>
                <Input placeholder="请输入服务区域" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="入驻时间" name="createTime">
                <Input disabled />
              </Form.Item>
            </Col>
          </Row>
          {selectedProvider?._viewOnly && (
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label="评分">
                  <Input disabled value={`★ ${selectedProvider.rating}`} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="订单数">
                  <Input disabled value={selectedProvider.orderCount} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="状态">
                  <Tag color={selectedProvider.status === 'active' ? 'success' : 'default'}>
                    {selectedProvider.status === 'active' ? '正常' : '已停用'}
                  </Tag>
                </Form.Item>
              </Col>
            </Row>
          )}
        </Form>
      </Modal>
    </div>
  );
};

// ─── 标签管理 ──────────────────────────────────────────────
const TagPage: React.FC<{ targetType: 'user' | 'content' }> = ({ targetType }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchText, setSearchText] = useState('');
  const [tagModal, setTagModal] = useState(false);
  const [editingTag, setEditingTag] = useState<any>(null);
  const [categoryModal, setCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [coverImage, setCoverImage] = useState<string>('');

  // 根据 targetType 筛选分类和标签
  const categories = TAG_CATEGORIES.filter(c => c.targetType === targetType).sort((a, b) => a.sort - b.sort);
  const tags = TAGS.filter(t => t.targetType === targetType);

  // 强制刷新（用于列表更新后触发重渲染）
  const [, forceUpdate] = useState(0);

  // 筛选后的标签
  const filteredTags = tags.filter(t => {
    if (selectedCategory && t.categoryId !== selectedCategory) return false;
    if (searchText && !t.name.includes(searchText)) return false;
    return true;
  });

  const stats = {
    total: tags.length,
    active: tags.filter(t => t.status === 'active').length,
    disabled: tags.filter(t => t.status === 'disabled').length,
    topTag: [...tags].sort((a, b) => b.usageCount - a.usageCount)[0],
  };

  // 打开新增/编辑分类弹窗
  const openCategoryModal = (cat?: any) => {
    setEditingCategory(cat || null);
    setCoverImage(cat?.coverImage || '');
    setCategoryModal(true);
  };

  // 保存分类
  const handleSaveCategory = (values: any) => {
    if (editingCategory) {
      editingCategory.name = values.name;
      editingCategory.sort = values.sort;
      editingCategory.coverImage = values.coverImage || '';
      message.success('分类已更新');
    } else {
      TAG_CATEGORIES.push({
        id: targetType + '-' + Date.now(),
        name: values.name,
        targetType,
        sort: categories.length + 1,
        coverImage: values.coverImage || '',
      });
      message.success('分类已创建');
    }
    setCategoryModal(false);
    setEditingCategory(null);
    forceUpdate(prev => prev + 1);
  };

  // 删除分类
  const handleDeleteCategory = (catId: string) => {
    // 检查该分类下是否有标签
    const hasTags = TAGS.some(t => t.categoryId === catId);
    if (hasTags) {
      message.warning('该分类下还有标签，无法删除');
      return;
    }
    const idx = TAG_CATEGORIES.findIndex(c => c.id === catId);
    if (idx > -1) {
      TAG_CATEGORIES.splice(idx, 1);
      if (selectedCategory === catId) setSelectedCategory('');
      message.success('分类已删除');
      forceUpdate(prev => prev + 1);
    }
  };

  // 打开新增/编辑标签弹窗
  const openTagModal = (tag?: any) => {
    setEditingTag(tag || null);
    setTagModal(true);
  };

  // 保存标签
  const handleSaveTag = (values: any) => {
    if (editingTag) {
      // 编辑：更新已有标签
      Object.assign(editingTag, values, { status: values.status || editingTag.status });
    } else {
      // 新增：push 新标签
      const newTag = {
        id: 't' + Date.now(),
        ...values,
        targetType,
        usageCount: 0,
        createTime: dayjs().format('YYYY-MM-DD'),
      };
      TAGS.push(newTag as any);
    }
    setTagModal(false);
    message.success(editingTag ? '标签已更新' : '标签已创建');
  };

  // 删除标签
  const handleDeleteTag = (tagId: string) => {
    const idx = TAGS.findIndex(t => t.id === tagId);
    if (idx > -1) {
      TAGS.splice(idx, 1);
      message.success('标签已删除');
    }
  };

  // 切换标签状态
  const toggleTagStatus = (tag: any) => {
    tag.status = tag.status === 'active' ? 'disabled' : 'active';
    message.success(tag.status === 'active' ? '标签已启用' : '标签已禁用');
    // 触发重渲染
    setSelectedCategory(prev => prev);
  };

  // 获取分类名
  const getCategoryName = (categoryId: string) => {
    return TAG_CATEGORIES.find(c => c.id === categoryId)?.name || categoryId;
  };

  const tagCols = [
    { title: '标签名', dataIndex: 'name', key: 'name', width: 140,
      render: (text: string, record: any) => (
        <Tag color={record.color}>{text}</Tag>
      ),
    },
    { title: '所属分类', dataIndex: 'categoryId', key: 'categoryId', width: 100,
      render: (id: string) => getCategoryName(id),
    },
    { title: '颜色', dataIndex: 'color', key: 'color', width: 80,
      render: (color: string) => <div style={{ width: 24, height: 24, borderRadius: 4, background: color, border: '1px solid #e8e8e8' }} />,
    },
    { title: '使用次数', dataIndex: 'usageCount', key: 'usageCount', width: 90, sorter: (a: any, b: any) => a.usageCount - b.usageCount },
    { title: '状态', dataIndex: 'status', key: 'status', width: 80,
      render: (status: string) => (
        <Badge status={status === 'active' ? 'success' : 'default'} text={status === 'active' ? '启用' : '禁用'} />
      ),
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 110 },
    {
      title: '操作', key: 'action', width: 160,
      render: (_: any, record: any) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openTagModal(record)}>编辑</Button>
          <Button type="link" size="small" onClick={() => toggleTagStatus(record)}>
            {record.status === 'active' ? '禁用' : '启用'}
          </Button>
          <Popconfirm title="确定删除该标签？" onConfirm={() => handleDeleteTag(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4">
        <Title level={4} style={{ margin: 0 }}>{targetType === 'user' ? '用户标签' : '内容标签'}</Title>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="标签总数"
              value={stats.total}
              prefix={<TagsOutlined style={{ color: PRIMARY }} />}
              valueStyle={{ color: PRIMARY, fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="已启用"
              value={stats.active}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a', fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="已禁用"
              value={stats.disabled}
              prefix={<StopOutlined style={{ color: '#8c8c8c' }} />}
              valueStyle={{ color: '#8c8c8c', fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title="使用最多"
              value={stats.topTag?.name || '-'}
              valueStyle={{ fontSize: 16, color: '#666' }}
            />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <div className="flex" style={{ minHeight: 440 }}>
          {/* 左侧分类树 */}
          <div style={{ width: 200, borderRight: '1px solid #f0f0f0', padding: '8px 0', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: '#999' }}>标签分类</span>
              <Button
                type="text"
                size="small"
                icon={<PlusOutlined />}
                style={{ fontSize: 12, color: PRIMARY, padding: 0, height: 20 }}
                onClick={() => openCategoryModal()}
              >
                添加
              </Button>
            </div>
            <div style={{ flex: 1, overflow: 'auto' }}>
              {/* 全部选项 */}
              <div
                className="category-tree-item"
                style={{
                  padding: '6px 12px',
                  cursor: 'pointer',
                  fontSize: 13,
                  background: selectedCategory === '' ? '#e6f7ff' : 'transparent',
                  color: selectedCategory === '' ? PRIMARY : '#333',
                  borderRadius: 0,
                }}
                onClick={() => setSelectedCategory('')}
              >
                全部
              </div>
              {/* 分类列表 */}
              {categories.map(cat => (
                <div
                  key={cat.id}
                  className="category-tree-item"
                  style={{
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontSize: 13,
                    background: selectedCategory === cat.id ? '#e6f7ff' : 'transparent',
                    color: selectedCategory === cat.id ? PRIMARY : '#333',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 0,
                  }}
                  onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                >
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cat.name}</span>
                  <span className="category-actions" style={{ display: 'inline-flex', gap: 2, marginLeft: 4 }}>
                    <Button
                      type="text"
                      size="small"
                      icon={<EditOutlined />}
                      style={{ fontSize: 11, padding: 0, height: 18, width: 18, color: '#999' }}
                      onClick={(e) => { e.stopPropagation(); openCategoryModal(cat); }}
                    />
                    <Popconfirm
                      title="确定删除该分类？"
                      description="删除后不可恢复"
                      onConfirm={(e) => { handleDeleteCategory(cat.id); }}
                      onCancel={(e) => { }}
                      okText="删除"
                      cancelText="取消"
                    >
                      <Button
                        type="text"
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        style={{ fontSize: 11, padding: 0, height: 18, width: 18 }}
                        onClick={(e) => { e.stopPropagation(); }}
                      />
                    </Popconfirm>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧标签列表 */}
          <div className="flex-1 p-4">
            <div className="flex justify-between items-center mb-3">
              <Input
                placeholder="搜索标签名…"
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                style={{ width: 240 }}
                allowClear
              />
              <Button type="primary" icon={<PlusOutlined />} onClick={() => openTagModal()}>
                新建标签
              </Button>
            </div>
            <Table
              columns={tagCols}
              dataSource={filteredTags}
              rowKey="id"
              size="middle"
              pagination={{ pageSize: 10, showSizeChanger: false, showTotal: (total: number) => `共 ${total} 个标签` }}
            />
          </div>
        </div>
      </Card>

      {/* 新增/编辑标签弹窗 */}
      <Modal
        title={editingTag ? '编辑标签' : '新建标签'}
        open={tagModal}
        onCancel={() => setTagModal(false)}
        onOk={() => {
          const form = document.getElementById('tag-form') as HTMLFormElement;
          if (form) form.requestSubmit();
        }}
        okText="保存"
        width={480}
      >
        <Form
          id="tag-form"
          layout="vertical"
          initialValues={editingTag ? {
            name: editingTag.name,
            categoryId: editingTag.categoryId,
            color: editingTag.color,
            status: editingTag.status,
          } : {}}
          onFinish={handleSaveTag}
        >
          <Form.Item
            name="name"
            label="标签名称"
            rules={[{ required: true, message: '请输入标签名称' }]}
          >
            <Input placeholder="例如：养生达人、太极教学…" maxLength={10} />
          </Form.Item>
          <Form.Item
            name="categoryId"
            label="所属分类"
            rules={[{ required: true, message: '请选择分类' }]}
          >
            <Select placeholder="选择标签分类">
              {categories.map(c => (
                <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="color"
            label="标签颜色"
            rules={[{ required: true, message: '请选择颜色' }]}
          >
            <Select placeholder="选择颜色">
              <Select.Option value="#f5222d"><span style={{ color: '#f5222d' }}>● 红色</span></Select.Option>
              <Select.Option value="#fa8c16"><span style={{ color: '#fa8c16' }}>● 橙色</span></Select.Option>
              <Select.Option value="#faad14"><span style={{ color: '#faad14' }}>● 黄色</span></Select.Option>
              <Select.Option value="#52c41a"><span style={{ color: '#52c41a' }}>● 绿色</span></Select.Option>
              <Select.Option value="#13c2c2"><span style={{ color: '#13c2c2' }}>● 青色</span></Select.Option>
              <Select.Option value="#1890ff"><span style={{ color: '#1890ff' }}>● 蓝色</span></Select.Option>
              <Select.Option value="#722ed1"><span style={{ color: '#722ed1' }}>● 紫色</span></Select.Option>
              <Select.Option value="#eb2f96"><span style={{ color: '#eb2f96' }}>● 粉色</span></Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Radio.Group>
              <Radio value="active">启用</Radio>
              <Radio value="disabled">禁用</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>

      {/* 新增/编辑分类弹窗 */}
      <Modal
        title={editingCategory ? '编辑分类' : '新建分类'}
        open={categoryModal}
        onCancel={() => { setCategoryModal(false); setEditingCategory(null); setCoverImage(''); }}
        onOk={() => {
          const form = document.getElementById('category-form') as HTMLFormElement;
          if (form) form.requestSubmit();
        }}
        okText="保存"
        width={targetType === 'content' ? 480 : 400}
      >
        <Form
          id="category-form"
          layout="vertical"
          initialValues={editingCategory ? { name: editingCategory.name } : {}}
          onFinish={(values) => handleSaveCategory({ ...values, coverImage })}
        >
          <Form.Item
            name="name"
            label="分类名称"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="例如：消费能力、社交行为…" maxLength={10} />
          </Form.Item>
          {targetType === 'content' && (
            <Form.Item
              label="封面图"
              name="coverImageField"
              rules={[{ required: true, validator: () => coverImage ? Promise.resolve() : Promise.reject('请上传封面图') }]}
            >
              <Upload
                listType="picture-card"
                maxCount={1}
                accept="image/*"
                fileList={coverImage ? [{ uid: '-1', name: 'cover.png', status: 'done' as const, url: coverImage }] : []}
                beforeUpload={(file) => {
                  const reader = new FileReader();
                  reader.onload = (e) => setCoverImage((e.target?.result as string) || '');
                  reader.readAsDataURL(file);
                  return false;
                }}
                onRemove={() => setCoverImage('')}
              >
                {!coverImage && (
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8, fontSize: 12 }}>上传封面</div>
                  </div>
                )}
              </Upload>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

// ─── 积分管理 ──────────────────────────────────────────────
const PointsPage: React.FC = () => {
  const [tab, setTab] = useState('records');
  const [grantModal, setGrantModal] = useState(false);
  const [ruleModal, setRuleModal] = useState(false);
  const [selectedRule, setSelectedRule] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateRange, setDateRange] = useState<any>(null);

  const typeMap: Record<string, { color: string; label: string }> = {
    earn:  { color: 'success', label: '获得' },
    spend: { color: 'error',   label: '消耗' },
    admin: { color: 'processing', label: '手动发放' },
  };

  const filteredRecords = POINTS_RECORDS.filter(r => {
    if (typeFilter !== 'all' && r.type !== typeFilter) return false;
    if (search && !r.user.includes(search) && !r.phone.includes(search) && !r.reason.includes(search)) return false;
    return true;
  });

  const totalEarned = POINTS_RECORDS.filter(r => r.type === 'earn' || r.type === 'admin').reduce((sum, r) => sum + r.amount, 0);
  const totalSpent = POINTS_RECORDS.filter(r => r.type === 'spend').reduce((sum, r) => sum + r.amount, 0);
  const activeRules = POINT_RULES.filter(r => r.status === 'active').length;

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setDateRange(null);
  };

  const recordCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户', dataIndex: 'user' },
    { title: '手机号', dataIndex: 'phone' },
    { title: '类型', dataIndex: 'type', render: (v: string) =>
      <Tag color={typeMap[v]?.color}>{typeMap[v]?.label}</Tag> },
    { title: '积分变动', dataIndex: 'amount', render: (v: number, row: any) =>
      <span style={{ color: row.type === 'spend' ? '#ff4d4f' : '#52c41a', fontWeight: 600 }}>
        {row.type === 'spend' ? `-${v}` : `+${v}`}
      </span> },
    { title: '原因', dataIndex: 'reason' },
    { title: '时间', dataIndex: 'time' },
    { title: '余额', dataIndex: 'balance' },
  ];

  const ruleCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '触发行为', dataIndex: 'action' },
    { title: '获得积分', dataIndex: 'points', render: (v: number) =>
      <span style={{ color: PRIMARY, fontWeight: 600 }}>+{v}</span> },
    { title: '每日限制', dataIndex: 'limit' },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={v === 'active' ? 'success' : 'default'}>{v === 'active' ? '启用' : '停用'}</Tag> },
    { title: '操作', render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setSelectedRule(row); setRuleModal(true); }}>编辑</Button>
        <Popconfirm title={row.status === 'active' ? '确认停用该规则？' : '确认启用该规则？'}>
          <Button size="small" danger={row.status === 'active'}>{row.status === 'active' ? '停用' : '启用'}</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">积分管理</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="总记录数" value={POINTS_RECORDS.length} prefix={<FileTextOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="累计发放" value={totalEarned} valueStyle={{ color: '#52c41a' }} prefix={<PlusCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="累计消耗" value={totalSpent} valueStyle={{ color: '#ff4d4f' }} prefix={<MinusCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="启用规则" value={activeRules} suffix={`/ ${POINT_RULES.length}`} valueStyle={{ color: PRIMARY }} prefix={<SettingOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={tab} onChange={setTab} style={{ padding: '0 16px' }}
          tabBarExtraContent={
            tab === 'records' ? (
              <Button type="primary" size="small" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY, marginBottom: 4 }}
                onClick={() => setGrantModal(true)}>手动发放积分</Button>
            ) : (
              <Button type="primary" size="small" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY, marginBottom: 4 }}
                onClick={() => { setSelectedRule(null); setRuleModal(true); }}>新增规则</Button>
            )
          }
          items={[
            { key: 'records', label: '积分记录' },
            { key: 'rules', label: '积分规则' },
          ]}
        />
        <div style={{ padding: '0 16px 16px' }}>
          {tab === 'records' ? (
            <>
              {/* 积分记录筛选条件 */}
              <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <Select placeholder="类型筛选" value={typeFilter} onChange={setTypeFilter} style={{ width: 120 }}>
                  <Select.Option value="all">全部类型</Select.Option>
                  <Select.Option value="earn">获得</Select.Option>
                  <Select.Option value="spend">消耗</Select.Option>
                  <Select.Option value="admin">手动发放</Select.Option>
                </Select>
                <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} value={dateRange} onChange={setDateRange} style={{ width: 280 }} />
                <Input.Search placeholder="搜索用户/手机号/原因" value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220 }} allowClear />
                <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
                <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filteredRecords.length} 条结果</span>
              </div>
              <Table dataSource={filteredRecords} columns={recordCols} rowKey="id" pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }} />
            </>
          ) : (
            <Table dataSource={POINT_RULES} columns={ruleCols} rowKey="id" pagination={false} />
          )}
        </div>
      </Card>

      {/* 手动发放积分 Modal */}
      <Modal title="手动发放积分" open={grantModal} onCancel={() => setGrantModal(false)} width={440}
        footer={<Space><Button onClick={() => setGrantModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}>确认发放</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="目标用户">
            <Select showSearch placeholder="搜索用户昵称或手机号"
              options={USERS.map(u => ({ value: u.id, label: `${u.nickname}（${u.phone}）` }))} />
          </Form.Item>
          <Form.Item label="发放积分数"><Input type="number" placeholder="请输入积分数量" min={1} /></Form.Item>
          <Form.Item label="发放原因"><Input.TextArea rows={2} placeholder="请输入发放原因，将显示在积分记录中" /></Form.Item>
        </Form>
      </Modal>

      {/* 积分规则编辑 Modal */}
      <Modal title={selectedRule ? '编辑积分规则' : '新增积分规则'} open={ruleModal}
        onCancel={() => setRuleModal(false)} width={440}
        footer={<Space><Button onClick={() => setRuleModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}>保存</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="触发行为"><Input placeholder="如：每日签到" defaultValue={selectedRule?.action} /></Form.Item>
          <Form.Item label="获得积分"><Input type="number" placeholder="请输入积分数" defaultValue={selectedRule?.points} /></Form.Item>
          <Form.Item label="每日限制说明"><Input placeholder="如：每天1次" defaultValue={selectedRule?.limit} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 消息推送 ────────────────────────────────────────────
const PushPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [targetFilter, setTargetFilter] = useState<string[]>([]);
  const [keyword, setKeyword] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);
  const [targetType, setTargetType] = useState('all');
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [targetOrgs, setTargetOrgs] = useState<string[]>([]);
  const [selectedCircles, setSelectedCircles] = useState<string[]>([]);

  const records = [
    { id: 1, title: '重阳节活动通知', target: '全体用户', creator: '张管理员', sendTime: '2026-10-01 09:00', status: 'sent' },
    { id: 2, title: '系统升级公告', target: '全体用户', creator: '李管理员', sendTime: '2026-03-20 18:00', status: 'sent' },
    { id: 3, title: '渝中区活动提醒', target: '渝中区老年大学', creator: '王管理员', sendTime: '2026-03-28 10:00', status: 'pending' },
    { id: 4, title: '健康讲座通知', target: '南岸区', creator: '张管理员', sendTime: '2026-04-05 14:00', status: 'cancelled' },
  ];

  const statusMap: Record<string, { color: string; label: string }> = {
    sent: { color: 'success', label: '已发送' },
    pending: { color: 'warning', label: '待发送' },
    cancelled: { color: 'default', label: '已取消' },
  };

  const orgTransferData = [
    { key: 'org1', title: '渝中区老年大学' },
    { key: 'org2', title: '南岸区夕阳红协会' },
    { key: 'org3', title: '江北区文化中心' },
    { key: 'org4', title: '九龙坡区社区服务中心' },
  ];

  const filteredRecords = records.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (targetFilter.length > 0 && !targetFilter.some(t => r.target.includes(t))) return false;
    if (keyword && !r.title.includes(keyword)) return false;
    return true;
  });

  const resetFilters = () => {
    setStatusFilter('all');
    setTargetFilter([]);
    setKeyword('');
    setDateRange(null);
  };

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '推送标题', dataIndex: 'title' },
    { title: '推送对象', dataIndex: 'target' },
    { title: '创建人', dataIndex: 'creator', width: 100 },
    { title: '发送时间', dataIndex: 'sendTime' },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={statusMap[v]?.color}>{statusMap[v]?.label}</Tag> },
    { title: '操作', width: 150, render: (_: any, row: any) => (
      <Space size="small">
        {row.status === 'pending' && (
          <>
            <Popconfirm title="确认发送该推送？" onConfirm={() => message.success('推送已发送')}>
              <Button size="small" type="link" style={{ color: '#52c41a' }}>发送</Button>
            </Popconfirm>
            <Popconfirm title="确认取消该推送？" onConfirm={() => message.success('推送已取消')}>
              <Button size="small" type="link" danger>取消</Button>
            </Popconfirm>
          </>
        )}
        {row.status === 'sent' && (
          <Text type="secondary" style={{ fontSize: 12 }}>已发送</Text>
        )}
        {row.status === 'cancelled' && (
          <Text type="secondary" style={{ fontSize: 12 }}>已取消</Text>
        )}
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">消息推送</Title>
      <Card className="page-card" style={{ padding: 16 }}>
        <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="sent">已发送</Select.Option>
            <Select.Option value="pending">待发送</Select.Option>
            <Select.Option value="cancelled">已取消</Select.Option>
          </Select>
          <Select mode="multiple" placeholder="推送对象" value={targetFilter} onChange={setTargetFilter} style={{ width: 200 }}>
            <Select.Option value="全体用户">全体用户</Select.Option>
            <Select.Option value="渝中区">渝中区</Select.Option>
            <Select.Option value="南岸区">南岸区</Select.Option>
            <Select.Option value="江北区">江北区</Select.Option>
            <Select.Option value="渝中区老年大学">渝中区老年大学</Select.Option>
            <Select.Option value="南岸区夕阳红协会">南岸区夕阳红协会</Select.Option>
            <Select.Option value="广场舞爱好者圈">广场舞爱好者圈</Select.Option>
            <Select.Option value="养生交流圈">养生交流圈</Select.Option>
          </Select>
          <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} value={dateRange} onChange={setDateRange} style={{ width: 280 }} />
          <Input.Search placeholder="搜索推送标题" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 200 }} allowClear />
          <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
          <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { setTargetType('all'); setModalOpen(true); }}>新建推送</Button>
          <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filteredRecords.length} 条结果</span>
        </div>
        <Table dataSource={filteredRecords} columns={cols} rowKey="id" pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }} />
      </Card>
      <Modal title="新建推送" open={modalOpen} onCancel={() => setModalOpen(false)} width={600}
        footer={<Space><Button onClick={() => setModalOpen(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { message.success('推送已保存，状态为待发送'); setModalOpen(false); }}>保存</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="推送标题"><Input placeholder="请输入推送标题" /></Form.Item>
          <Form.Item label="推送内容"><Input.TextArea rows={4} placeholder="请输入推送内容" /></Form.Item>
          <Form.Item label="推送对象">
            <Radio.Group value={targetType} onChange={e => setTargetType(e.target.value)}>
              <Radio value="all">全平台</Radio>
              <Radio value="region">按区域</Radio>
              <Radio value="org">按组织</Radio>
              <Radio value="circle">按圈子</Radio>
            </Radio.Group>
            <div style={{ marginTop: 12 }}>
              {targetType === 'region' && (
                <Cascader
                  options={[
                    { value: 'yuzhong', label: '渝中区', children: [
                      { value: 'jiefangbei', label: '解放碑街道' },
                      { value: 'chaotianmen', label: '朝天门街道' },
                    ]},
                    { value: 'nanan', label: '南岸区', children: [
                      { value: 'nanping', label: '南坪街道' },
                      { value: 'nanshan', label: '南山街道' },
                    ]},
                    { value: 'jiangbei', label: '江北区', children: [
                      { value: 'guanyinqiao', label: '观音桥街道' },
                      { value: 'jiangbeizui', label: '江北嘴街道' },
                    ]},
                  ]}
                  placeholder="请选择区域"
                  multiple
                  maxTagCount="responsive"
                  style={{ width: '100%' }}
                />
              )}
              {targetType === 'org' && (
                <Transfer
                  dataSource={orgTransferData}
                  titles={['可选组织', '已选组织']}
                  targetKeys={targetOrgs}
                  onChange={setTargetOrgs}
                  render={item => item.title}
                  listStyle={{ width: 240, height: 300 }}
                  showSearch
                  filterOption={(inputValue, item) => item.title.indexOf(inputValue) !== -1}
                  locale={{ itemUnit: '项', itemsUnit: '项' }}
                />
              )}
              {targetType === 'circle' && (
                <Select
                  mode="multiple"
                  placeholder="请选择圈子"
                  value={selectedCircles}
                  onChange={setSelectedCircles}
                  style={{ width: '100%' }}
                  maxTagCount="responsive"
                  options={[
                    { value: 'circle1', label: '广场舞爱好者圈' },
                    { value: 'circle2', label: '养生交流圈' },
                    { value: 'circle3', label: '书法艺术圈' },
                    { value: 'circle4', label: '摄影分享圈' },
                    { value: 'circle5', label: '健康生活圈' },
                  ]}
                />
              )}
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 巴渝头条 ────────────────────────────────────────────
const HeadlinePage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingId, setEditingId] = useState<number | null>(null);

  // 表单字段
  const [headlineTitle, setHeadlineTitle] = useState('');
  const [headlineContent, setHeadlineContent] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [contentImages, setContentImages] = useState<string[]>([]);
  const [publisher, setPublisher] = useState('益寿巴渝官方');

  // Mock 数据
  const [headlines, setHeadlines] = useState([
    { id: 1, title: '益寿巴渝APP全新升级，多项适老功能上线', content: '为更好地服务广大老年用户，益寿巴渝APP近日完成了v3.0版本升级，新增语音导航、大字体模式……', cover: 'https://picsum.photos/seed/headline1/750/400', images: ['https://picsum.photos/seed/headline1a/750/400'], publisher: '益寿巴渝官方', createTime: '2026-07-28 10:30', status: 'published', isPinned: true, likes: 128, comments: 32, favorites: 45, shares: 18, views: 2340 },
    { id: 2, title: '重庆市老年健康服务月正式启动', content: '由重庆市卫健委指导、益寿巴渝协办的"老年健康服务月"活动将于8月1日正式启动，覆盖全市38个区县……', cover: 'https://picsum.photos/seed/headline2/750/400', images: ['https://picsum.photos/seed/headline2a/750/400', 'https://picsum.photos/seed/headline2b/750/400'], publisher: '益寿巴渝官方', createTime: '2026-07-25 14:00', status: 'published', isPinned: false, likes: 86, comments: 21, favorites: 32, shares: 12, views: 1580 },
    { id: 3, title: '夏季养生小贴士：三伏天如何科学防暑', content: '三伏天已至，老年朋友如何科学防暑降温？中医专家为您支招……', cover: 'https://picsum.photos/seed/headline3/750/400', images: [], publisher: '益寿巴渝官方', createTime: '2026-07-20 09:15', status: 'draft', isPinned: false, likes: 0, comments: 0, favorites: 0, shares: 0, views: 0 },
  ]);

  const publishedCount = headlines.filter(h => h.status === 'published').length;
  const draftCount = headlines.filter(h => h.status === 'draft').length;
  const pinnedCount = headlines.filter(h => h.isPinned).length;

  // 筛选 + 置顶优先排序
  const filtered = headlines
    .filter(h => {
      if (keyword && !h.title.includes(keyword)) return false;
      if (statusFilter !== 'all' && h.status !== statusFilter) return false;
      return true;
    })
    .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  const resetFilters = () => {
    setStatusFilter('all');
    setKeyword('');
    setDateRange(null);
  };

  // 重置表单
  const resetForm = () => {
    setHeadlineTitle('');
    setHeadlineContent('');
    setCoverUrl('');
    setContentImages([]);
    setPublisher('益寿巴渝官方');
    setEditingId(null);
  };

  // 新增/编辑（status: 'published' 发布, 'draft' 草稿）
  const handleSave = (status: 'published' | 'draft' = 'draft') => {
    if (!headlineTitle.trim()) { message.warning('请输入标题'); return; }
    if (!headlineContent.trim()) { message.warning('请输入头条内容'); return; }
    if (!coverUrl) { message.warning('请上传封面图'); return; }

    if (editingId) {
      setHeadlines(prev => prev.map(h => h.id === editingId ? {
        ...h, title: headlineTitle, content: headlineContent, cover: coverUrl,
        images: contentImages, publisher,
      } : h));
      message.success('巴渝头条更新成功');
    } else {
      const newId = Math.max(0, ...headlines.map(h => h.id)) + 1;
      setHeadlines(prev => [...prev, {
        id: newId, title: headlineTitle, content: headlineContent, cover: coverUrl,
        images: contentImages, publisher, createTime: dayjs().format('YYYY-MM-DD HH:mm'),
        status, isPinned: false,
      }]);
      message.success(status === 'published' ? '头条发布成功' : '头条已保存为草稿');
    }
    setModalOpen(false);
    resetForm();
  };

  const handleEdit = (row: any) => {
    setHeadlineTitle(row.title);
    setHeadlineContent(row.content);
    setCoverUrl(row.cover);
    setContentImages(row.images || []);
    setPublisher(row.publisher);
    setEditingId(row.id);
    setModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setHeadlines(prev => prev.filter(h => h.id !== id));
    message.success('删除成功');
  };

  const handlePublish = (id: number) => {
    setHeadlines(prev => prev.map(h => h.id === id ? { ...h, status: 'published' } : h));
    message.success('发布成功');
  };

  const handleTogglePin = (id: number, currentPinned: boolean) => {
    setHeadlines(prev => prev.map(h => h.id === id ? { ...h, isPinned: !currentPinned } : h));
    message.success(currentPinned ? '已取消置顶' : '置顶成功，已在益寿巴渝APP发布');
  };

  // 点击发布方，新开窗跳转到用户详情
  const handleOpenPublisher = (name: string) => {
    const user = USERS.find(u => u.nickname === name);
    if (user) {
      const baseUrl = window.location.origin + window.location.pathname;
      window.open(baseUrl + '#user=' + user.id, '_blank', 'width=1400,height=900');
    }
  };

  const cols = [
    { title: '序号', width: 60, render: (_: any, __: any, index: number) => index + 1 },
    { title: '类型', dataIndex: 'type', width: 70, render: () => <Tag color="processing">图文</Tag> },
    {
      title: '封面', dataIndex: 'cover', width: 80,
      render: (v: string) => v ? (
        <img src={v} alt="封面" style={{ width: 56, height: 56, borderRadius: 8, objectFit: 'cover' }} />
      ) : <Text type="secondary">暂无</Text>,
    },
    {
      title: '标题', dataIndex: 'title', width: 240, ellipsis: true,
      render: (v: string, row: any) => (
        <span>
          {row.isPinned && <Tag color="orange" style={{ marginRight: 6 }}>置顶</Tag>}
          {v}
        </span>
      ),
    },
    {
      title: '内容', dataIndex: 'content', width: 220, ellipsis: true,
      render: (v: string) => <Text type="secondary">{v.length > 30 ? v.slice(0, 30) + '...' : v}</Text>,
    },
    {
      title: '作者', dataIndex: 'publisher', width: 130,
      render: (v: string) => (
        <a
          style={{ color: PRIMARY, fontWeight: 500 }}
          onClick={() => handleOpenPublisher(v)}
        >
          {v}
        </a>
      ),
    },
    { title: '发布时间', dataIndex: 'createTime', width: 150 },
    {
      title: '互动数据', dataIndex: 'interaction', width: 170,
      render: (_: any, row: any) => (
        <Space size={12} style={{ fontSize: 13, color: '#666' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <LikeOutlined style={{ fontSize: 12 }} />{row.likes ?? 0}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <CommentOutlined style={{ fontSize: 12 }} />{row.comments ?? 0}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <EyeOutlined style={{ fontSize: 12 }} />{row.views ?? 0}
          </span>
        </Space>
      ),
    },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string) => <Tag color={v === 'published' ? 'success' : 'default'}>{v === 'published' ? '已发布' : '草稿'}</Tag>,
    },
    {
      title: '操作', width: 160, render: (_: any, row: any) => (
        <Space size="small">
          <Button size="small" type="link" icon={<EyeOutlined />} onClick={() => {
            Modal.info({
              title: row.title,
              width: 560,
              content: (
                <div style={{ marginTop: 12 }}>
                  <img src={row.cover} alt="封面" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} />
                  <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{row.content}</p>
                  {row.images && row.images.length > 0 && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                      {row.images.map((img: string, i: number) => (
                        <img key={i} src={img} alt={`内容图${i + 1}`} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 6 }} />
                      ))}
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 16, padding: '12px 0', borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', color: '#666', fontSize: 13 }}>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span><LikeOutlined /> 点赞</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>{row.likes ?? 0}</span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span><CommentOutlined /> 评论</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>{row.comments ?? 0}</span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span><StarOutlined /> 收藏</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>{row.favorites ?? 0}</span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span><ShareAltOutlined /> 分享</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>{row.shares ?? 0}</span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span><EyeOutlined /> 浏览</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>{row.views ?? 0}</span>
                    </span>
                  </div>
                  <div style={{ marginTop: 12, color: '#999' }}>发布方：{row.publisher}　创建时间：{row.createTime}</div>
                </div>
              ),
            });
          }}>查看</Button>
          <Dropdown
            menu={{
              items: [
                { key: 'edit', icon: <EditOutlined />, label: '编辑' },
                ...(row.status === 'published' ? [{ key: 'pin', icon: row.isPinned ? <ArrowDownOutlined /> : <ArrowUpOutlined />,
                  label: row.isPinned ? '取消置顶' : '置顶' }] : []),
                ...(row.status === 'draft' ? [{ key: 'publish', icon: <SendOutlined />, label: '发布' }] : []),
                { type: 'divider' as const },
                { key: 'delete', icon: <DeleteOutlined />, label: '删除', danger: true },
              ],
              onClick: ({ key }) => {
                if (key === 'edit') handleEdit(row);
                if (key === 'pin') handleTogglePin(row.id, row.isPinned);
                if (key === 'publish') {
                  Modal.confirm({ title: '确认发布该头条？', onOk: () => handlePublish(row.id) });
                }
                if (key === 'delete') {
                  Modal.confirm({ title: '确认删除该头条？', onOk: () => handleDelete(row.id), okButtonProps: { danger: true } });
                }
              },
            }}
            trigger={['click']}
          >
            <Button size="small" icon={<MoreOutlined />}>更多</Button>
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={4} className="mb-4">巴渝头条</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="总头条数" value={headlines.length} prefix={<FileTextOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="已发布" value={publishedCount} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="草稿" value={draftCount} valueStyle={{ color: '#faad14' }} prefix={<EditOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="置顶数" value={pinnedCount} valueStyle={{ color: '#fa8c16' }} prefix={<ArrowUpOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 16 }}>
        {/* 筛选栏 */}
        <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="draft">草稿</Select.Option>
            <Select.Option value="published">已发布</Select.Option>
          </Select>
          <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} value={dateRange} onChange={setDateRange} style={{ width: 280 }} />
          <Input.Search placeholder="搜索标题" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 220 }} allowClear />
          <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
          <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { resetForm(); setModalOpen(true); }}>新建巴渝头条</Button>
          <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filtered.length} 条结果</span>
        </div>
        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }} />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editingId ? '编辑巴渝头条' : '新建巴渝头条'}
        open={modalOpen}
        onCancel={() => { setModalOpen(false); resetForm(); }}
        width={720}
        footer={
          <Space>
            <Button onClick={() => { setModalOpen(false); resetForm(); }}>取消</Button>
            {editingId ? (
              <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => handleSave('draft')}>更新</Button>
            ) : (
              <>
                <Button onClick={() => handleSave('draft')}>保存为草稿</Button>
                <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => handleSave('published')}>保存并发布</Button>
              </>
            )}
          </Space>
        }
      >
        <Form layout="vertical">
          <Form.Item label="标题" required rules={[{ required: true, message: '请输入标题' }]}>
            <Input
              placeholder="请输入头条标题"
              value={headlineTitle}
              onChange={e => setHeadlineTitle(e.target.value)}
              maxLength={50}
              showCount
            />
          </Form.Item>

          <Form.Item label="头条内容" required rules={[{ required: true, message: '请输入头条内容' }]}>
            <Input.TextArea
              rows={5}
              placeholder="请输入头条内容"
              value={headlineContent}
              onChange={e => setHeadlineContent(e.target.value)}
              maxLength={2000}
              showCount
            />
          </Form.Item>

          <Form.Item label="封面图" required>
            <div style={{ border: '1px dashed #d9d9d9', borderRadius: 8, padding: 16, textAlign: 'center', background: '#fafafa' }}>
              {coverUrl ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img src={coverUrl} alt="封面图" style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8, objectFit: 'contain' }} />
                  <Button
                    size="small" danger type="link"
                    style={{ position: 'absolute', top: -8, right: -8 }}
                    icon={<CloseCircleOutlined />}
                    onClick={() => setCoverUrl('')}
                  />
                </div>
              ) : (
                <Upload
                  listType="picture-card"
                  showUploadList={false}
                  beforeUpload={(file) => {
                    if (coverUrl) return false;
                    const reader = new FileReader();
                    reader.onload = (e) => setCoverUrl((e.target?.result as string) || '');
                    reader.readAsDataURL(file);
                    return false;
                  }}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>上传封面</div>
                  </div>
                </Upload>
              )}
              <div style={{ marginTop: 8, color: '#999', fontSize: 12 }}>支持 JPG/PNG 格式，建议尺寸 750×400，必传</div>
            </div>
          </Form.Item>

          <Form.Item label="内容图片（非必传）">
            <Upload
              listType="picture-card"
              fileList={contentImages.map((url, i) => ({
                uid: `-${i}`, name: `image-${i}.png`, status: 'done' as const, url,
              }))}
              beforeUpload={(file) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                  setContentImages(prev => [...prev, (e.target?.result as string) || '']);
                };
                reader.readAsDataURL(file);
                return false;
              }}
              onRemove={(file) => {
                setContentImages(prev => prev.filter((_, i) => `-${i}` !== file.uid));
              }}
            >
              {contentImages.length >= 5 ? null : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传图片</div>
                </div>
              )}
            </Upload>
            <div style={{ marginTop: 4, color: '#999', fontSize: 12 }}>支持 JPG/PNG 格式，最多5张</div>
          </Form.Item>

          <Form.Item label="发布方">
            <Input value="益寿巴渝官方" disabled style={{ width: 240 }} />
            <div style={{ marginTop: 4, color: '#999', fontSize: 12 }}>发布方固定为「益寿巴渝官方」</div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 举报管理 ────────────────────────────────────────────
const ReportPage: React.FC = () => {
  const [tab, setTab] = useState('content');
  const [statusFilter, setStatusFilter] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);

  const allReports = REPORTS.filter(r => r.type === tab);
  const filtered = allReports.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (keyword && !r.target.includes(keyword) && !r.reporter.includes(keyword) && !r.reason.includes(keyword)) return false;
    return true;
  });

  const pendingCount = allReports.filter(r => r.status === 'pending').length;
  const processedCount = allReports.filter(r => r.status === 'processed').length;

  const resetFilters = () => {
    setStatusFilter('all');
    setKeyword('');
    setDateRange(null);
  };

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '举报对象', dataIndex: 'target' },
    { title: '举报人', dataIndex: 'reporter' },
    { title: '举报原因', dataIndex: 'reason' },
    { title: '举报时间', dataIndex: 'time' },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={v==='pending'?'warning':'success'}>{v==='pending'?'待处理':'已处理'}</Tag> },
    { title: '操作', render: (_: any, row: any) => row.status==='pending' ? (
      <Space>
        <Popconfirm title="确认处理完成？"><Button size="small" style={{ color:'#52c41a', borderColor:'#52c41a' }}>通过</Button></Popconfirm>
        <Popconfirm title="确认驳回？"><Button size="small" danger>驳回</Button></Popconfirm>
      </Space>
    ) : <Text type="secondary">已处理</Text> },
  ];

  return (
    <div>
      <Title level={4} className="mb-4">举报管理</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="总举报数" value={allReports.length} prefix={<WarningOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="待处理" value={pendingCount} valueStyle={{ color: '#faad14' }} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="已处理" value={processedCount} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="处理率" value={allReports.length > 0 ? Math.round((processedCount / allReports.length) * 100) : 0} suffix="%" valueStyle={{ color: PRIMARY }} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={tab} onChange={setTab} style={{ padding: '0 16px' }}
          items={[
            { key: 'content', label: '内容举报' },
            { key: 'user', label: '用户举报' },
            { key: 'circle', label: '圈子举报' },
          ]}
        />
        <div style={{ padding: '0 16px 16px' }}>
          {/* 筛选条件 */}
          <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="pending">待处理</Select.Option>
              <Select.Option value="processed">已处理</Select.Option>
            </Select>
            <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} value={dateRange} onChange={setDateRange} style={{ width: 280 }} />
            <Input.Search placeholder="搜索举报对象/举报人/原因" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 240 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
            <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filtered.length} 条结果</span>
          </div>
          <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }} />
        </div>
      </Card>
    </div>
  );
};

// ─── 权限管理 ────────────────────────────────────────────
const PermissionPage: React.FC = () => {
  const [tab, setTab] = useState('role');
  const [permDrawer, setPermDrawer] = useState(false);
  const [accountModal, setAccountModal] = useState(false);
  const [roleModal, setRoleModal] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDesc, setNewRoleDesc] = useState('');
  const [selectedRole, setSelectedRole] = useState<any>(null);

  // 筛选条件
  const [roleFilter, setRoleFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [keyword, setKeyword] = useState('');

  const PERM_TREE = [
    { key: 'dashboard', title: '数据概览' },
    { key: 'user', title: '用户管理', children: [
      { key: 'user_view', title: '查看用户' },
      { key: 'user_ban', title: '封禁用户' },
    ]},
    { key: 'content', title: '内容审核' },
    { key: 'circle', title: '圈子管理' },
    { key: 'activity', title: '活动管理', children: [
      { key: 'activity_view', title: '查看活动' },
      { key: 'activity_edit', title: '编辑活动' },
    ]},
    { key: 'push', title: '消息推送' },
    { key: 'report', title: '举报管理' },
    { key: 'org', title: '组织管理' },
    { key: 'permission', title: '权限管理' },
  ];

  const roleCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '角色名称', dataIndex: 'roleName' },
    { title: '描述', dataIndex: 'desc' },
    { title: '账号数', dataIndex: 'accountCount' },
    { title: '操作', render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />}
          onClick={() => { setSelectedRole(row); setPermDrawer(true); }}>编辑权限</Button>
        <Popconfirm title="确认删除该角色？">
          <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  const accountCols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '账号', dataIndex: 'username' },
    { title: '所属企业', dataIndex: 'company' },
    { title: '角色', dataIndex: 'role', render: (v: string) => <Tag color="blue">{v}</Tag> },
    { title: '最后登录', dataIndex: 'lastLogin' },
    { title: '状态', dataIndex: 'status', render: (v: string) =>
      <Tag color={v==='active'?'success':'default'}>{v==='active'?'启用':'禁用'}</Tag> },
    { title: '操作', render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />}>编辑</Button>
        <Popconfirm title={row.status==='active'?'确认禁用？':'确认启用？'}>
          <Button size="small" danger={row.status==='active'}>
            {row.status==='active'?'禁用':'启用'}
          </Button>
        </Popconfirm>
      </Space>
    )},
  ];

  // 筛选逻辑
  const filteredAccounts = ACCOUNTS.filter(acc => {
    if (roleFilter.length > 0 && !roleFilter.includes(acc.role)) return false;
    if (statusFilter !== 'all' && acc.status !== statusFilter) return false;
    if (keyword && !acc.username.includes(keyword) && !acc.company.includes(keyword)) return false;
    return true;
  });

  const resetFilters = () => {
    setRoleFilter([]);
    setStatusFilter('all');
    setKeyword('');
  };

  // 统计数据
  const totalAccounts = ACCOUNTS.length;
  const activeAccounts = ACCOUNTS.filter(a => a.status === 'active').length;
  const totalRoles = ROLES.length;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Title level={4} style={{ margin: 0 }}>权限管理</Title>
        {tab==='role'
          ? <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => setRoleModal(true)}>新建角色</Button>
          : <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => setAccountModal(true)}>新建账号</Button>
        }
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="总账号数" value={totalAccounts} prefix={<UserOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="启用账号" value={activeAccounts} prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card className="kpi-card">
            <Statistic title="角色数量" value={totalRoles} prefix={<SafetyOutlined style={{ color: PRIMARY }} />} />
          </Card>
        </Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={tab} onChange={setTab} style={{ padding: '0 16px' }}
          items={[
            { key: 'role', label: '角色管理' },
            { key: 'account', label: '账号管理' },
          ]}
        />
        <div style={{ padding: '0 16px 16px' }}>
          {/* 账号管理筛选条件 */}
          {tab === 'account' && (
            <div style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Select mode="multiple" placeholder="角色筛选" value={roleFilter} onChange={setRoleFilter} style={{ width: 200 }} options={ROLES.map(r => ({ value: r.roleName, label: r.roleName }))} />
              <Select placeholder="状态筛选" value={statusFilter} onChange={setStatusFilter} style={{ width: 120 }}>
                <Select.Option value="all">全部状态</Select.Option>
                <Select.Option value="active">启用</Select.Option>
                <Select.Option value="inactive">禁用</Select.Option>
              </Select>
              <Input.Search placeholder="搜索账号/企业" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 200 }} allowClear />
              <Button icon={<ReloadOutlined />} onClick={resetFilters}>重置</Button>
              <span style={{ marginLeft: 'auto', color: '#999', fontSize: 14 }}>共 {filteredAccounts.length} 条结果</span>
            </div>
          )}
          {tab==='role'
            ? <Table dataSource={ROLES} columns={roleCols} rowKey="id" pagination={false} />
            : <Table dataSource={filteredAccounts} columns={accountCols} rowKey="id" pagination={{ pageSize: 10, showTotal: (t: number) => `共 ${t} 条` }} />
          }
        </div>
      </Card>
      <Drawer title={`编辑权限 — ${selectedRole?.roleName}`} open={permDrawer}
        onClose={() => setPermDrawer(false)} width={400}
        footer={<Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} block onClick={() => setPermDrawer(false)}>保存权限</Button>}>
        <Text type="secondary" className="mb-3 block">勾选该角色可访问的功能模块：</Text>
        <Tree checkable treeData={PERM_TREE} defaultExpandAll
          defaultCheckedKeys={selectedRole?.permissions ?? []} />
      </Drawer>
      <Modal title="新建角色" open={roleModal} onCancel={() => { setRoleModal(false); setNewRoleName(''); setNewRoleDesc(''); }} width={480}
        footer={<Space><Button onClick={() => { setRoleModal(false); setNewRoleName(''); setNewRoleDesc(''); }}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => {
            if (!newRoleName.trim()) return;
            message.success(`角色「${newRoleName}」创建成功`);
            setRoleModal(false); setNewRoleName(''); setNewRoleDesc('');
          }}>创建</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="角色名称" required>
            <Input placeholder="请输入角色名称" value={newRoleName} onChange={e => setNewRoleName(e.target.value)} maxLength={20} showCount />
          </Form.Item>
          <Form.Item label="角色描述">
            <Input.TextArea placeholder="请输入角色描述" value={newRoleDesc} onChange={e => setNewRoleDesc(e.target.value)} rows={3} maxLength={100} showCount />
          </Form.Item>
        </Form>
      </Modal>

      <Modal title="新建账号" open={accountModal} onCancel={() => setAccountModal(false)} width={480}
        footer={<Space><Button onClick={() => setAccountModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}>创建</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="账号"><Input placeholder="请输入登录账号" /></Form.Item>
          <Form.Item label="初始密码"><Input.Password placeholder="请输入初始密码" /></Form.Item>
          <Form.Item label="所属企业"><Input placeholder="请输入企业名称" /></Form.Item>
          <Form.Item label="分配角色">
            <Select placeholder="请选择角色" options={ROLES.map(r=>({ value: r.id, label: r.roleName }))} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 商品管理 ────────────────────────────────────────────
const ProductPage: React.FC = () => {
  const [tab, setTab] = useState('selling');
  const [keyword, setKeyword] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [deliveryFilter, setDeliveryFilter] = useState('all');
  const [memberFilter, setMemberFilter] = useState('all');
  const [dateRange, setDateRange] = useState<any>(null);
  const [stockRange, setStockRange] = useState<[number | null, number | null]>([null, null]);
  const [priceRange, setPriceRange] = useState<[number | null, number | null]>([null, null]);
  const [salesRange, setSalesRange] = useState<[number | null, number | null]>([null, null]);

  // 商品列表视图
  const statusLabels: Record<string, string> = { selling: '出售中', warehouse: '仓库中', soldout: '已售罄' };
  const statusColors: Record<string, string> = { selling: 'success', warehouse: 'warning', soldout: 'error' };

  // 按规格组合计算各规格不均匀库存（部分可为 0，总和 = total）
  const getProductSpecStocks = (productId: number, total: number, specId: number, basePrice: number): { combo: string; stock: number; points: number; price: number }[] => {
    const tpl = SPEC_TEMPLATES.find(s => s.id === specId);
    if (!tpl) return [];
    const combos: string[][] = [[]];
    tpl.specs.forEach(spec => {
      const n: string[][] = [];
      combos.forEach(c => spec.values.forEach(v => n.push([...c, v])));
      combos.length = 0; combos.push(...n);
    });
    if (combos.length === 0) return [];
    const weights = combos.map((_, i) => ((productId * 13 + i * 7) % 5) + 1);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const shares = weights.map(w => Math.floor(total * w / totalWeight));
    let remaining = total - shares.reduce((a, b) => a + b, 0);
    for (let i = shares.length - 1; i >= 0 && remaining > 0; i--) { shares[i]++; remaining--; }
    return combos.map((c, i) => ({
      combo: c.join(' / '),
      stock: shares[i],
      points: Math.floor(basePrice / 10) + ((productId + i) % 3) * 50,
      price: parseFloat((basePrice * (0.85 + ((productId * 3 + i * 11) % 20) / 100)).toFixed(2)),
    }));
  };

  // 状态归类：warehouse 原样；全部规格售罄 → soldout；否则 selling
  const matchTab = (p: any, targetTab: string) => {
    if (p.status === 'warehouse') return targetTab === 'warehouse';
    const specStocks = getProductSpecStocks(p.id, p.stock, p.specId, p.price);
    if (specStocks.length > 0) {
      const allSoldOut = specStocks.every(s => s.stock === 0);
      if (allSoldOut) return targetTab === 'soldout';
      return targetTab === 'selling';
    }
    // 无规格的商品按总量判断
    if (p.stock === 0) return targetTab === 'soldout';
    return targetTab === 'selling';
  };

  const filtered = PRODUCTS.filter(p => {
    if (!matchTab(p, tab)) return false;
    if (keyword && !p.name.includes(keyword) && !p.category.includes(keyword)) return false;
    if (typeFilter !== 'all' && p.productType !== typeFilter) return false;
    if (deliveryFilter !== 'all' && p.delivery !== deliveryFilter) return false;
    if (memberFilter === 'yes' && !p.memberOnly) return false;
    if (memberFilter === 'no' && p.memberOnly) return false;
    if (dateRange?.[0] && p.createTime < dateRange[0].format('YYYY-MM-DD')) return false;
    if (dateRange?.[1] && p.createTime > dateRange[1].format('YYYY-MM-DD')) return false;
    if (stockRange[0] !== null && p.stock < stockRange[0]) return false;
    if (stockRange[1] !== null && p.stock > stockRange[1]) return false;
    if (priceRange[0] !== null && p.price < priceRange[0]) return false;
    if (priceRange[1] !== null && p.price > priceRange[1]) return false;
    if (salesRange[0] !== null && p.sales < salesRange[0]) return false;
    if (salesRange[1] !== null && p.sales > salesRange[1]) return false;
    return true;
  });

  const stats = {
    total: PRODUCTS.length,
    selling: PRODUCTS.filter(p => matchTab(p, 'selling')).length,
    warehouse: PRODUCTS.filter(p => matchTab(p, 'warehouse')).length,
    soldout: PRODUCTS.filter(p => matchTab(p, 'soldout')).length,
  };

  const cols = [
    { title: '商品ID', dataIndex: 'id', width: 70 },
    { title: '商品图片', dataIndex: 'cover', width: 80, render: () => <div style={{ width: 48, height: 48, background: '#f5f5f5', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FileImageOutlined style={{ fontSize: 20, color: '#bbb' }} /></div> },
    { title: '商品名称', dataIndex: 'name', width: 180 },
    { title: '分类', dataIndex: 'category', width: 100, render: (v: string) => <Tag>{v}</Tag> },
    { title: '库存', dataIndex: 'stock', width: 130, render: (v: number, row: any) => {
      const specStocks = getProductSpecStocks(row.id, row.stock, row.specId, row.price);
      let tagLabel = '充足'; let tagColor: string = 'success';
      if (v === 0) { tagLabel = '售罄'; tagColor = 'error'; }
      else if (v < 20) { tagLabel = '不足'; tagColor = 'warning'; }
      else if (specStocks.length > 0) {
        if (specStocks.some(s => s.stock === 0)) { tagLabel = '规格售罄'; tagColor = 'error'; }
        else if (specStocks.some(s => s.stock < 25)) { tagLabel = '部分不足'; tagColor = 'warning'; }
      }
      return <span>{v} <Tag color={tagColor} style={{ fontSize: 11, lineHeight: '18px', padding: '0 4px', marginLeft: 4 }}>{tagLabel}</Tag></span>;
    } },
    { title: '销量', dataIndex: 'sales', width: 80 },
    { title: '状态', dataIndex: 'status', width: 90, render: (v: string, row: any) => {
      const eff = matchTab(row, 'warehouse') ? 'warehouse' : matchTab(row, 'soldout') ? 'soldout' : 'selling';
      return <Tag color={statusColors[eff]}>{statusLabels[eff]}</Tag>;
    } },
    { title: '创建时间', dataIndex: 'createTime', width: 110 },
    { title: '操作', width: 200, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setSelectedProduct(row); setCurrentStep(0); setDrawerOpen(true); }}>编辑</Button>
        {row.status === 'warehouse' ? (
          <Popconfirm title="确认上架该商品？" onConfirm={() => message.success('商品已上架')}>
            <Button size="small" type="text" style={{ color: '#52c41a' }}>上架</Button>
          </Popconfirm>
        ) : row.status === 'selling' ? (
          <Popconfirm title="确认下架该商品？" onConfirm={() => message.success('商品已下架')}>
            <Button size="small" type="text" style={{ color: '#faad14' }}>下架</Button>
          </Popconfirm>
        ) : (
          <Button size="small" type="text" style={{ color: '#52c41a' }} onClick={() => { setRestockProduct(row); setRestockStock(0); setRestockModal(true); }}>上架</Button>
        )}
        <Popconfirm title="确认删除该商品？" onConfirm={() => message.success('商品已删除')}>
          <Button size="small" type="text" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  // ── 添加/编辑商品 Drawer + 7步表单 ─────────────────────────
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [productForm] = Form.useForm();

  // 步骤2-规格相关状态
  const [productType, setProductType] = useState('physical');
  const [selectedSpecId, setSelectedSpecId] = useState<number | null>(null);
  const [specRows, setSpecRows] = useState<any[]>([]);
  const [specPriceData, setSpecPriceData] = useState<Record<string, any>>({});

  // 步骤4-物流
  const [shippingType, setShippingType] = useState<string>('express');
  const [freightMode, setFreightMode] = useState('fixed');

  // 步骤5-单规格会员价
  const [singleMemberPrice, setSingleMemberPrice] = useState('');
  const [singleMemberDiscount, setSingleMemberDiscount] = useState('');

  // 补货上架
  const [restockModal, setRestockModal] = useState(false);
  const [restockProduct, setRestockProduct] = useState<any>(null);
  const [restockStock, setRestockStock] = useState(0);

  // 快速添加规格弹窗
  const [quickSpecModal, setQuickSpecModal] = useState(false);
  const [quickSpecName, setQuickSpecName] = useState('');
  const [quickSpecs, setQuickSpecs] = useState<{ id: string; name: string; values: string[] }[]>([]);

  // 步骤6-限购
  const [limitBuy, setLimitBuy] = useState(false);
  const [limitMode, setLimitMode] = useState('once');

  const PRICE_COMPARE_FIELDS = [
    { key: 'jdPrice', label: '京东价', bg: '#FFF1F0', color: '#E1251B' },
    { key: 'taobaoPrice', label: '淘宝价', bg: '#FFF0E6', color: '#FF4200' },
    { key: 'pddPrice', label: '拼多多价', bg: '#FFF4F0', color: '#E02E24' },
    { key: 'marketPrice', label: '市场价', bg: '#F0F5FF', color: '#1677FF' },
    { key: 'offlinePrice', label: '门店价', bg: '#F6FFED', color: '#52C41A' },
  ];

  const stepItems = [
    { title: '基础信息' },
    { title: '规格库存' },
    { title: '商品详情' },
    { title: '其他设置' },
  ];

  const thStyle: React.CSSProperties = { padding: '8px 10px', textAlign: 'left', fontWeight: 600, borderBottom: '1px solid #f0f0f0', whiteSpace: 'nowrap' };
  const tdStyle: React.CSSProperties = { padding: '6px 10px', borderBottom: '1px solid #f5f5f5' };

  // 规格模板变化时，构建规格行和价格表
  const handleSpecChange = (specId: any) => {
    setSelectedSpecId(specId);
    if (!specId) { setSpecRows([]); setSpecPriceData({}); return; }
    const tpl = SPEC_TEMPLATES.find(s => s.id === specId);
    if (!tpl) { setSpecRows([]); setSpecPriceData({}); return; }
    // 生成笛卡尔积
    const combos: string[][] = [[]];
    tpl.specs.forEach(spec => {
      const newCombos: string[][] = [];
      combos.forEach(c => spec.values.forEach(v => newCombos.push([...c, v])));
      combos.length = 0; combos.push(...newCombos);
    });
    setSpecRows(combos);
    const data: Record<string, any> = {};
    combos.forEach((c, i) => {
      // 模拟售价和成本价数据
      const mockPrice = (79 + i * 30 + Math.floor(Math.random() * 50)).toFixed(2);
      const mockCost = (Math.round((parseFloat(mockPrice) * 0.55 + Math.random() * 10) * 100) / 100).toFixed(2);
      data[c.join(' / ')] = { points: '0', price: mockPrice, cost: mockCost, stock: '', weight: '', volume: '', memberPrice: '', memberDiscount: '' };
    });
    setSpecPriceData(data);
  };

  // 步骤4 运费模板弹窗（占位）
  const [freightTemplateModal, setFreightTemplateModal] = useState(false);

  const renderStepContent = () => {
    switch (currentStep) {
      // ── 步骤1: 基础信息 ──
      case 0: return (
        <div style={{ maxWidth: 700 }}>
          <Form.Item label="商品类型" name="productType" rules={[{ required: true }]}>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { value: 'physical', title: '普通商品', desc: '物流发货' },
                { value: 'card', title: '卡密/网盘', desc: '自动发货' },
                { value: 'coupon', title: '优惠券', desc: '自动发货' },
                { value: 'virtual', title: '虚拟商品', desc: '虚拟发货' },
              ].map(opt => {
                const selected = productType === opt.value;
                return (
                  <div key={opt.value}
                    onClick={() => setProductType(opt.value)}
                    style={{
                      position: 'relative', cursor: 'pointer', width: 170, height: 68, padding: '10px 14px',
                      border: `2px solid ${selected ? PRIMARY : '#e8e8e8'}`,
                      borderRadius: 8, background: selected ? '#fff7f2' : '#fafafa',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 600, color: selected ? PRIMARY : '#333', marginBottom: 4 }}>{opt.title}</div>
                    <div style={{ fontSize: 11, color: '#999' }}>（{opt.desc}）</div>
                    {selected && (
                      <div style={{
                        position: 'absolute', right: 0, bottom: 0, width: 0, height: 0,
                        borderBottom: `20px solid ${PRIMARY}`,
                        borderLeft: '20px solid transparent',
                      }} />
                    )}
                    {selected && (
                      <CheckCircleOutlined style={{ position: 'absolute', right: 3, bottom: 3, color: '#fff', fontSize: 12 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </Form.Item>
          <Form.Item label="商品名称" name="name" rules={[{ required: true, message: '请输入商品名称' }]}>
            <Input placeholder="请输入商品名称，最长60字" maxLength={60} showCount />
          </Form.Item>
          <Form.Item label="商品轮播图" extra="建议尺寸：800×800，可拖拽改变顺序，默认首张为主图，最多上传10张 · 轮播图或视频二选一填写">
            <Upload listType="picture-card" maxCount={10} multiple>
              <PlusOutlined /><div>上传图片</div>
            </Upload>
          </Form.Item>
          <Form.Item label="添加视频" extra="轮播图或视频二选一填写">
            <Upload maxCount={1} accept="video/*">
              <Button icon={<VideoCameraOutlined />}>上传视频</Button>
            </Upload>
          </Form.Item>
          <Form.Item label="商品简介" name="brief" rules={[{ required: true, message: '请输入商品简介' }]} help="列表页展示用，最长 140 字">
            <Input.TextArea rows={3} maxLength={140} showCount placeholder="一句话介绍商品亮点" />
          </Form.Item>
          <Form.Item label="服务保障" name="guarantees" rules={[{ required: true, message: '请选择服务保障' }]} help="从已开启的商品保障中选择">
            <Checkbox.Group options={GUARANTEES.filter(g => g.enabled).map(g => ({ label: g.name, value: g.id }))} />
          </Form.Item>
          <Form.Item label="备注" name="remark" help="内部备注，不展示给用户">
            <Input.TextArea rows={2} placeholder="运营备注" />
          </Form.Item>
        </div>
      );

      // ── 步骤2: 规格库存 ──
      case 1: return (
        <div style={{ maxWidth: 700 }}>
          <Form.Item label="规格模板" required rules={[{ required: true, message: '请选择规格模板' }]} help="选择规格模板后自动生成库存表">
            <div className="flex gap-2 items-center">
              <Select placeholder="请选择规格模板" value={selectedSpecId} onChange={handleSpecChange}
                options={SPEC_TEMPLATES.map(s => ({ value: s.id, label: s.name }))} style={{ width: 260 }} />
              <Button icon={<PlusOutlined />} onClick={() => { setQuickSpecName(''); setQuickSpecs([]); setQuickSpecModal(true); }}>添加规格</Button>
            </div>
          </Form.Item>

          {specRows.length > 0 && (
            <Card title="多规格库存设置" size="small" style={{ marginBottom: 16 }}>
              <div style={{ overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: '#fafafa' }}>
                      <th style={thStyle}>规格组合</th>
                      <th style={thStyle}>积分 + 现金</th>
                      <th style={thStyle}>成本价(¥)</th>
                      <th style={thStyle}>库存</th>
                      <th style={thStyle}>重量(KG)</th>
                      <th style={thStyle}>体积(m³)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specRows.map((combo, idx) => {
                      const key = combo.join(' / ');
                      const d = specPriceData[key] || {};
                      return (
                        <tr key={idx}>
                          <td style={tdStyle}>{key}</td>
                          <td style={tdStyle}>
                            <div className="flex items-center gap-1">
                              <Input size="small" style={{ width: 70 }} placeholder="0" value={d.points || '0'} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, points: e.target.value } })} suffix="积分" />
                              <span style={{ color: '#999', fontSize: 12 }}>+</span>
                              <Input size="small" style={{ width: 90 }} placeholder="0.00" value={d.price} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, price: e.target.value } })} suffix="元" />
                            </div>
                          </td>
                          <td style={tdStyle}><Input size="small" style={{ width: 90 }} placeholder="0.00" value={d.cost} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, cost: e.target.value } })} /></td>
                          <td style={tdStyle}><Input size="small" style={{ width: 70 }} placeholder="0" value={d.stock} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, stock: e.target.value } })} /></td>
                          <td style={tdStyle}><Input size="small" style={{ width: 70 }} placeholder="0" value={d.weight} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, weight: e.target.value } })} /></td>
                          <td style={tdStyle}><Input size="small" style={{ width: 90 }} placeholder="0.000" value={d.volume} onChange={e => setSpecPriceData({ ...specPriceData, [key]: { ...d, volume: e.target.value } })} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      );

      // ── 步骤3: 商品详情 ──
      case 2: return (
        <div style={{ maxWidth: 700 }}>
          <Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>上传商品详情图片，建议宽度 800px，最多上传 20 张</Text>
          <Upload listType="picture-card" maxCount={20} multiple>
            <PlusOutlined /><div>上传图片</div>
          </Upload>
        </div>
      );

      // ── 步骤4: 其他设置（比价配置）──
      case 3: return (
        <div style={{ maxWidth: 600 }}>
          <div style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 14, fontWeight: 600, color: '#333' }}>比价配置</Text>
            <Text type="secondary" style={{ display: 'block', fontSize: 12, marginTop: 4 }}>填写各平台参考价格，前端展示时用于比价标注</Text>
          </div>
          <div className="flex flex-col gap-3">
            {PRICE_COMPARE_FIELDS.map(field => (
              <div key={field.key} className="flex items-center gap-3">
                <span className="rounded-full px-3 py-1 flex-shrink-0" style={{ minWidth: 80, textAlign: 'center', fontSize: 13, fontWeight: 500, background: field.bg, color: field.color }}>
                  {field.label}
                </span>
                <Form.Item name={field.key} style={{ marginBottom: 0, flex: 1 }}>
                  <InputNumber style={{ width: '100%' }} min={0} precision={2} placeholder="输入价格" addonAfter="元" />
                </Form.Item>
              </div>
            ))}
          </div>
        </div>
      );

      default: return null;
    }
  };

  // 重置所有状态
  const handleReset = () => {
    productForm.resetFields();
    setCurrentStep(0);
    setProductType('physical');
    setSelectedSpecId(null);
    setSpecRows([]);
    setSpecPriceData({});
    setShippingType('express');
    setFreightMode('fixed');
    setLimitBuy(false);
    setLimitMode('once');
    setSingleMemberPrice('');
    setSingleMemberDiscount('');
    setQuickSpecModal(false);
    setQuickSpecName('');
    setQuickSpecs([]);
    setRestockModal(false);
    setRestockStock(0);
  };

  // 底部操作按钮
  const footerActions = (
    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
      <Space>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
        <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }}
          onClick={() => { message.success(selectedProduct ? '商品已更新' : '商品已进入仓库，请在仓库中进行上架'); setDrawerOpen(false); }}>
          保存
        </Button>
      </Space>
    </div>
  );

  // 打开 Drawer
  const openAddDrawer = () => {
    setSelectedProduct(null);
    setCurrentStep(0);
    setProductType('physical');
    setSelectedSpecId(null);
    setSpecRows([]);
    setSpecPriceData({});
    setShippingType('express');
    setFreightMode('fixed');
    setLimitBuy(false);
    setLimitMode('once');
    productForm.resetFields();
    setDrawerOpen(true);
  };

  return (
    <div>
      <Title level={4} className="mb-4">商品管理</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="商品总数" value={stats.total} prefix={<ShoppingOutlined style={{ color: PRIMARY }} />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="出售中" value={stats.selling} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="仓库中" value={stats.warehouse} valueStyle={{ color: '#faad14' }} prefix={<StopOutlined />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="已售罄" value={stats.soldout} valueStyle={{ color: '#ff4d4f' }} prefix={<WarningOutlined />} /></Card></Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={tab} onChange={setTab} style={{ padding: '0 16px' }}
          items={[
            { key: 'selling', label: `出售中 (${stats.selling})` },
            { key: 'warehouse', label: `仓库中 (${stats.warehouse})` },
            { key: 'soldout', label: `已售罄 (${stats.soldout})` },
          ]} />
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-2">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>商品名称</Text><Input placeholder="搜索商品名称/分类" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 180 }} allowClear /></span>
          </div>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>添加时间</Text><DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始', '结束']} style={{ width: 220 }} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>库存</Text><InputNumber placeholder="min" value={stockRange[0]} onChange={v => setStockRange([v, stockRange[1]])} style={{ width: 75 }} /> <Text type="secondary">~</Text> <InputNumber placeholder="max" value={stockRange[1]} onChange={v => setStockRange([stockRange[0], v])} style={{ width: 75 }} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>价格</Text><InputNumber placeholder="¥min" value={priceRange[0]} onChange={v => setPriceRange([v, priceRange[1]])} style={{ width: 80 }} /> <Text type="secondary">~</Text> <InputNumber placeholder="¥max" value={priceRange[1]} onChange={v => setPriceRange([priceRange[0], v])} style={{ width: 80 }} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>销量</Text><InputNumber placeholder="min" value={salesRange[0]} onChange={v => setSalesRange([v, salesRange[1]])} style={{ width: 75 }} /> <Text type="secondary">~</Text> <InputNumber placeholder="max" value={salesRange[1]} onChange={v => setSalesRange([salesRange[0], v])} style={{ width: 75 }} /></span>
            <Button icon={<ReloadOutlined />} onClick={() => { setKeyword(''); setTypeFilter('all'); setDeliveryFilter('all'); setMemberFilter('all'); setDateRange(null); setStockRange([null, null]); setPriceRange([null, null]); setSalesRange([null, null]); }}>重置</Button>
            <Button type="primary" icon={<PlusOutlined />} style={{ marginLeft: 'auto', background: PRIMARY, borderColor: PRIMARY }} onClick={openAddDrawer}>添加商品</Button>
            <span style={{ color: '#999', whiteSpace: 'nowrap' }}>共 <Text strong>{filtered.length}</Text> 条</span>
          </div>
        </div>
        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle"
          rowSelection={{ selectedRowKeys: selectedRowKeys, onChange: setSelectedRowKeys }}
          expandable={{
            expandedRowRender: (row: any) => {
              const specStocks = getProductSpecStocks(row.id, row.stock, row.specId, row.price);
              if (specStocks.length === 0) return <Text type="secondary" style={{ padding: '8px 16px', display: 'block' }}>该商品未设置规格</Text>;
              return (
                <div style={{ padding: '8px 16px', background: '#fafafa' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #e8e8e8' }}>
                        <th style={{ padding: '6px 12px', textAlign: 'left', fontWeight: 600, color: '#666', fontSize: 12 }}>规格组合</th>
                        <th style={{ padding: '6px 12px', textAlign: 'left', fontWeight: 600, color: '#666', fontSize: 12 }}>积分 + 现金</th>
                        <th style={{ padding: '6px 12px', textAlign: 'left', fontWeight: 600, color: '#666', fontSize: 12 }}>库存</th>
                        <th style={{ padding: '6px 12px', textAlign: 'left', fontWeight: 600, color: '#666', fontSize: 12 }}>状态</th>
                      </tr>
                    </thead>
                    <tbody>
                      {specStocks.map((s, idx) => {
                        let specLabel = '充足'; let specColor = 'success';
                        if (s.stock === 0) { specLabel = '售罄'; specColor = 'error'; }
                        else if (s.stock < 25) { specLabel = '不足'; specColor = 'warning'; }
                        return (
                          <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
                            <td style={{ padding: '6px 12px' }}>{s.combo}</td>
                            <td style={{ padding: '6px 12px' }}>
                              <span style={{ color: '#1A1A1A' }}>{s.points}积分</span>
                              <span style={{ color: '#999', margin: '0 4px' }}>+</span>
                              <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{s.price.toFixed(2)}</span>
                            </td>
                            <td style={{ padding: '6px 12px', color: s.stock === 0 ? '#ff4d4f' : s.stock < 25 ? '#faad14' : '#333', fontWeight: s.stock < 25 ? 600 : 400 }}>{s.stock}</td>
                            <td style={{ padding: '6px 12px' }}>
                              <Tag color={specColor} style={{ fontSize: 11, lineHeight: '18px', padding: '0 6px' }}>{specLabel}</Tag>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            },
          }} />
      </Card>

      {/* 7步添加商品 Drawer */}
      <Drawer title={selectedProduct ? '编辑商品' : '添加商品'} open={drawerOpen} onClose={() => setDrawerOpen(false)} width={860}
        footer={footerActions} destroyOnClose>
        <Steps current={currentStep} onChange={setCurrentStep} size="small" items={stepItems} style={{ marginBottom: 8, cursor: 'pointer' }} />
        <div style={{ marginBottom: 24, fontSize: 12, color: '#999' }}>点击步骤标题可自由切换，各步骤独立配置，随时可保存</div>
        <Form form={productForm} layout="vertical">
          {renderStepContent()}
        </Form>
      </Drawer>

      {/* 补货上架 Modal */}
      <Modal title="补货上架" open={restockModal} onCancel={() => setRestockModal(false)} width={420}
        okText="上架" cancelText="取消" onOk={() => { message.success(`已补充 ${restockStock} 件库存并上架`); setRestockModal(false); }}>
        <Form layout="vertical">
          {restockProduct && (
            <Card size="small" className="mb-3" style={{ background: '#fafafa' }}>
              <div className="mb-1"><Text type="secondary">商品名称：</Text><Text strong>{restockProduct.name}</Text></div>
              <div><Text type="secondary">当前库存：</Text><Text style={{ color: '#ff4d4f', fontWeight: 600 }}>{restockProduct.stock}</Text></div>
            </Card>
          )}
          <Form.Item label="补货数量" required>
            <InputNumber style={{ width: '100%' }} min={1} placeholder="请输入补货数量" value={restockStock} onChange={v => setRestockStock(v || 0)} />
          </Form.Item>
        </Form>
      </Modal>

      {/* 快速添加规格 Modal */}
      <Modal title="添加商品规格" open={quickSpecModal} onCancel={() => setQuickSpecModal(false)} width={700}
        footer={<Space><Button onClick={() => setQuickSpecModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { message.success('规格模板已添加'); setQuickSpecModal(false); }}
          >确定</Button></Space>}>
        <Form layout="vertical">
          <Form.Item label="规格模板名称" required>
            <Input placeholder="如：鞋子、衣服" value={quickSpecName} onChange={e => setQuickSpecName(e.target.value)} />
          </Form.Item>
          {quickSpecs.map((spec, idx) => (
            <div key={spec.id} style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 8, border: '1px solid #f0f0f0' }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontWeight: 600, color: PRIMARY, fontSize: 15 }}>规格 {idx + 1}</span>
                <Button size="small" type="text" danger icon={<MinusCircleOutlined />}
                  onClick={() => setQuickSpecs(quickSpecs.filter(s => s.id !== spec.id))}>删除此规格</Button>
              </div>
              <Form.Item label="规格名称" style={{ marginBottom: 12 }}>
                <Input placeholder="如：颜色、尺码" value={spec.name}
                  onChange={e => setQuickSpecs(quickSpecs.map(s => s.id === spec.id ? { ...s, name: e.target.value } : s))} style={{ width: 200 }} />
              </Form.Item>
              <Form.Item label="规格值" style={{ marginBottom: 4 }}>
                <div className="flex gap-2 flex-wrap items-center">
                  {spec.values.map((val, vi) => (
                    <Tag key={vi} closable onClose={() => setQuickSpecs(quickSpecs.map(s => s.id === spec.id ? { ...s, values: s.values.filter((_: any, i: number) => i !== vi) } : s))}
                      style={{ marginBottom: 4, padding: '2px 8px', fontSize: 13 }}>
                      <Input size="small" value={val}
                        onChange={e => setQuickSpecs(quickSpecs.map(s => s.id === spec.id ? { ...s, values: s.values.map((v: string, i: number) => i === vi ? e.target.value : v) } : s))}
                        style={{ width: 80, border: 'none', padding: 0, background: 'transparent' }} placeholder="输入值" />
                    </Tag>
                  ))}
                  <Button size="small" type="dashed" icon={<PlusOutlined />}
                    onClick={() => setQuickSpecs(quickSpecs.map(s => s.id === spec.id ? { ...s, values: [...s.values, ''] } : s))}>添加规格值</Button>
                </div>
              </Form.Item>
            </div>
          ))}
          <Button type="dashed" block icon={<PlusOutlined />}
            onClick={() => setQuickSpecs([...quickSpecs, { id: String(Date.now()), name: '', values: [] }])}>
            添加新规格
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 商品规格 ────────────────────────────────────────────
const ProductSpecPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [specModal, setSpecModal] = useState(false);
  const [selectedSpec, setSelectedSpec] = useState<any>(null);
  const [specForm] = Form.useForm();

  // 规格模板中的动态规格列表
  const [draftSpecs, setDraftSpecs] = useState<{ id: string; name: string; values: string[] }[]>([]);

  const filtered = SPEC_TEMPLATES.filter(s => {
    if (keyword && !s.name.includes(keyword)) return false;
    return true;
  });

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '模板名称', dataIndex: 'name', width: 100, render: (v: string) => <Text strong>{v}</Text> },
    { title: '规格名称', dataIndex: 'specs', render: (specs: any[]) => specs.map((s: any) => s.name).join('，') },
    { title: '商品属性', dataIndex: 'specs', render: (specs: any[]) => specs.map((s: any) => s.values.join('/')).join('；') },
    { title: '操作', width: 150, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => {
          setSelectedSpec(row);
          setDraftSpecs(row.specs.map((s: any, i: number) => ({ id: String(Date.now() + i), name: s.name, values: [...s.values] })));
          specForm.setFieldsValue({ name: row.name });
          setSpecModal(true);
        }}>编辑</Button>
        <Popconfirm title="确认删除该规格模板？" onConfirm={() => message.success('规格模板已删除')}>
          <Button size="small" type="text" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  const addSpec = () => {
    setDraftSpecs([...draftSpecs, { id: String(Date.now()), name: '', values: [] }]);
  };

  const removeSpec = (id: string) => {
    setDraftSpecs(draftSpecs.filter(s => s.id !== id));
  };

  const updateSpecName = (id: string, name: string) => {
    setDraftSpecs(draftSpecs.map(s => s.id === id ? { ...s, name } : s));
  };

  const addSpecValue = (specId: string) => {
    setDraftSpecs(draftSpecs.map(s => s.id === specId ? { ...s, values: [...s.values, ''] } : s));
  };

  const updateSpecValue = (specId: string, index: number, val: string) => {
    setDraftSpecs(draftSpecs.map(s => {
      if (s.id !== specId) return s;
      const newVals = [...s.values];
      newVals[index] = val;
      return { ...s, values: newVals };
    }));
  };

  const removeSpecValue = (specId: string, index: number) => {
    setDraftSpecs(draftSpecs.map(s => {
      if (s.id !== specId) return s;
      return { ...s, values: s.values.filter((_: any, i: number) => i !== index) };
    }));
  };

  return (
    <div>
      <Title level={4} className="mb-4">商品规格</Title>

      <Card className="page-card" style={{ padding: 0 }}>
        {/* 搜索 + 操作栏 */}
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <Input.Search placeholder="搜索规格名称" value={keyword} onChange={e => setKeyword(e.target.value)} onSearch={setKeyword} style={{ width: 240 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => setKeyword('')}>重置</Button>
            <Button type="primary" icon={<PlusOutlined />} style={{ marginLeft: 'auto', background: PRIMARY, borderColor: PRIMARY }}
              onClick={() => { setSelectedSpec(null); setDraftSpecs([]); specForm.resetFields(); setSpecModal(true); }}>添加商品规格</Button>
            <span style={{ color: '#999' }}>共 <Text strong>{filtered.length}</Text> 条</span>
          </div>
        </div>

        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle"
          rowSelection={{ selectedRowKeys: selectedRowKeys, onChange: setSelectedRowKeys }} />
      </Card>

      {/* 新增/编辑规格模板 Modal */}
      <Modal title={selectedSpec ? '编辑规格模板' : '添加商品规格'} open={specModal} onCancel={() => setSpecModal(false)} width={700}
        footer={<Space><Button onClick={() => setSpecModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { message.success(selectedSpec ? '规格模板已更新' : '规格模板已添加'); setSpecModal(false); }}
          >确定</Button></Space>}>
        <Form form={specForm} layout="vertical">
          <Form.Item label="规格模板名称" name="name" rules={[{ required: true, message: '请输入模板名称' }]}>
            <Input placeholder="如：鞋子、衣服" />
          </Form.Item>

          {/* 动态规格栏 */}
          {draftSpecs.map((spec, idx) => (
            <div key={spec.id} style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 8, border: '1px solid #f0f0f0' }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontWeight: 600, color: PRIMARY, fontSize: 15 }}>规格 {idx + 1}</span>
                <Button size="small" type="text" danger icon={<MinusCircleOutlined />} onClick={() => removeSpec(spec.id)}>删除此规格</Button>
              </div>
              <Form.Item label="规格名称" style={{ marginBottom: 12 }}>
                <Input placeholder="如：颜色、尺码" value={spec.name} onChange={e => updateSpecName(spec.id, e.target.value)} style={{ width: 200 }} />
              </Form.Item>
              <Form.Item label="规格值" style={{ marginBottom: 4 }}>
                <div className="flex gap-2 flex-wrap items-center">
                  {spec.values.map((val, vi) => (
                    <Tag key={vi} closable onClose={() => removeSpecValue(spec.id, vi)} style={{ marginBottom: 4, padding: '2px 8px', fontSize: 13 }}>
                      <Input size="small" value={val} onChange={e => updateSpecValue(spec.id, vi, e.target.value)}
                        style={{ width: 80, border: 'none', padding: 0, background: 'transparent' }}
                        placeholder="输入值" />
                    </Tag>
                  ))}
                  <Button size="small" type="dashed" icon={<PlusOutlined />} onClick={() => addSpecValue(spec.id)}>添加规格值</Button>
                </div>
              </Form.Item>
            </div>
          ))}

          <Button type="dashed" block icon={<PlusOutlined />} onClick={addSpec} style={{ marginBottom: 16 }}>
            添加新规格
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 商品保障 ────────────────────────────────────────────
const ProductGuaranteePage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [guaranteeModal, setGuaranteeModal] = useState(false);
  const [selectedGuarantee, setSelectedGuarantee] = useState<any>(null);
  const [gForm] = Form.useForm();
  const [localGuarantees, setLocalGuarantees] = useState(GUARANTEES);

  const filtered = localGuarantees.filter(g => {
    if (keyword && !g.name.includes(keyword)) return false;
    return true;
  });

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '保障图标', dataIndex: 'icon', width: 80, render: () => <div style={{ width: 36, height: 36, borderRadius: 6, background: '#fff7e6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><SafetyOutlined style={{ color: PRIMARY, fontSize: 18 }} /></div> },
    { title: '保障名称', dataIndex: 'name', width: 160, render: (v: string) => <Text strong>{v}</Text> },
    { title: '保障内容', dataIndex: 'content', ellipsis: true },
    { title: '排序', dataIndex: 'sort', width: 70 },
    { title: '状态', dataIndex: 'enabled', width: 80, render: (v: boolean, row: any) => <Switch checked={v} checkedChildren="开启" unCheckedChildren="关闭"
      onChange={() => setLocalGuarantees(localGuarantees.map(g => g.id === row.id ? { ...g, enabled: !g.enabled } : g))} /> },
    { title: '操作', width: 150, render: (_: any, row: any) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setSelectedGuarantee(row); gForm.setFieldsValue(row); setGuaranteeModal(true); }}>编辑</Button>
        <Popconfirm title="确认删除该保障？" onConfirm={() => message.success('保障已删除')}>
          <Button size="small" type="text" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">商品保障</Title>

      <Card className="page-card" style={{ padding: 0 }}>
        {/* 搜索 + 操作栏 */}
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <Input.Search placeholder="搜索保障名称" value={keyword} onChange={e => setKeyword(e.target.value)} onSearch={setKeyword} style={{ width: 240 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => setKeyword('')}>重置</Button>
            <Button type="primary" icon={<PlusOutlined />} style={{ marginLeft: 'auto', background: PRIMARY, borderColor: PRIMARY }}
              onClick={() => { setSelectedGuarantee(null); gForm.resetFields(); setGuaranteeModal(true); }}>添加保障</Button>
            <span style={{ color: '#999' }}>共 <Text strong>{filtered.length}</Text> 条</span>
          </div>
        </div>

        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle"
          rowSelection={{ selectedRowKeys: selectedRowKeys, onChange: setSelectedRowKeys }} />
      </Card>

      {/* 新增/编辑保障 Modal */}
      <Modal title={selectedGuarantee ? '编辑保障' : '添加保障'} open={guaranteeModal} onCancel={() => setGuaranteeModal(false)} width={600}
        footer={<Space><Button onClick={() => setGuaranteeModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }}
            onClick={() => { message.success(selectedGuarantee ? '保障已更新' : '保障已添加'); setGuaranteeModal(false); }}
          >确定</Button></Space>}>
        <Form form={gForm} layout="vertical">
          <Form.Item label="保障名称" name="name" rules={[{ required: true, message: '请输入保障名称' }]}>
            <Input placeholder="如：正品保障、7天无理由退换" />
          </Form.Item>
          <Form.Item label="保障内容" name="content" rules={[{ required: true, message: '请输入保障内容' }]}>
            <Input.TextArea rows={3} placeholder="请输入保障详细描述" />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="排序" name="sort"><InputNumber style={{ width: '100%' }} min={0} placeholder="数字越小越靠前" /></Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="是否显示" name="enabled" valuePropName="checked">
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="保障图标"><Upload listType="picture-card" maxCount={1}><PlusOutlined /><div>上传</div></Upload></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 商品评论 ────────────────────────────────────────────
const ProductReviewPage: React.FC = () => {
  const [productKeyword, setProductKeyword] = useState('');
  const [userKeyword, setUserKeyword] = useState('');
  const [replyFilter, setReplyFilter] = useState('all');
  const [reviewDateRange, setReviewDateRange] = useState<any>(null);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [auditFilter, setAuditFilter] = useState('all');
  const [reviewDetailModal, setReviewDetailModal] = useState(false);
  const [replyModal, setReplyModal] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [localReviews, setLocalReviews] = useState(REVIEWS);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [batchModal, setBatchModal] = useState(false);
  const [batchAction, setBatchAction] = useState<'approved' | 'rejected'>('approved');
  const [selfReviewModal, setSelfReviewModal] = useState(false);
  const [selfForm] = Form.useForm();

  const auditColors: Record<string, string> = { pending: 'warning', approved: 'success', rejected: 'error' };
  const auditLabels: Record<string, string> = { pending: '未审核', approved: '已通过', rejected: '已驳回' };

  const filtered = localReviews.filter(r => {
    if (auditFilter !== 'all' && r.auditStatus !== auditFilter) return false;
    if (ratingFilter && (r.serviceRating !== ratingFilter && r.productRating !== ratingFilter)) return false;
    if (productKeyword && !r.productName.includes(productKeyword)) return false;
    if (userKeyword && !r.userName.includes(userKeyword)) return false;
    if (replyFilter === 'replied' && (!r.reply || r.reply === '')) return false;
    if (replyFilter === 'unreplied' && r.reply && r.reply !== '') return false;
    if (reviewDateRange?.[0] && r.time < reviewDateRange[0].format('YYYY-MM-DD')) return false;
    if (reviewDateRange?.[1] && r.time > reviewDateRange[1].format('YYYY-MM-DD')) return false;
    return true;
  });

  const stats = {
    total: localReviews.length,
    pending: localReviews.filter(r => r.auditStatus === 'pending').length,
    approved: localReviews.filter(r => r.auditStatus === 'approved').length,
    rejected: localReviews.filter(r => r.auditStatus === 'rejected').length,
  };

  const starText = (v: number) => <Text style={{ color: '#faad14', fontWeight: 600 }}>{v}星</Text>;

  const cols = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '商品', dataIndex: 'productName', width: 140, render: (v: string) => <div className="flex items-center gap-2"><div style={{ width: 32, height: 32, background: '#f5f5f5', borderRadius: 4, flexShrink: 0 }} />{v}</div> },
    { title: '规格', dataIndex: 'spec', width: 80, render: (v: string) => <Tag>{v}</Tag> },
    { title: '用户名称', dataIndex: 'userName', width: 80 },
    { title: '服务评分', dataIndex: 'serviceRating', width: 80, render: starText },
    { title: '商品评分', dataIndex: 'productRating', width: 80, render: starText },
    { title: '评价内容', dataIndex: 'content', ellipsis: true, width: 180 },
    { title: '评价时间', dataIndex: 'time', width: 150 },
    { title: '审核状态', dataIndex: 'auditStatus', width: 80, render: (v: string) => <Tag color={auditColors[v]}>{auditLabels[v]}</Tag> },
    { title: '操作', width: 220, render: (_: any, row: any) => (
      <Space size={4}>
        {row.auditStatus === 'pending' && (
          <>
            <Popconfirm title="确认通过该评论？" onConfirm={() => setLocalReviews(localReviews.map(r => r.id === row.id ? { ...r, auditStatus: 'approved' } : r))}>
              <Button size="small" type="link" style={{ color: '#52c41a', padding: '0 4px' }}>通过</Button>
            </Popconfirm>
            <Popconfirm title="确认驳回该评论？" onConfirm={() => setLocalReviews(localReviews.map(r => r.id === row.id ? { ...r, auditStatus: 'rejected' } : r))}>
              <Button size="small" type="link" danger style={{ padding: '0 4px' }}>驳回</Button>
            </Popconfirm>
          </>
        )}
        {row.auditStatus === 'approved' && (
          <Button size="small" type="link" style={{ padding: '0 4px' }} onClick={() => { setSelectedReview(row); setReplyContent(row.reply || ''); setReplyModal(true); }}>
            回复{row.reply ? '(已)' : ''}
          </Button>
        )}
        <Popconfirm title="确认删除该评论？" onConfirm={() => { setLocalReviews(localReviews.filter(r => r.id !== row.id)); message.success('评论已删除'); }}>
          <Button size="small" type="link" danger style={{ padding: '0 4px' }}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">商品评论</Title>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-4">
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="评论总数" value={stats.total} prefix={<CommentOutlined style={{ color: PRIMARY }} />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="未审核" value={stats.pending} valueStyle={{ color: '#faad14' }} prefix={<ClockCircleOutlined />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="已通过" value={stats.approved} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="已驳回" value={stats.rejected} valueStyle={{ color: '#ff4d4f' }} prefix={<CloseCircleOutlined />} /></Card></Col>
      </Row>

      <Card className="page-card" style={{ padding: 0 }}>
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-2">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>商品信息</Text><Input placeholder="搜索商品名称" value={productKeyword} onChange={e => setProductKeyword(e.target.value)} style={{ width: 170 }} allowClear /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>用户信息</Text><Input placeholder="搜索用户名称" value={userKeyword} onChange={e => setUserKeyword(e.target.value)} style={{ width: 170 }} allowClear /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>评价状态</Text>
              <Select value={replyFilter} onChange={setReplyFilter} style={{ width: 90 }}>
                <Select.Option value="all">全部</Select.Option>
                <Select.Option value="replied">已回复</Select.Option>
                <Select.Option value="unreplied">未回复</Select.Option>
              </Select></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>评论时间</Text><DatePicker.RangePicker value={reviewDateRange} onChange={setReviewDateRange} placeholder={['开始', '结束']} style={{ width: 220 }} /></span>
          </div>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>审核状态</Text>
              <Select value={auditFilter} onChange={setAuditFilter} style={{ width: 90 }}>
                <Select.Option value="all">全部</Select.Option>
                <Select.Option value="pending">未审核</Select.Option>
                <Select.Option value="approved">已通过</Select.Option>
                <Select.Option value="rejected">已驳回</Select.Option>
              </Select></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>评分</Text>
              <Select value={ratingFilter} onChange={setRatingFilter} style={{ width: 80 }} allowClear placeholder="全部">
                <Select.Option value={5}>5星</Select.Option>
                <Select.Option value={4}>4星</Select.Option>
                <Select.Option value={3}>3星</Select.Option>
                <Select.Option value={2}>2星</Select.Option>
                <Select.Option value={1}>1星</Select.Option>
              </Select></span>
            <Button icon={<ReloadOutlined />} onClick={() => { setProductKeyword(''); setUserKeyword(''); setReplyFilter('all'); setReviewDateRange(null); setRatingFilter(null); setAuditFilter('all'); setSelectedRowKeys([]); }}>重置</Button>
            <Button disabled={selectedRowKeys.length === 0} onClick={() => { if (selectedRowKeys.length === 0) { message.warning('请先勾选要审核的评论'); return; } setBatchAction('approved'); setBatchModal(true); }}>批量审核</Button>
            <Button type="primary" icon={<PlusOutlined />} style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { selfForm.resetFields(); setSelfReviewModal(true); }}>添加自评</Button>
            <span style={{ marginLeft: 'auto', color: '#999' }}>共 <Text strong>{filtered.length}</Text> 条{selectedRowKeys.length > 0 && <span>，已选 <Text strong style={{ color: PRIMARY }}>{selectedRowKeys.length}</Text> 条</span>}</span>
          </div>
        </div>
        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle"
          rowSelection={{ selectedRowKeys: selectedRowKeys, onChange: setSelectedRowKeys }} />
      </Card>

      {/* 回复 Modal */}
      <Modal title="回复评论" open={replyModal} onCancel={() => setReplyModal(false)} width={520}
        footer={<Space><Button onClick={() => setReplyModal(false)}>取消</Button>
          <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => {
            setLocalReviews(localReviews.map(r => r.id === selectedReview.id ? { ...r, reply: replyContent } : r));
            message.success('回复成功'); setReplyModal(false);
          }}>提交回复</Button></Space>}>
        {selectedReview && (
          <div>
            <Card size="small" className="mb-3" style={{ background: '#fafafa' }}>
              <div className="mb-2"><Text strong>{selectedReview.userName}</Text><Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>{selectedReview.time}</Text></div>
              <Text>{selectedReview.content}</Text>
            </Card>
            <Form.Item label="回复内容">
              <Input.TextArea rows={4} placeholder="请输入回复内容" value={replyContent} onChange={e => setReplyContent(e.target.value)} />
            </Form.Item>
          </div>
        )}
      </Modal>

      {/* 批量审核 Modal */}
      <Modal title="审核批量设置" open={batchModal} onCancel={() => setBatchModal(false)} width={520} okText="确定" cancelText="取消"
        onOk={() => {
          setLocalReviews(localReviews.map(r => selectedRowKeys.includes(r.id) ? { ...r, auditStatus: batchAction } : r));
          message.success(`已${batchAction === 'approved' ? '通过' : '拒绝'} ${selectedRowKeys.length} 条评论`);
          setSelectedRowKeys([]); setBatchModal(false);
        }}>
        <div style={{ padding: '20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Text>批量设置：</Text>
            <Radio.Group value={batchAction} onChange={e => setBatchAction(e.target.value)}>
              <Radio value="approved">通过</Radio>
              <Radio value="rejected">拒绝</Radio>
            </Radio.Group>
          </div>
          <Text type="secondary" style={{ fontSize: 12 }}>将对已选择的 {selectedRowKeys.length} 条评论进行{batchAction === 'approved' ? '通过' : '拒绝'}操作</Text>
        </div>
      </Modal>

      {/* 添加自评 Modal */}
      <Modal title="添加自评" open={selfReviewModal} onCancel={() => setSelfReviewModal(false)} width={520} okText="确定" cancelText="取消"
        onOk={() => {
          selfForm.validateFields().then(values => {
            const newReview = {
              id: Date.now(), productId: 1, productName: values.productName || '自评商品',
              spec: values.spec || '默认', userName: values.userName, avatar: '',
              serviceRating: values.serviceRating || 5, productRating: values.productRating || 5,
              content: values.content, time: dayjs().format('YYYY-MM-DD HH:mm'),
              auditStatus: 'approved', status: 'show', reply: '',
            };
            setLocalReviews([newReview, ...localReviews]);
            message.success('自评已添加'); setSelfReviewModal(false);
          });
        }}>
        <Form form={selfForm} layout="vertical">
          <Form.Item label="商品" name="productName" rules={[{ required: true, message: '请选择商品' }]}>
            <Select showSearch placeholder="请选择商品" options={PRODUCTS.map(p => ({ value: p.name, label: p.name }))} />
          </Form.Item>
          <Form.Item label="用户头像" name="avatar">
            <Upload listType="picture-card" maxCount={1} showUploadList={false}><UserOutlined /></Upload>
          </Form.Item>
          <Form.Item label="用户名称" name="userName" rules={[{ required: true, message: '请输入用户名称' }]}>
            <Input placeholder="请输入用户名称" maxLength={20} />
          </Form.Item>
          <Form.Item label="评价文字" name="content" rules={[{ required: true, message: '请输入评价文字' }]}>
            <Input.TextArea rows={4} placeholder="请输入评价文字" maxLength={200} showCount />
          </Form.Item>
          <Form.Item label="商品分数" name="productRating" initialValue={5} rules={[{ required: true }]}>
            <Rate />
          </Form.Item>
          <Form.Item label="服务分数" name="serviceRating" initialValue={5} rules={[{ required: true }]}>
            <Rate />
          </Form.Item>
          <Form.Item label="评价图片" name="images">
            <Upload listType="picture-card" maxCount={9}><PlusOutlined /></Upload>
          </Form.Item>
          <Form.Item label="评价时间" name="time" initialValue={dayjs()}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 订单统计 ────────────────────────────────────────────
const OrderStatsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState<any>([dayjs('2026-06-15'), dayjs('2026-07-14')]);
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartInst, setChartInst] = useState<any>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const inst = echarts.init(chartRef.current);
    setChartInst(inst);
    return () => { inst.dispose(); };
  }, []);

  useEffect(() => {
    if (!chartInst) return;
    const days: string[] = [];
    const orderAmount: number[] = [];
    const orderCount: number[] = [];
    const refundAmount: number[] = [];
    const refundCount: number[] = [];
    const start = dayjs('2026-06-15');
    for (let i = 0; i < 30; i++) {
      const d = start.add(i, 'day');
      days.push(d.format('MM-DD'));
      const seed = (i * 7 + 13) % 30;
      orderAmount.push(10000 + Math.floor(Math.abs(Math.sin(seed)) * 90000));
      orderCount.push(2 + Math.floor(Math.abs(Math.cos(seed)) * 20));
      refundAmount.push(i % 5 === 0 ? Math.floor(Math.abs(Math.sin(seed * 2)) * 5000) : 0);
      refundCount.push(i % 5 === 0 ? 1 : 0);
    }
    chartInst.setOption({
      tooltip: { trigger: 'axis' },
      legend: { data: ['订单金额', '订单量', '退款金额', '退款订单量'], right: 10, top: 0 },
      grid: { left: 50, right: 20, top: 40, bottom: 30 },
      xAxis: { type: 'category', boundaryGap: false, data: days },
      yAxis: { type: 'value' },
      series: [
        { name: '订单金额', type: 'line', smooth: true, data: orderAmount, itemStyle: { color: '#5470c6' }, areaStyle: { color: 'rgba(84,112,198,0.15)' } },
        { name: '订单量', type: 'line', smooth: true, data: orderCount, itemStyle: { color: '#91cc75' } },
        { name: '退款金额', type: 'line', smooth: true, data: refundAmount, itemStyle: { color: '#ee6666' } },
        { name: '退款订单量', type: 'line', smooth: true, data: refundCount, itemStyle: { color: '#fac858' } },
      ],
    });
    const onResize = () => chartInst.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [chartInst]);

  return (
    <div>
      <Title level={4} className="mb-4">订单统计</Title>
      <Card className="page-card" style={{ padding: '16px 24px', marginBottom: 16 }}>
        <div className="flex items-center gap-3">
          <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>时间选择</Text><DatePicker.RangePicker value={dateRange} onChange={setDateRange} /></span>
        </div>
      </Card>
      <Row gutter={16} className="mb-4">
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="订单量" value={188} prefix={<FileTextOutlined style={{ color: '#1890ff' }} />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="订单销售额" value={422515.17} prefix="¥" precision={2} valueStyle={{ color: '#fa8c16' }} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="退款订单数" value={0} prefix={<RollbackOutlined style={{ color: '#52c41a' }} />} /></Card></Col>
        <Col span={6}><Card className="kpi-card" size="small"><Statistic title="退款金额" value={0} prefix="¥" precision={2} precisionStyle={{ color: '#f5222d' }} /></Card></Col>
      </Row>
      <Card title="营业趋势" className="page-card">
        <div ref={chartRef} style={{ width: '100%', height: 360 }} />
      </Card>
    </div>
  );
};

// ─── 订单管理 ────────────────────────────────────────────
const orderStatusMap: Record<string, { label: string; color: string }> = {
  pending_payment: { label: '待支付', color: 'warning' },
  pending_ship: { label: '待发货', color: 'processing' },
  pending_receive: { label: '待收货', color: 'cyan' },
  completed: { label: '已完成', color: 'success' },
};

// ─── 订单物流信息（与手机端订单详情保持一致）──────────────
const ORDER_EXPRESS = { company: '顺丰速运', no: 'SF1234567890' };

const ORDER_LOGISTICS_STEPS = [
  {
    status: '已签收',
    time: '2026-04-28 14:20',
    desc: '[重庆市,渝中区]快件已签收，签收人凭取货码签收。如有疑问请联系站点电话：18800097769，可关注“顺丰速运”官方微信公众号获取实时物流信息',
  },
  {
    status: '派件中',
    time: '2026-04-28 09:54',
    desc: '[重庆市,渝中区]快件已暂存至解放碑街道菜鸟驿站，如有取件码问题或找不到包裹等问题，请联系快递员【13330611122】，投诉电话【023-6127086】',
  },
  {
    status: '运输中',
    time: '2026-04-27 08:32',
    desc: '[重庆市,渝中区]快件已到达重庆分拨中心，【物流问题无需找商家或平台，请致电（023-6127086）更快解决】',
  },
  {
    status: '已揽件',
    time: '2026-04-26 10:30',
    desc: '[重庆市,渝中区]顺丰速运已揽收快件，快递员（李杰/13330611122），可关注“顺丰速运”官方微信公众号获取实时物流信息',
  },
];



const OrderListPage: React.FC = () => {
  const [tab, setTab] = useState('all');
  const [orderTypeFilter, setOrderTypeFilter] = useState('全部订单');
  const [payMethodFilter, setPayMethodFilter] = useState('全部');
  const [dateRange, setDateRange] = useState<any>(null);
  const [searchType, setSearchType] = useState('全部');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [detailOrder, setDetailOrder] = useState<any>(null);
  const [detailDrawer, setDetailDrawer] = useState(false);
  const [detailTab, setDetailTab] = useState('info');
  const [shipModal, setShipModal] = useState(false);
  const [shipOrder, setShipOrder] = useState<any>(null);
  const [shipForm] = Form.useForm();
  const [refundModal, setRefundModal] = useState(false);
  const [refundOrder, setRefundOrder] = useState<any>(null);
  const [refundForm] = Form.useForm();
  const [refundStatuses, setRefundStatuses] = useState<Record<string, string>>({});
  const [refundReasons, setRefundReasons] = useState<Record<string, string>>({
    cp599938024893054978: '地址填写错误，需要重新下单',
    cp599938024893054980: '不想要了',
  });
  const [refundSources, setRefundSources] = useState<Record<string, 'user' | 'admin'>>({});

  const searchTypeMap: Record<string, (o: any, k: string) => boolean> = {
    '全部': () => true,
    '订单号': (o, k) => o.id.includes(k),
    'UID': (o, k) => String(o.userId).includes(k),
    '用户姓名': (o, k) => o.userName.includes(k),
    '用户电话': (o, k) => o.userPhone.includes(k),
    '商品名': (o, k) => o.productName.includes(k),
  };

  const filtered = ORDERS.filter(o => {
    if (tab !== 'all' && o.status !== tab) return false;
    if (orderTypeFilter !== '全部订单' && o.type !== orderTypeFilter) return false;
    if (payMethodFilter !== '全部' && o.payMethod !== payMethodFilter) return false;
    if (dateRange?.[0] && o.payTime < dateRange[0].format('YYYY-MM-DD HH:mm:ss')) return false;
    if (dateRange?.[1] && o.payTime > dateRange[1].format('YYYY-MM-DD HH:mm:ss')) return false;
    if (searchKeyword) {
      const match = searchTypeMap[searchType];
      if (match && !match(o, searchKeyword)) return false;
    }
    return true;
  });

  const counts = {
    all: ORDERS.length,
    pending_payment: ORDERS.filter(o => o.status === 'pending_payment').length,
    pending_ship: ORDERS.filter(o => o.status === 'pending_ship').length,
    pending_receive: ORDERS.filter(o => o.status === 'pending_receive').length,
    completed: ORDERS.filter(o => o.status === 'completed').length,
  };

  const cols = [
    { title: '订单号 | 类型', dataIndex: 'id', width: 220, render: (_: any, row: any) => (
      <div>
        <div style={{ color: '#1890ff', fontWeight: 500 }}>{row.id}</div>
        <div style={{ fontSize: 12, color: '#999', marginTop: 2 }}>{row.type}</div>
      </div>
    ) },
    { title: '商品信息', dataIndex: 'productName', width: 220, render: (_: any, row: any) => (
      <div className="flex items-center gap-2">
        <div style={{ width: 40, height: 40, background: '#f5f5f5', borderRadius: 4, flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 13 }}>{row.productName}</div>
          <div style={{ fontSize: 12, color: '#999' }}>规格：{row.productSpec} × {row.productQty}</div>
        </div>
      </div>
    ) },
    { title: '用户信息', dataIndex: 'userName', width: 150, render: (_: any, row: any) => (
      <div>
        <div>{row.userName}</div>
        <div style={{ fontSize: 12, color: '#999' }}>{row.userPhone}</div>
      </div>
    ) },
    { title: '商品总价', dataIndex: 'productTotal', width: 100, render: (v: number) => <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{v.toFixed(2)}</span> },
    { title: '实际支付', dataIndex: 'payAmount', width: 100, render: (v: number, row: any) => (
      row.status === 'pending_payment' ? <Text type="secondary">未支付</Text> : <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{v.toFixed(2)}</span>
    ) },
    { title: '支付方式', dataIndex: 'payMethod', width: 100, render: (v: string) => v || <Text type="secondary">-</Text> },
    { title: '支付时间', dataIndex: 'payTime', width: 160, render: (v: string) => v || <Text type="secondary">-</Text> },
    { title: '订单状态', dataIndex: 'status', width: 120, render: (v: string, row: any) => (
      <div>
        <div><Tag color={orderStatusMap[v]?.color}>{orderStatusMap[v]?.label}</Tag></div>
        {refundStatuses[row.id] && (
          <div>
            <Tag color={refundStatuses[row.id] === '已退款' ? 'success' : 'error'}>
              {refundStatuses[row.id]}
            </Tag>
          </div>
        )}
      </div>
    ) },
    { title: '操作', width: 120, render: (_: any, row: any) => (
      <Space size={4}>
        <Button size="small" type="link" onClick={() => { setDetailOrder(row); setDetailDrawer(true); }}>详情</Button>
        {row.status === 'pending_payment' && (
          <Button size="small" type="link" style={{ color: '#52c41a' }} onClick={() => {
            Modal.confirm({
              title: '提示', icon: <ExclamationCircleFilled style={{ color: '#faad14' }} />,
              content: '确定将该订单标记为已支付吗?', okText: '确定', cancelText: '取消',
              onOk: () => { message.success('订单已标记为已支付'); },
            });
          }}>确认收款</Button>
        )}
        {row.status === 'pending_ship' && (
          <Button size="small" type="link" style={{ color: PRIMARY }} onClick={() => {
            setShipOrder(row); shipForm.resetFields(); setShipModal(true);
          }}>发货</Button>
        )}
        {row.status !== 'pending_payment' && !refundStatuses[row.id] && (
          <Button size="small" type="link" danger onClick={() => {
            setRefundOrder(row);
            refundForm.setFieldsValue({ orderId: row.id, refundAmount: row.payAmount });
            setRefundModal(true);
          }}>退款</Button>
        )}
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={4} className="mb-4">订单管理</Title>
      <Card className="page-card" style={{ padding: 0 }}>
        <Tabs activeKey={tab} onChange={setTab} style={{ padding: '0 16px' }}
          items={[
            { key: 'all', label: `全部 (${counts.all})` },
            { key: 'pending_payment', label: `待支付 (${counts.pending_payment})` },
            { key: 'pending_ship', label: `待发货 (${counts.pending_ship})` },
            { key: 'pending_receive', label: `待收货 (${counts.pending_receive})` },
            { key: 'completed', label: `已完成 (${counts.completed})` },
          ]} />
        <div style={{ padding: '16px 16px 0' }}>
          {/* 第一行：搜索条件 */}
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>订单类型</Text>
              <Select value={orderTypeFilter} onChange={setOrderTypeFilter} style={{ width: 130 }} options={[
                { value: '全部订单', label: '全部订单' },
                { value: '普通订单', label: '普通订单' },
                { value: '虚拟订单', label: '虚拟订单' },
                { value: '预售订单', label: '预售订单' },
              ]} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>支付方式</Text>
              <Select value={payMethodFilter} onChange={setPayMethodFilter} style={{ width: 110 }} options={[
                { value: '全部', label: '全部' },
                { value: '微信支付', label: '微信支付' },
                { value: '支付宝', label: '支付宝' },
                { value: '余额支付', label: '余额支付' },
              ]} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>创建时间</Text>
              <DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始日期', '结束日期']} style={{ width: 240 }} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>订单搜索</Text>
              <Select value={searchType} onChange={setSearchType} style={{ width: 110 }} options={[
                { value: '全部', label: '全部' }, { value: '订单号', label: '订单号' },
                { value: 'UID', label: 'UID' }, { value: '用户姓名', label: '用户姓名' },
                { value: '用户电话', label: '用户电话' }, { value: '商品名', label: '商品名' },
              ]} />
              <Input placeholder="请输入" value={searchKeyword} onChange={e => setSearchKeyword(e.target.value)} style={{ width: 160, marginLeft: 6 }} allowClear />
            </span>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { /* trigger filter */ }}>查询</Button>
            <Button icon={<ReloadOutlined />} onClick={() => {
              setOrderTypeFilter('全部订单'); setPayMethodFilter('全部'); setDateRange(null); setSearchType('全部'); setSearchKeyword('');
            }}>重置</Button>
          </div>
          {/* 第二行：统计信息 */}
          <div className="flex gap-2 items-center flex-wrap mb-3">
            <span style={{ marginLeft: 'auto', color: '#999' }}>共 <Text strong>{filtered.length}</Text> 条</span>
          </div>
        </div>
        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle" />
      </Card>

      {/* 订单详情 Drawer */}
      <Drawer title="订单详情" open={detailDrawer} onClose={() => setDetailDrawer(false)} width={780} placement="right">
        {detailOrder && (
          <div>
            {/* 顶部订单概要 */}
            <div className="flex items-center gap-3 mb-4">
              <div style={{ width: 48, height: 48, borderRadius: 6, background: '#1a3a8a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileTextOutlined style={{ color: '#fff', fontSize: 24 }} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{detailOrder.type}</div>
                <div style={{ fontSize: 12, color: '#999', marginTop: 2 }}>订单号：{detailOrder.id}</div>
              </div>
            </div>

            {/* 4 列概要 */}
            <div style={{ background: '#fafafa', padding: '16px 20px', borderRadius: 6, marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={6}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>订单状态</div>
                  <div>
                    <span>{orderStatusMap[detailOrder.status]?.label}</span>
                    {refundStatuses[detailOrder.id] && <Tag color="error" style={{ marginLeft: 6, fontSize: 12 }}>{refundStatuses[detailOrder.id]}</Tag>}
                  </div>
                </Col>
                <Col span={6}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>实际支付</div>
                  <div style={{ color: PRIMARY, fontWeight: 600 }}>¥{detailOrder.payAmount.toFixed(2)}</div>
                </Col>
                <Col span={6}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>支付方式</div>
                  <div>{detailOrder.payMethod}</div>
                </Col>
                <Col span={6}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>支付时间</div>
                  <div>{detailOrder.payTime}</div>
                </Col>
              </Row>
            </div>

            <Tabs activeKey={detailTab} onChange={setDetailTab}
              items={[
                {
                  key: 'info', label: '订单信息',
                  children: (
                    <div>
                      {/* 用户信息 */}
                      <div className="mb-4">
                        <div style={{ borderLeft: '3px solid #1a3a8a', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>用户信息</div>
                        <Row gutter={[16, 8]}>
                          <Col span={12}><Text type="secondary">用户名称：</Text><Text strong>{detailOrder.userName}</Text></Col>
                          <Col span={12}><Text type="secondary">绑定电话：</Text><Text>{detailOrder.userPhone}</Text></Col>
                        </Row>
                      </div>
                      {/* 收货信息 */}
                      <div className="mb-4">
                        <div style={{ borderLeft: '3px solid #1a3a8a', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>收货信息</div>
                        <Row gutter={[16, 8]}>
                          <Col span={8}><Text type="secondary">收货人：</Text><Text>{detailOrder.receiverName}</Text></Col>
                          <Col span={8}><Text type="secondary">收货电话：</Text><Text>{detailOrder.receiverPhone}</Text></Col>
                          <Col span={8}><Text type="secondary">收货地址：</Text><Text>{detailOrder.receiverAddress}</Text></Col>
                        </Row>
                      </div>
                      {/* 订单信息 */}
                      <div className="mb-4">
                        <div style={{ borderLeft: '3px solid #1a3a8a', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>订单信息</div>
                        <Row gutter={[16, 8]}>
                          <Col span={8}><Text type="secondary">创建时间：</Text><Text>{detailOrder.createTime}</Text></Col>
                          <Col span={8}><Text type="secondary">商品总数：</Text><Text>{detailOrder.productQty}</Text></Col>
                          <Col span={8}><Text type="secondary">商品总价：</Text><Text>¥{detailOrder.productTotal.toFixed(2)}</Text></Col>
                          <Col span={8}><Text type="secondary">实际支付：</Text><Text strong style={{ color: PRIMARY }}>¥{detailOrder.payAmount.toFixed(2)}</Text></Col>
                        </Row>
                      </div>
                      {/* 买家留言 */}
                      <div className="mb-4">
                        <div style={{ borderLeft: '3px solid #1a3a8a', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>买家留言</div>
                        <div style={{ padding: '8px 12px', background: '#fafafa', borderRadius: 4, minHeight: 32 }}>{detailOrder.buyerMessage || '-'}</div>
                      </div>
                      {/* 物流信息 - 树状轨迹，最新状态在最上方，与手机端保持一致 */}
                      <div className="mb-4">
                        <div style={{ borderLeft: '3px solid #1a3a8a', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>物流信息</div>
                        {['pending_receive', 'pending_review', 'completed'].includes(detailOrder.status) ? (
                          <>
                            <Row gutter={[16, 8]} style={{ marginBottom: 12 }}>
                              <Col span={12}><Text type="secondary">物流公司：</Text><Text>{ORDER_EXPRESS.company}</Text></Col>
                              <Col span={12}><Text type="secondary">物流单号：</Text><Text>{ORDER_EXPRESS.no}</Text></Col>
                            </Row>
                            <div style={{ paddingLeft: 4 }}>
                              <Timeline
                                items={ORDER_LOGISTICS_STEPS.map((step, idx) => ({
                                  dot: (
                                    <span
                                      style={{
                                        display: 'inline-block',
                                        width: 8,
                                        height: 8,
                                        borderRadius: '50%',
                                        background: idx === 0 ? '#FF4D4F' : '#FFC2C2',
                                        boxShadow: idx === 0 ? '0 0 0 3px rgba(255,77,79,0.12)' : 'none',
                                        marginTop: 6,
                                      }}
                                    />
                                  ),
                                  children: (
                                    <div style={{ marginTop: -2 }}>
                                      <div className="flex items-baseline gap-2 flex-wrap">
                                        <span style={{ fontSize: 13, fontWeight: 700, color: idx === 0 ? '#FF4D4F' : 'rgba(0,0,0,0.88)' }}>{step.status}</span>
                                        <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>{step.time}</span>
                                      </div>
                                      <div style={{ fontSize: 12, color: idx === 0 ? 'rgba(0,0,0,0.75)' : 'rgba(0,0,0,0.45)', lineHeight: 1.7, marginTop: 4 }}>{step.desc}</div>
                                    </div>
                                  ),
                                }))}
                              />
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center" style={{ padding: '24px 0 20px', background: '#fafafa', borderRadius: 6 }}>
                            <ShoppingOutlined style={{ fontSize: 26, color: '#d9d9d9' }} />
                            <div style={{ fontSize: 12, color: '#bbb', marginTop: 8 }}>
                              {detailOrder.status === 'pending_payment' ? '订单待支付，暂无物流信息' : '订单待发货，暂无物流信息'}
                            </div>
                          </div>
                        )}
                      </div>
                      {/* 退款原因 */}
                      {refundStatuses[detailOrder.id] && (
                        <div className="mb-4">
                          <div style={{ borderLeft: '3px solid #ff4d4f', paddingLeft: 8, fontWeight: 600, marginBottom: 12 }}>退款信息</div>
                          <Row gutter={[16, 8]}>
                            <Col span={12}><Text type="secondary">退款状态：</Text><Tag color={refundStatuses[detailOrder.id] === '已退款' ? 'success' : 'error'}>{refundStatuses[detailOrder.id]}</Tag></Col>
                            <Col span={12}><Text type="secondary">退款原因：</Text><Text>{refundReasons[detailOrder.id] || '-'}</Text></Col>
                          </Row>
                        </div>
                      )}
                    </div>
                  ),
                },
                {
                  key: 'product', label: '商品信息',
                  children: (
                    <Table
                      dataSource={detailOrder.products}
                      pagination={false}
                      size="small"
                      rowKey="name"
                      columns={[
                        { title: '商品图', width: 60, render: () => <div style={{ width: 40, height: 40, background: '#f5f5f5', borderRadius: 4 }} /> },
                        { title: '商品名称', dataIndex: 'name' },
                        { title: '规格', dataIndex: 'spec', width: 120 },
                        { title: '数量', dataIndex: 'qty', width: 80 },
                        { title: '单价', dataIndex: 'price', width: 100, render: (v: number) => `¥${v.toFixed(2)}` },
                        { title: '小计', width: 100, render: (_: any, r: any) => <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{(r.qty * r.price).toFixed(2)}</span> },
                      ]}
                    />
                  ),
                },
                {
                  key: 'log', label: '订单记录',
                  children: (
                    <Timeline items={(() => {
                      const items: any[] = [
                        { color: 'green', children: <div><Text type="secondary">{detailOrder.createTime}</Text><br /><Text>用户提交订单</Text></div> },
                      ];
                      if (detailOrder.status !== 'pending_payment') {
                        items.push({ color: 'blue', children: <div><Text type="secondary">{detailOrder.payTime}</Text><br /><Text>支付成功（{detailOrder.payMethod}）</Text></div> });
                        items.push({ color: 'gray', children: <div><Text type="secondary">2026-07-14 10:30:00</Text><br /><Text>商家接单</Text></div> });
                      }
                      if (detailOrder.status === 'completed') items.push({ color: 'green', children: <div><Text type="secondary">2026-07-15 12:00:00</Text><br /><Text>用户确认收货</Text></div> });
                      if (refundStatuses[detailOrder.id]) {
                        const reason = refundReasons[detailOrder.id] || '';
                        const source = refundSources[detailOrder.id];
                        const label = source === 'admin' ? `后台操作退款：${reason}` : `用户申请退款：${reason}`;
                        items.push({ color: 'red', children: <div><Text type="secondary">{dayjs().format('YYYY-MM-DD HH:mm:ss')}</Text><br /><Text style={{ color: '#ff4d4f' }}>{label}</Text></div> });
                      }
                      return items;
                    })()} />
                  ),
                },
              ]} />
          </div>
        )}
      </Drawer>

      {/* 发货 Modal */}
      <Modal title="订单发货" open={shipModal} onCancel={() => setShipModal(false)} width={520} okText="确认发货" cancelText="取消"
        onOk={() => { shipForm.validateFields().then(() => { message.success('发货成功'); setShipModal(false); }); }}>
        {shipOrder && (
          <div>
            <div style={{ background: '#f6ffed', padding: '12px 16px', borderRadius: 6, marginBottom: 20 }}>
              <div style={{ color: '#389e0d', fontSize: 13, marginBottom: 4 }}>收货人：<span style={{ color: '#333' }}>{shipOrder.receiverName}</span></div>
              <div style={{ color: '#389e0d', fontSize: 13, marginBottom: 4 }}>电话：<span style={{ color: '#333' }}>{shipOrder.receiverPhone}</span></div>
              <div style={{ color: '#389e0d', fontSize: 13 }}>地址：<span style={{ color: '#333' }}>{shipOrder.receiverAddress}</span></div>
            </div>
            <Form form={shipForm} layout="vertical">
              <Form.Item label="快递公司" name="expressCompany" rules={[{ required: true, message: '请选择快递公司' }]}>
                <Select placeholder="请选择快递公司" style={{ width: '100%' }} options={[
                  { value: '顺丰', label: '顺丰' }, { value: '中通', label: '中通' },
                  { value: '圆通', label: '圆通' }, { value: '韵达', label: '韵达' },
                  { value: '申通', label: '申通' }, { value: '邮政', label: '邮政' },
                ]} />
              </Form.Item>
              <Form.Item label="快递单号" name="trackingNo" rules={[{ required: true, message: '请输入快递单号' }]}>
                <Input placeholder="请输入快递单号" />
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>

      {/* 订单退款 Modal */}
      <Modal title="订单退款" open={refundModal} onCancel={() => setRefundModal(false)} width={480} okText="提交" cancelText="取消"
        onOk={() => {
          refundForm.validateFields().then(values => {
            const resultStatus = values.refundResult || '已退款';
            setRefundStatuses({ ...refundStatuses, [refundOrder.id]: resultStatus });
            setRefundReasons({ ...refundReasons, [refundOrder.id]: values.refundReason });
            setRefundSources({ ...refundSources, [refundOrder.id]: 'admin' });
            message.success(resultStatus === '已退款' ? '同意退款成功' : '已拒绝退款');
            setRefundModal(false);
          });
        }}>
        <Form form={refundForm} layout="horizontal" labelCol={{ span: 5 }} style={{ marginTop: 20 }}>
          <Form.Item label="订单号" name="orderId" rules={[{ required: true }]}>
            <Input disabled style={{ color: '#1890ff' }} />
          </Form.Item>
          <Form.Item label="退款金额" name="refundAmount" rules={[{ required: true, message: '请输入退款金额' }]}>
            <Input disabled />
          </Form.Item>
          <Form.Item label="退款原因" name="refundReason" rules={[{ required: true, message: '请输入退款原因' }]}>
            <Input.TextArea rows={3} placeholder="请输入退款原因" />
          </Form.Item>
          <Form.Item label="退款结果" name="refundResult" rules={[{ required: true, message: '请选择退款结果' }]} initialValue="已退款">
            <Radio.Group>
              <Radio value="已退款">同意退款</Radio>
              <Radio value="退款失败">拒绝退款</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// ─── 收银订单 ────────────────────────────────────────────
const CashierOrderPage: React.FC = () => {
  const [orderIdKeyword, setOrderIdKeyword] = useState('');
  const [userNameKeyword, setUserNameKeyword] = useState('');
  const [dateRange, setDateRange] = useState<any>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const filtered = CASHIER_ORDERS.filter(o => {
    if (orderIdKeyword && !o.id.includes(orderIdKeyword)) return false;
    if (userNameKeyword && !o.userName.includes(userNameKeyword)) return false;
    if (dateRange?.[0] && o.payTime < dateRange[0].format('YYYY-MM-DD HH:mm')) return false;
    if (dateRange?.[1] && o.payTime > dateRange[1].format('YYYY-MM-DD HH:mm')) return false;
    return true;
  });

  const cols = [
    { title: '订单号', dataIndex: 'id', width: 180 },
    { title: '用户信息', dataIndex: 'userName', width: 120 },
    { title: '商品价格', dataIndex: 'productPrice', width: 100, render: (v: number) => <span>¥{v.toFixed(2)}</span> },
    { title: '实际支付', dataIndex: 'payAmount', width: 100, render: (v: number) => <span style={{ color: PRIMARY, fontWeight: 600 }}>¥{v.toFixed(2)}</span> },
    { title: '优惠价格', dataIndex: 'discount', width: 100, render: (v: number) => <span style={{ color: v > 0 ? '#52c41a' : '#999' }}>¥{v.toFixed(2)}</span> },
    { title: '支付时间', dataIndex: 'payTime', width: 180 },
  ];

  return (
    <div>
      <Title level={4} className="mb-4">收银订单</Title>
      <Card className="page-card" style={{ padding: 0 }}>
        <div style={{ padding: '16px 16px 0' }}>
          <div className="flex gap-3 items-center flex-wrap mb-3">
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>创建时间</Text><DatePicker.RangePicker value={dateRange} onChange={setDateRange} placeholder={['开始日期', '结束日期']} style={{ width: 260 }} /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>订单号</Text><Input placeholder="请输入订单号" value={orderIdKeyword} onChange={e => setOrderIdKeyword(e.target.value)} style={{ width: 200 }} allowClear /></span>
            <span><Text type="secondary" style={{ fontSize: 12, marginRight: 4 }}>用户名</Text><Input placeholder="请输入用户名" value={userNameKeyword} onChange={e => setUserNameKeyword(e.target.value)} style={{ width: 200 }} allowClear /></span>
            <Button type="primary" style={{ background: PRIMARY, borderColor: PRIMARY }} onClick={() => { /* trigger filter */ }}>查询</Button>
            <span style={{ marginLeft: 'auto', color: '#999' }}>共 <Text strong>{filtered.length}</Text> 条</span>
          </div>
        </div>
        <Table dataSource={filtered} columns={cols} rowKey="id" pagination={{ pageSize: 10 }} size="middle"
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }} />
      </Card>
    </div>
  );
};

// ─── 三栏布局菜单结构 ──────────────────────────────────────

// 1级菜单
const LEVEL1_MENU = [
  { key: 'dashboard', icon: <DashboardOutlined />, label: '主页' },
  { key: 'user', icon: <UserOutlined />, label: '用户' },
  { key: 'org', icon: <BankOutlined />, label: '组织' },
  { key: 'content', icon: <FileTextOutlined />, label: '内容' },
  { key: 'circle', icon: <TeamOutlined />, label: '圈子' },
  { key: 'activity', icon: <CalendarOutlined />, label: '活动' },
  { key: 'store', icon: <ShoppingOutlined />, label: '商城' },
  { key: 'service', icon: <ShoppingCartOutlined />, label: '服务' },
  { key: 'order', icon: <OrderedListOutlined />, label: '订单' },
  { key: 'tag', icon: <TagsOutlined />, label: '标签' },
  { key: 'points', icon: <StarOutlined />, label: '积分' },
  { key: 'push', icon: <BellOutlined />, label: '消息' },
  { key: 'permission', icon: <SafetyOutlined />, label: '权限' },
  { key: 'report', icon: <FlagOutlined />, label: '举报' },
];

// 2级菜单（按1级模块分组）
const LEVEL2_MENU: Record<string, { key: string; label: string }[]> = {
  dashboard: [{ key: 'dashboard', label: '数据概览' }],
  user: [{ key: 'user', label: '用户列表' }],
  content: [
    { key: 'content-review', label: '内容审核' },
    { key: 'content-list', label: '内容列表' },
  ],
  circle: [{ key: 'circle', label: '圈子列表' }],
  activity: [
    { key: 'activity-platform', label: '平台活动' },
  ],
  service: [
    { key: 'service-order', label: '服务订单' },
    { key: 'service-provider', label: '服务商管理' },
  ],
  tag: [
    { key: 'tag-content', label: '内容标签' },
  ],
  points: [
    { key: 'points-record', label: '积分管理' },
  ],
  push: [{ key: 'push', label: '消息推送' }, { key: 'headline', label: '巴渝头条' }],
  report: [{ key: 'report', label: '举报处理' }],
  permission: [
    { key: 'permission-role', label: '角色管理' },
  ],
  org: [{ key: 'org', label: '组织架构' }],
  store: [
    { key: 'product-list', label: '商品管理' },
    { key: 'product-spec', label: '商品规格' },
    { key: 'product-guarantee', label: '商品保障' },
    { key: 'product-review', label: '商品评论' },
  ],
  order: [
    { key: 'order-stats', label: '订单统计' },
    { key: 'order-list', label: '订单管理' },
    { key: 'cashier-order', label: '收银订单' },
  ],
};

// 1级模块名称映射
const LEVEL1_NAMES: Record<string, string> = {
  dashboard: '主页', user: '用户', content: '内容', circle: '圈子',
  activity: '活动', service: '服务', tag: '标签', points: '积分', push: '消息',
  report: '举报', permission: '权限', org: '组织', store: '商城', order: '订单',
};

// 页面 Key 映射到 1级模块
const PAGE_TO_MODULE: Record<string, string> = {
  dashboard: 'dashboard',
  user: 'user',
  'content-review': 'content', 'content-list': 'content',
  circle: 'circle',
  'activity-platform': 'activity',
  'service-order': 'service', 'service-provider': 'service',
  'tag-content': 'tag',
  'points-record': 'points',
  push: 'push', headline: 'push',
  report: 'report',
  'permission-role': 'permission',
  org: 'org',
  'product-list': 'store', 'product-spec': 'store', 'product-guarantee': 'store', 'product-review': 'store',
  order: 'order',
  'order-stats': 'order', 'order-list': 'order', 'cashier-order': 'order',
};

const BREADCRUMB: Record<string, string> = {
  dashboard: '数据概览', user: '用户列表',
  'content-review': '内容审核', 'content-list': '内容列表',
  circle: '圈子列表',
  'activity-platform': '平台活动', 'activity-circle': '圈子活动',
  'service-order': '服务订单', 'service-provider': '服务商管理',
  'tag-content': '内容标签',
  'points-record': '积分管理',
  push: '消息推送', headline: '巴渝头条', report: '举报处理',
  'permission-role': '角色管理',
  org: '组织架构',
  'product-list': '商品管理', 'product-spec': '商品规格', 'product-guarantee': '商品保障', 'product-review': '商品评论',
  order: '订单列表',
  'order-stats': '订单统计', 'order-list': '订单管理', 'cashier-order': '收银订单',
};

// ─── 三栏布局组件 ────────────────────────────────────────────
const MainLayout: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [page, setPage] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // 当前1级模块
  const currentModule = PAGE_TO_MODULE[page] || page;

  // 接收其他窗口通过 window 传递的 selectedUser
  React.useEffect(() => {
    if ((window as any).__selectedUser) {
      setSelectedUser((window as any).__selectedUser);
      delete (window as any).__selectedUser;
    }
  }, [page]);

  // 新开窗口时通过 URL hash 直接跳转用户详情
  React.useEffect(() => {
    if ((window as any).__autoShowUser !== undefined) {
      const userId = (window as any).__autoShowUser;
      const user = USERS.find(u => u.id === userId);
      if (user) {
        setSelectedUser(user);
        setPage('user');
      }
      delete (window as any).__autoShowUser;
    }
  }, []);

  // 页面渲染
  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <DashboardPage />;
      case 'user': return <UserPage selectedUser={selectedUser} setSelectedUser={setSelectedUser} />;
      case 'content-review':
        return <ContentPage setActivePage={setPage} setSelectedUser={setSelectedUser} mode="review" />;
      case 'content-list':
        return <ContentPage setActivePage={setPage} setSelectedUser={setSelectedUser} mode="list" />;
      case 'circle': return <CirclePage setActivePage={setPage} setSelectedUser={setSelectedUser} />;
      case 'activity-platform':
        return <ActivityPage setActivePage={setPage} />;
      case 'service-order': return <ServiceOrderPage />;
      case 'service-provider': return <ServiceProviderPage />;
      case 'tag-user': return <TagPage targetType="user" />;
      case 'tag-content': return <TagPage targetType="content" />;
      case 'points-record':
        return <PointsPage />;
      case 'push': return <PushPage />;
      case 'headline': return <HeadlinePage />;
      case 'report': return <ReportPage />;
      case 'permission-role':
      case 'permission-account':
        return <PermissionPage />;
      case 'org': return <OrgPage setActivePage={setPage} setSelectedUser={setSelectedUser} />;
      case 'product-list': return <ProductPage />;
      case 'product-spec': return <ProductSpecPage />;
      case 'product-guarantee': return <ProductGuaranteePage />;
      case 'product-review': return <ProductReviewPage />;
      case 'order-stats': return <OrderStatsPage />;
      case 'order-list': return <OrderListPage />;
      case 'cashier-order': return <CashierOrderPage />;
      default: return <DashboardPage />;
    }
  };

  const userMenu = {
    items: [
      { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
    ],
    onClick: ({ key }: any) => { if (key === 'logout') onLogout(); },
  };

  const level2Items = LEVEL2_MENU[currentModule] || [];

  return (
    <div className="three-col-layout">
      {/* 1级菜单 */}
      <div className={`level1-menu ${collapsed ? '' : 'expanded'}`}>
        <div className="level1-logo">
          <img src="../../prototypes/yishou-app/logo.png" alt="logo" />
        </div>
        <Menu mode="inline" theme="dark" selectedKeys={[currentModule]}
          onClick={({ key }) => {
            // 点击1级菜单时，自动跳转到该模块的第一个2级菜单
            const firstSub = LEVEL2_MENU[key]?.[0]?.key;
            if (firstSub) setPage(firstSub);
          }}
          style={{ background: 'transparent', borderRight: 'none', flex: 1 }}
          items={LEVEL1_MENU.map(item => ({
            key: item.key,
            icon: item.icon,
            label: <span className="level1-item-text">{item.label}</span>,
          }))}
        />
        <div className="level1-collapse-btn">
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)} />
        </div>
      </div>

      {/* 2级菜单 */}
      <div className="level2-menu">
        <div className="level2-header">
          <span className="level2-header-title">{LEVEL1_NAMES[currentModule]}</span>
        </div>
        <div className="level2-nav">
          <Menu mode="inline" selectedKeys={[page]}
            onClick={({ key }) => setPage(key)}
            style={{ borderRight: 'none' }}
            items={level2Items.map(item => ({
              key: item.key,
              label: item.label,
            }))}
          />
        </div>
      </div>

      {/* 右侧主体 */}
      <div className={`main-content-area ${collapsed ? '' : 'expanded'}`}>
        {/* Header */}
        <Header style={{
          position: 'fixed', top: 0, right: 0, left: collapsed ? 228 : 310,
          zIndex: 98, height: 56, padding: '0 24px',
          background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'left 0.2s',
        }}>
          <div className="flex items-center gap-3">
            <Breadcrumb items={[
              { title: '首页' },
              { title: BREADCRUMB[page] || LEVEL1_NAMES[currentModule] },
            ]} />
          </div>
          <Dropdown menu={userMenu} trigger={['click']}>
            <div className="flex items-center gap-2 cursor-pointer px-2 py-1 rounded hover:bg-gray-50">
              <Avatar size={32} style={{ background: PRIMARY }}>管</Avatar>
              <span className="text-sm text-gray-700">admin</span>
            </div>
          </Dropdown>
        </Header>

        {/* 内容区 */}
        <Content className="mgmt-content" style={{ marginTop: 56 }}>
          {renderPage()}
        </Content>
      </div>
    </div>
  );
};

// ─── 根组件 ──────────────────────────────────────────────
const Component: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  // 检测 URL hash 参数，支持新开窗直接进入用户详情
  React.useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/^#user=(\d+)/);
    if (match) {
      const userId = parseInt(match[1]);
      (window as any).__autoShowUser = userId;
      setLoggedIn(true);
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  return (
    <ConfigProvider theme={{
      token: {
        colorPrimary: PRIMARY,
        borderRadius: 6,
        fontSize: 14,
      },
    }}>
      {loggedIn
        ? <MainLayout onLogout={() => setLoggedIn(false)} />
        : <LoginPage onLogin={() => setLoggedIn(true)} />
      }
    </ConfigProvider>
  );
};

export default Component;










