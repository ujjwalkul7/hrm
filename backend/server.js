const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error('❌ JWT_SECRET missing in .env file!');
  process.exit(1);
}

const DEPARTMENTS = [
  'HR',
  'Development',
  'Design',
  'Growth',
  'Sales',
  'Finance',
  'Operations',
  'Internship'
];

const app = express();

app.use(express.json({ limit: '2mb' }));
app.use(cors());

const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://localhost:27017/teamflow';

const orgSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  // 🎥 Google account the company admin connected for creating Meet links
  googleRefreshToken: {
    type: String,
    default: null
  },
  googleEmail: {
    type: String,
    default: null
  },
  // 🌴 Days per leave type per calendar year, e.g. { Casual: 12 }; null = unlimited.
  // Unset types fall back to DEFAULT_LEAVE_POLICY.
  leavePolicy: {
    type: Object,
    default: null
  },
  // 📅 Weekly off days as weekday numbers (0 = Sunday … 6 = Saturday).
  // Null = never set, which means DEFAULT_WEEKLY_OFF_DAYS.
  weeklyOffDays: {
    type: Object,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Organization = mongoose.model('Organization', orgSchema);

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    default: null
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin', 'staff', 'member'],
    default: 'member'
  },
  department: {
    type: String,
    enum: [...DEPARTMENTS, null],
    default: null
  },
  // Team & roles profile details
  jobTitle: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'Active'
  },
  joinedDate: {
    type: String,
    default: ''
  },
  // True while the member is still on the random password the admin generated
  mustChangePassword: {
    type: Boolean,
    default: false
  },
  // Set when a member uses "Forgot password" so their admin can issue a new one
  passwordResetRequestedAt: {
    type: Date,
    default: null
  },
  // 💰 Monthly salary structure (HRA is 40% of base). Null until the admin sets it.
  salary: {
    type: {
      baseSalary: Number,
      allowances: Number,
      pfPercent: Number,
      taxPercent: Number
    },
    default: null
  }
}, { timestamps: true });

const BCRYPT_ROUNDS = 10;
const BCRYPT_PATTERN = /^\$2[aby]\$\d{2}\$.{53}$/;

const isHashed = (value) => BCRYPT_PATTERN.test(value || '');
const hashPassword = (plain) => bcrypt.hash(plain, BCRYPT_ROUNDS);

// Any save that touches the password stores a hash, never the plain text
userSchema.pre('save', async function () {
  if (this.isModified('password') && !isHashed(this.password)) {
    this.password = await hashPassword(this.password);
  }
});

userSchema.methods.checkPassword = function (plain) {
  if (typeof plain !== 'string' || !isHashed(this.password)) return false;
  return bcrypt.compare(plain, this.password);
};

const User = mongoose.model('User', userSchema);

// 📅 One attendance record per staff member per day
const ATTENDANCE_STATUSES = ['PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE'];

const attendanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  // Calendar day in the company's timezone, e.g. '2026-09-27'
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ATTENDANCE_STATUSES,
    default: 'PRESENT'
  },
  clockIn: {
    type: Date,
    default: null
  },
  clockOut: {
    type: Date,
    default: null
  },
  // Updated every few minutes while the member has the app open, so hours are
  // still known when they close the tab without logging out
  lastSeenAt: {
    type: Date,
    default: null
  },
  // 'login' = marked automatically when the member signed in; 'admin' = set by the admin
  source: {
    type: String,
    enum: ['login', 'admin'],
    default: 'login'
  }
});

attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });
attendanceSchema.index({ organizationId: 1, date: 1 });

const Attendance = mongoose.model('Attendance', attendanceSchema);

// ✅ Tasks the company admin assigns to staff
const TASK_STATUSES = ['Pending', 'Done'];
const TASK_TAGS = ['HR DESK', 'PRODUCTION', 'DEV VECTOR', 'GROWTH LOOP'];

const taskSchema = new mongoose.Schema({
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  text: {
    type: String,
    required: true
  },
  tag: {
    type: String,
    enum: TASK_TAGS,
    default: 'DEV VECTOR'
  },
  status: {
    type: String,
    enum: TASK_STATUSES,
    default: 'Pending'
  },
  assigneeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  // Optional 'YYYY-MM-DD'
  dueDate: {
    type: String,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: {
    type: Date,
    default: null
  }
});

taskSchema.index({ organizationId: 1, createdAt: -1 });
taskSchema.index({ assigneeId: 1, createdAt: -1 });

const Task = mongoose.model('Task', taskSchema);

// 📅 Daily huddle meetings the company admin schedules for staff
const MEETING_FREQUENCIES = ['Once', 'Weekly', 'Mon-Fri', 'Daily'];
const MEETING_THEMES = ['theme-purple', 'theme-green', 'theme-blue'];

const meetingSchema = new mongoose.Schema({
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  frequency: {
    type: String,
    enum: MEETING_FREQUENCIES,
    default: 'Once'
  },
  // No participants picked = the whole team is invited
  allTeam: {
    type: Boolean,
    default: false
  },
  participantIds: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ],
  meetLink: {
    type: String,
    default: ''
  },
  theme: {
    type: String,
    enum: MEETING_THEMES,
    default: 'theme-purple'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

meetingSchema.index({ organizationId: 1, date: 1 });
meetingSchema.index({ participantIds: 1 });

const Meeting = mongoose.model('Meeting', meetingSchema);

// 🌴 Leave requests staff send to their company admin
const LEAVE_TYPES = ['Casual', 'Sick', 'Earned', 'Unpaid'];
const LEAVE_STATUSES = ['Pending', 'Approved', 'Rejected', 'Cancelled'];
const MAX_LEAVE_DAYS = 60;

const leaveSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  type: {
    type: String,
    enum: LEAVE_TYPES,
    required: true
  },
  from: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  },
  days: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: LEAVE_STATUSES,
    default: 'Pending'
  },
  adminNote: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: {
    type: Date,
    default: null
  },
  // Weekly off days when the leave was requested, so later changes to the
  // work week don't change how many days an existing leave counts
  weeklyOffDays: {
    type: Object,
    default: null
  }
});

leaveSchema.index({ organizationId: 1, status: 1, createdAt: -1 });
leaveSchema.index({ userId: 1, createdAt: -1 });

const Leave = mongoose.model('Leave', leaveSchema);

// Every calendar day from `from` to `to`, inclusive ('YYYY-MM-DD' strings)
const datesBetween = (from, to) => {
  const dates = [];
  const cursor = new Date(`${from}T00:00:00Z`);
  const end = new Date(`${to}T00:00:00Z`);

  while (cursor <= end) {
    dates.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
};

// 🌴 Yearly leave allowance per type (calendar year). null = unlimited.
const DEFAULT_LEAVE_POLICY = { Casual: 12, Sick: 10, Earned: 15, Unpaid: null };
const MAX_LEAVE_ALLOWANCE = 365;

const leavePolicyOf = (org) => ({ ...DEFAULT_LEAVE_POLICY, ...(org?.leavePolicy || {}) });

// 📅 Saturday + Sunday off unless the company changes it
const DEFAULT_WEEKLY_OFF_DAYS = [0, 6];

const weeklyOffDaysOf = (org) =>
  Array.isArray(org?.weeklyOffDays) ? org.weeklyOffDays : DEFAULT_WEEKLY_OFF_DAYS;

const isOffDay = (dateStr, offDays) => offDays.includes(new Date(`${dateStr}T00:00:00Z`).getUTCDay());

// Working days in a date range (weekly off days aren't counted as leave)
const workingDatesBetween = (from, to, offDays) =>
  datesBetween(from, to).filter((date) => !isOffDay(date, offDays));

// How many working days of a leave fall in the given year (a leave can cross New Year)
const daysInYear = (leave, year, offDays) =>
  workingDatesBetween(leave.from, leave.to, offDays).filter((date) => date.startsWith(`${year}-`)).length;

const yearsCovered = (from, to) => {
  const years = [];
  for (let y = Number(from.slice(0, 4)); y <= Number(to.slice(0, 4)); y++) years.push(y);
  return years;
};

// Per type for one member and year: allowance, approved days used, days held by
// pending requests, and what's left. `excludeLeaveId` leaves one request out.
const leaveBalances = async (userId, organizationId, year, excludeLeaveId = null) => {
  const [org, leaves] = await Promise.all([
    Organization.findById(organizationId),
    Leave.find({
      userId,
      status: { $in: ['Pending', 'Approved'] },
      from: { $lte: `${year}-12-31` },
      to: { $gte: `${year}-01-01` }
    })
  ]);
  const policy = leavePolicyOf(org);
  const offDays = weeklyOffDaysOf(org);

  return LEAVE_TYPES.map((type) => {
    const ofType = leaves.filter((l) => l.type === type && String(l._id) !== String(excludeLeaveId));
    const offDaysOf = (l) => (Array.isArray(l.weeklyOffDays) ? l.weeklyOffDays : offDays);
    const used = ofType.filter((l) => l.status === 'Approved').reduce((sum, l) => sum + daysInYear(l, year, offDaysOf(l)), 0);
    const pending = ofType.filter((l) => l.status === 'Pending').reduce((sum, l) => sum + daysInYear(l, year, offDaysOf(l)), 0);
    const allowance = policy[type] ?? null;

    return {
      type,
      allowance,
      used,
      pending,
      remaining: allowance === null ? null : Math.max(0, allowance - used - pending)
    };
  });
};

const toPublicLeave = (leave, member = null) => ({
  id: leave._id,
  userId: leave.userId,
  memberName: member?.name,
  memberDepartment: member?.department,
  type: leave.type,
  from: leave.from,
  to: leave.to,
  days: leave.days,
  reason: leave.reason,
  status: leave.status,
  adminNote: leave.adminNote,
  createdAt: leave.createdAt,
  reviewedAt: leave.reviewedAt
});

// 💰 Payslips: a snapshot of the member's pay for one month, issued by the admin
const payslipSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  // 'YYYY-MM'
  month: {
    type: String,
    required: true
  },
  name: String,
  email: String,
  department: String,
  jobTitle: String,
  baseSalary: Number,
  hra: Number,
  allowances: Number,
  gross: Number,
  pfPercent: Number,
  taxPercent: Number,
  pfDeduction: Number,
  taxDeduction: Number,
  totalDeductions: Number,
  netPaid: Number,
  issuedAt: {
    type: Date,
    default: Date.now
  }
});

payslipSchema.index({ userId: 1, month: 1 }, { unique: true });
payslipSchema.index({ organizationId: 1, month: 1 });

const Payslip = mongoose.model('Payslip', payslipSchema);

// 🗂️ Per-company saved lists for pages that manage their own data shape
// (hiring pipeline). Last save wins.
const WORKSPACE_KEYS = ['hiring_candidates', 'hiring_stages'];

const workspaceSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true
    },
    key: {
      type: String,
      enum: WORKSPACE_KEYS,
      required: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    }
  },
  { timestamps: true }
);

workspaceSchema.index({ organizationId: 1, key: 1 }, { unique: true });

const Workspace = mongoose.model('Workspace', workspaceSchema);

// 📄 Documents generated from Templates (offer letters, certificates, ...)
const documentSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true
    },
    title: {
      type: String,
      required: true
    },
    recipient: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: ''
    },
    // Draft = compiled, Sent / Review = downloaded
    status: {
      type: String,
      enum: ['Draft', 'Sent', 'Review'],
      default: 'Draft'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

documentSchema.index({ organizationId: 1, title: 1, recipient: 1 }, { unique: true });
documentSchema.index({ organizationId: 1, updatedAt: -1 });

const GeneratedDocument = mongoose.model('Document', documentSchema);

const toPublicDocument = (doc) => ({
  id: doc._id,
  title: doc.title,
  recipient: doc.recipient,
  type: doc.type,
  status: doc.status,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt
});

// 💼 Hiring: candidates move through interview rounds. The admin assigns a staff
// member to the current round; that interviewer records Pass or Fail.
const DEFAULT_HIRING_STAGES = ['Screening', 'Round 2', 'Final round', 'Offer sent', 'Offer accepted', 'Offer declined'];
const OFFER_STAGES = ['Offer sent', 'Offer accepted', 'Offer declined'];
const REJECTED_STAGE = 'Rejected';
const ROUND_RESULTS = ['Pending', 'Pass', 'Fail'];

const roundSchema = new mongoose.Schema({
  stage: {
    type: String,
    required: true
  },
  interviewerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedAt: {
    type: Date,
    default: Date.now
  },
  result: {
    type: String,
    enum: ROUND_RESULTS,
    default: 'Pending'
  },
  feedback: {
    type: String,
    default: ''
  },
  completedAt: {
    type: Date,
    default: null
  },
  // False until the admin has seen the result (drives the Hiring badge)
  seenByAdmin: {
    type: Boolean,
    default: true
  },
  // 🗓️ When the interview happens ('YYYY-MM-DD' / 'HH:mm'), optional
  date: {
    type: String,
    default: ''
  },
  time: {
    type: String,
    default: ''
  },
  meetLink: {
    type: String,
    default: ''
  },
  // Daily huddle meeting created for this interview, if any
  meetingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Meeting',
    default: null
  }
});

const candidateSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      default: ''
    },
    stage: {
      type: String,
      default: 'Screening'
    },
    rounds: [roundSchema]
  },
  { timestamps: true }
);

candidateSchema.index({ organizationId: 1, createdAt: 1 });
candidateSchema.index({ 'rounds.interviewerId': 1 });

const Candidate = mongoose.model('Candidate', candidateSchema);

// The company's round order (configurable on the Hiring page)
const hiringStagesOf = async (organizationId) => {
  const entry = await Workspace.findOne({ organizationId, key: 'hiring_stages' });
  return Array.isArray(entry?.value) && entry.value.length ? entry.value : DEFAULT_HIRING_STAGES;
};

// Stages with an interview, i.e. everything before the offer stages
const isInterviewStage = (stage) => !OFFER_STAGES.includes(stage) && stage !== REJECTED_STAGE;

const pendingRoundOf = (candidate) =>
  candidate.rounds.find((r) => r.stage === candidate.stage && r.result === 'Pending') || null;

const toPublicCandidate = (candidate, nameById = new Map()) => {
  const rounds = candidate.rounds.map((r) => ({
    id: r._id,
    stage: r.stage,
    interviewerId: r.interviewerId,
    interviewerName: nameById.get(String(r.interviewerId)) || 'Former member',
    assignedAt: r.assignedAt,
    result: r.result,
    feedback: r.feedback,
    completedAt: r.completedAt,
    seenByAdmin: r.seenByAdmin,
    date: r.date,
    time: r.time,
    meetLink: r.meetLink,
    inHuddle: Boolean(r.meetingId)
  }));
  const currentRound = rounds.find((r) => r.stage === candidate.stage && r.result === 'Pending') || null;
  // Latest finished round for the stage the candidate is in (e.g. passed the final round)
  const stageResult = [...rounds].reverse().find((r) => r.stage === candidate.stage && r.result !== 'Pending') || null;

  return {
    id: candidate._id,
    name: candidate.name,
    role: candidate.role,
    email: candidate.email,
    phone: candidate.phone,
    stage: candidate.stage,
    rounds,
    currentRound,
    stageResult,
    interviewer: currentRound?.interviewerName || '',
    createdAt: candidate.createdAt
  };
};

// Unfinished rounds that are being dropped take their Daily huddle meeting with them
const deleteRoundMeetings = async (rounds) => {
  const ids = rounds.filter((r) => r.result === 'Pending' && r.meetingId).map((r) => r.meetingId);
  if (ids.length) await Meeting.deleteMany({ _id: { $in: ids } });
};

const staffNamesOf = async (organizationId) => {
  const staff = await User.find({ organizationId, role: 'staff' }, 'name');
  return new Map(staff.map((s) => [String(s._id), s.name]));
};

const isValidMonthStr = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value || '');

// Same formula the Payroll page shows: HRA = 40% of base, PF on base, TDS on gross
const computePay = (salary) => {
  const baseSalary = Number(salary?.baseSalary) || 0;
  const allowances = Number(salary?.allowances) || 0;
  const pfPercent = Number(salary?.pfPercent) || 0;
  const taxPercent = Number(salary?.taxPercent) || 0;

  const hra = Math.round(baseSalary * 0.4);
  const gross = baseSalary + hra + allowances;
  const pfDeduction = Math.round((baseSalary * pfPercent) / 100);
  const taxDeduction = Math.round((gross * taxPercent) / 100);
  const totalDeductions = pfDeduction + taxDeduction;

  return {
    baseSalary,
    hra,
    allowances,
    gross,
    pfPercent,
    taxPercent,
    pfDeduction,
    taxDeduction,
    totalDeductions,
    netPaid: gross - totalDeductions
  };
};

const toPublicPayslip = (payslip) => ({
  id: payslip._id,
  userId: payslip.userId,
  month: payslip.month,
  name: payslip.name,
  email: payslip.email,
  department: payslip.department,
  jobTitle: payslip.jobTitle,
  baseSalary: payslip.baseSalary,
  hra: payslip.hra,
  allowances: payslip.allowances,
  gross: payslip.gross,
  pfPercent: payslip.pfPercent,
  taxPercent: payslip.taxPercent,
  pfDeduction: payslip.pfDeduction,
  taxDeduction: payslip.taxDeduction,
  totalDeductions: payslip.totalDeductions,
  netPaid: payslip.netPaid,
  issuedAt: payslip.issuedAt
});

// Attendance days roll over at midnight in this timezone, not the server's
const ATTENDANCE_TIMEZONE = process.env.ATTENDANCE_TIMEZONE || 'Asia/Kolkata';

const todayInCompanyTz = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: ATTENDANCE_TIMEZONE }).format(new Date());

// Current 'HH:mm' in the company timezone
const nowTimeInCompanyTz = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: ATTENDANCE_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(new Date());

const addDays = (dateStr, days) => {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const weekdayOf = (dateStr) => new Date(`${dateStr}T00:00:00Z`).getUTCDay();

// 📅 Next time a meeting happens (today counts if its time hasn't passed yet).
// Returns null when a one-off meeting is already over.
const nextOccurrence = (meeting) => {
  const today = todayInCompanyTz();
  const stillToday = meeting.time >= nowTimeInCompanyTz();
  let candidate = meeting.date > today ? meeting.date : today;

  if (meeting.frequency === 'Once') {
    if (meeting.date > today || (meeting.date === today && stillToday)) return meeting.date;
    return null;
  }

  if (candidate === today && !stillToday) candidate = addDays(today, 1);

  if (meeting.frequency === 'Weekly') {
    while (weekdayOf(candidate) !== weekdayOf(meeting.date)) candidate = addDays(candidate, 1);
  } else if (meeting.frequency === 'Mon-Fri') {
    while ([0, 6].includes(weekdayOf(candidate))) candidate = addDays(candidate, 1);
  }
  return candidate;
};

const toPublicMeeting = (meeting) => {
  const nextDate = nextOccurrence(meeting);

  return {
    id: meeting._id,
    title: meeting.title,
    date: meeting.date,
    time: meeting.time,
    frequency: meeting.frequency,
    nextDate,
    isPast: nextDate === null,
    allTeam: meeting.allTeam,
    participants: meeting.participantIds.map((p) => ({ id: p._id, name: p.name })),
    meetLink: meeting.meetLink,
    theme: meeting.theme,
    createdAt: meeting.createdAt
  };
};

const toPublicTask = (task) => ({
  id: task._id,
  text: task.text,
  tag: task.tag,
  status: task.status,
  assigneeId: task.assigneeId,
  dueDate: task.dueDate,
  createdAt: task.createdAt,
  completedAt: task.completedAt
});

const isValidDateStr = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || '');

// First sign-in of the day marks the member present. Later sign-ins that day,
// or a status the admin already set (e.g. LEAVE), are left untouched.
const checkInToday = async (user) => {
  const date = todayInCompanyTz();

  try {
    const record = await Attendance.findOneAndUpdate(
      { userId: user._id, date },
      {
        $set: { lastSeenAt: new Date() },
        $setOnInsert: {
          organizationId: user.organizationId,
          status: 'PRESENT',
          clockIn: new Date(),
          source: 'login'
        }
      },
      { upsert: true, returnDocument: 'after' }
    );

    // The row can already exist without a clock-in (an admin marked the day first),
    // in which case $setOnInsert is skipped. Stamp the first time they're seen.
    if (!record.clockIn && record.status !== 'LEAVE') {
      return (
        (await Attendance.findOneAndUpdate(
          { _id: record._id, clockIn: null },
          { $set: { clockIn: new Date() } },
          { returnDocument: 'after' }
        )) || record
      );
    }

    return record;
  } catch (error) {
    // Two check-ins racing on the same day: the other one created the record
    if (error.code === 11000) return Attendance.findOne({ userId: user._id, date });
    throw error;
  }
};

const toPublicAttendance = (record) => ({
  userId: record.userId,
  date: record.date,
  status: record.status,
  clockIn: record.clockIn,
  clockOut: record.clockOut,
  lastSeenAt: record.lastSeenAt,
  source: record.source
});

async function seedSuperAdmin() {
  try {
    const adminEmail = process.env.SUPERADMIN_EMAIL;
    const adminPassword = process.env.SUPERADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log('⚠️ Superadmin credentials missing in .env file!');
      return;
    }

    const existingAdmin = await User.findOne({
      email: adminEmail
    });

    if (!existingAdmin) {
      const superAdmin = new User({
        name: 'Super Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
        organizationId: null
      });

      await superAdmin.save();

      console.log(
        `👑 Superadmin bootstrapped successfully with email: ${adminEmail}`
      );
    } else {
      console.log('👑 Superadmin already exists in database.');
    }
  } catch (error) {
    console.error('❌ Failed to seed Superadmin:', error);
  }
}

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('🍃 MongoDB Connected Successfully!');
    await seedSuperAdmin();
  })
  .catch((err) => {
    console.log('❌ DB Connection Error:', err);
  });

// Each login portal only lets in the roles that belong to it
const PORTAL_ROLES = {
  admin: ['superadmin', 'admin'],
  staff: ['staff', 'member']
};

const toPublicUser = (user, organizationName = null) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  department: user.department,
  jobTitle: user.jobTitle,
  phone: user.phone,
  status: user.status,
  joinedDate: user.joinedDate,
  mustChangePassword: user.mustChangePassword,
  passwordResetRequestedAt: user.passwordResetRequestedAt,
  // Accounts made before timestamps were added fall back to the id's creation time
  createdAt: user.createdAt || user._id.getTimestamp(),
  updatedAt: user.updatedAt || null,
  organizationId: user.organizationId,
  organizationName
});

// Random first-login password, skipping look-alike characters (0/O, 1/l/I)
const PASSWORD_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$%';

const generateTempPassword = (length = 10) =>
  Array.from({ length }, () => PASSWORD_CHARS[crypto.randomInt(PASSWORD_CHARS.length)]).join('');

const MIN_PASSWORD_LENGTH = 8;

const loginForPortal = (portal) => async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = typeof email === 'string' ? await User.findOne({ email }) : null;

    if (!user || !(await user.checkPassword(password))) {
      return res.status(400).json({
        message: 'Invalid credentials!'
      });
    }

    // Self-registered accounts have no company yet, so there is nothing for them in the staff portal
    if (portal === 'staff' && user.role === 'member') {
      return res.status(403).json({
        message: "This account isn't linked to a company yet. Ask your company admin to create your staff login."
      });
    }

    if (!PORTAL_ROLES[portal].includes(user.role)) {
      const otherPortal = portal === 'admin' ? 'Staff' : 'Company Admin';

      return res.status(403).json({
        message: `This account can't sign in here. Please use the ${otherPortal} login.`
      });
    }

    let organizationName = null;

    if (user.organizationId) {
      const org = await Organization.findById(user.organizationId);
      organizationName = org ? org.name : null;
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        organizationId: user.organizationId
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // 📅 Staff signing in = present for today
    if (user.role === 'staff' && user.organizationId) {
      await checkInToday(user);
    }

    res.status(200).json({
      ...toPublicUser(user, organizationName),
      token
    });
  } catch (error) {
    console.error('Login Error:', error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};

app.post('/api/login/admin', loginForPortal('admin'));
app.post('/api/login/staff', loginForPortal('staff'));

// Verifies the login token and only allows the given roles through
const requireRole = (...roles) => (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      message: 'Please log in again.'
    });
  }

  try {
    req.auth = jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: 'Session expired. Please log in again.'
    });
  }

  if (!roles.includes(req.auth.role)) {
    return res.status(403).json({
      message: 'You do not have access to this.'
    });
  }

  next();
};

app.get('/api/departments', (req, res) => {
  res.status(200).json(DEPARTMENTS);
});

// 🏢 Company admin: manage staff logins for their own company
app.get('/api/admin/staff', requireRole('admin'), async (req, res) => {
  try {
    const staff = await User.find({
      organizationId: req.auth.organizationId,
      role: 'staff'
    }).sort({ department: 1, name: 1 });

    res.status(200).json(staff.map((member) => toPublicUser(member)));
  } catch (error) {
    console.error('List Staff Error:', error);

    res.status(500).json({
      message: 'Failed to load staff'
    });
  }
});

// Creates the member with a random password. The password is returned only
// in this response so the admin can share it; the member must change it on first login.
app.post('/api/admin/staff', requireRole('admin'), async (req, res) => {
  try {
    const { name, email, department, jobTitle, phone, status, joinedDate } = req.body;

    if (!name || !email || !department) {
      return res.status(400).json({
        message: 'Name, email and department are required.'
      });
    }

    if (!DEPARTMENTS.includes(department)) {
      return res.status(400).json({
        message: 'Please pick a valid department.'
      });
    }

    const userExists = await User.findOne({
      email
    });

    if (userExists) {
      return res.status(400).json({
        message: 'Email already registered!'
      });
    }

    const tempPassword = generateTempPassword();

    const staffMember = new User({
      name,
      email,
      password: tempPassword,
      department,
      jobTitle,
      phone,
      status,
      joinedDate,
      role: 'staff',
      organizationId: req.auth.organizationId,
      mustChangePassword: true
    });

    await staffMember.save();

    res.status(201).json({
      member: toPublicUser(staffMember),
      tempPassword
    });
  } catch (error) {
    console.error('Create Staff Error:', error);

    res.status(500).json({
      message: 'Failed to create staff login'
    });
  }
});

app.put('/api/admin/staff/:id', requireRole('admin'), async (req, res) => {
  try {
    const { name, email, department, jobTitle, phone, status, joinedDate } = req.body;

    if (!name || !email || !department) {
      return res.status(400).json({
        message: 'Name, email and department are required.'
      });
    }

    if (!DEPARTMENTS.includes(department)) {
      return res.status(400).json({
        message: 'Please pick a valid department.'
      });
    }

    const emailTaken = await User.findOne({
      email,
      _id: { $ne: req.params.id }
    });

    if (emailTaken) {
      return res.status(400).json({
        message: 'Email already registered!'
      });
    }

    const updated = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
        role: 'staff'
      },
      { name, email, department, jobTitle, phone, status, joinedDate },
      { returnDocument: 'after', runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    res.status(200).json(toPublicUser(updated));
  } catch (error) {
    console.error('Update Staff Error:', error);

    res.status(500).json({
      message: 'Failed to update staff member'
    });
  }
});

// For members who lost their password: issue a fresh random one
app.post('/api/admin/staff/:id/reset-password', requireRole('admin'), async (req, res) => {
  try {
    const tempPassword = generateTempPassword();

    const updated = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
        role: 'staff'
      },
      {
        password: await hashPassword(tempPassword),
        mustChangePassword: true,
        passwordResetRequestedAt: null
      },
      { returnDocument: 'after' }
    );

    if (!updated) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    res.status(200).json({
      member: toPublicUser(updated),
      tempPassword
    });
  } catch (error) {
    console.error('Reset Password Error:', error);

    res.status(500).json({
      message: 'Failed to reset password'
    });
  }
});

// Any logged-in user changes their own password. On first login (still on the
// admin-generated password) the current password isn't asked for again.
app.post(
  '/api/change-password',
  requireRole('superadmin', 'admin', 'staff', 'member'),
  async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = await User.findById(req.auth.id);

      if (!user) {
        return res.status(404).json({
          message: 'Account not found'
        });
      }

      if (!user.mustChangePassword && !(await user.checkPassword(currentPassword))) {
        return res.status(400).json({
          message: 'Current password is incorrect.'
        });
      }

      if (!newPassword || newPassword.length < MIN_PASSWORD_LENGTH) {
        return res.status(400).json({
          message: `New password must be at least ${MIN_PASSWORD_LENGTH} characters.`
        });
      }

      if (await user.checkPassword(newPassword)) {
        return res.status(400).json({
          message: 'Please choose a different password from the one you were given.'
        });
      }

      user.password = newPassword;
      user.mustChangePassword = false;
      await user.save();

      res.status(200).json({
        message: 'Password updated successfully!',
        mustChangePassword: false
      });
    } catch (error) {
      console.error('Change Password Error:', error);

      res.status(500).json({
        message: 'Failed to change password'
      });
    }
  }
);

app.delete('/api/admin/staff/:id', requireRole('admin'), async (req, res) => {
  try {
    const deleted = await User.findOneAndDelete({
      _id: req.params.id,
      organizationId: req.auth.organizationId,
      role: 'staff'
    });

    if (!deleted) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    res.status(200).json({
      message: 'Staff login removed'
    });
  } catch (error) {
    console.error('Delete Staff Error:', error);

    res.status(500).json({
      message: 'Failed to remove staff login'
    });
  }
});

// 📅 Staff: mark today when the app is opened (covers remembered sessions that skip the login form)
app.post('/api/attendance/check-in', requireRole('staff'), async (req, res) => {
  try {
    const user = await User.findById(req.auth.id);

    if (!user || !user.organizationId) {
      return res.status(404).json({
        message: 'Account not found'
      });
    }

    const record = await checkInToday(user);
    res.status(200).json(toPublicAttendance(record));
  } catch (error) {
    console.error('Check-in Error:', error);

    res.status(500).json({
      message: 'Failed to mark attendance'
    });
  }
});

// 📅 Staff: logging out records the clock-out time for today
app.post('/api/attendance/check-out', requireRole('staff'), async (req, res) => {
  try {
    const record = await Attendance.findOneAndUpdate(
      {
        userId: req.auth.id,
        date: todayInCompanyTz(),
        clockIn: { $ne: null }
      },
      { clockOut: new Date() },
      { returnDocument: 'after' }
    );

    if (!record) {
      return res.status(404).json({
        message: 'No check-in found for today'
      });
    }

    res.status(200).json(toPublicAttendance(record));
  } catch (error) {
    console.error('Check-out Error:', error);

    res.status(500).json({
      message: 'Failed to record clock-out'
    });
  }
});

// 🏢 Admin: attendance records for their company, for one day or a date range
app.get('/api/admin/attendance', requireRole('admin'), async (req, res) => {
  try {
    const today = todayInCompanyTz();
    const from = req.query.from || req.query.date || today;
    const to = req.query.to || req.query.date || from;

    if (!isValidDateStr(from) || !isValidDateStr(to)) {
      return res.status(400).json({
        message: 'Dates must look like YYYY-MM-DD.'
      });
    }

    const [records, org] = await Promise.all([
      Attendance.find({
        organizationId: req.auth.organizationId,
        date: { $gte: from, $lte: to }
      }).sort({ date: 1 }),
      Organization.findById(req.auth.organizationId)
    ]);

    res.status(200).json({
      today,
      weeklyOffDays: weeklyOffDaysOf(org),
      records: records.map(toPublicAttendance)
    });
  } catch (error) {
    console.error('List Attendance Error:', error);

    res.status(500).json({
      message: 'Failed to load attendance'
    });
  }
});

// 🏢 Admin: override a member's status for a day (e.g. mark Leave or Half Day)
app.put('/api/admin/attendance/:userId/:date', requireRole('admin'), async (req, res) => {
  try {
    const { userId, date } = req.params;
    const { status } = req.body;

    if (!isValidDateStr(date)) {
      return res.status(400).json({
        message: 'Date must look like YYYY-MM-DD.'
      });
    }

    if (!ATTENDANCE_STATUSES.includes(status)) {
      return res.status(400).json({
        message: 'Invalid attendance status.'
      });
    }

    const member = await User.findOne({
      _id: userId,
      organizationId: req.auth.organizationId,
      role: 'staff'
    });

    if (!member) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    const record = await Attendance.findOneAndUpdate(
      { userId: member._id, date },
      {
        status,
        source: 'admin',
        $setOnInsert: { organizationId: member.organizationId }
      },
      { upsert: true, returnDocument: 'after' }
    );

    res.status(200).json(toPublicAttendance(record));
  } catch (error) {
    console.error('Update Attendance Error:', error);

    res.status(500).json({
      message: 'Failed to update attendance'
    });
  }
});

// ✅ Tasks: admins see every task in their company, staff see only tasks assigned to them
app.get('/api/tasks', requireRole('admin', 'staff'), async (req, res) => {
  try {
    const filter = { organizationId: req.auth.organizationId };

    if (req.auth.role === 'staff') {
      filter.assigneeId = req.auth.id;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks.map(toPublicTask));
  } catch (error) {
    console.error('List Tasks Error:', error);

    res.status(500).json({
      message: 'Failed to load tasks'
    });
  }
});

// Shared checks for creating and editing a task; returns an error message or null
const validateTaskInput = async ({ text, tag, assigneeId, dueDate }, organizationId) => {
  if (!text || !text.trim()) return 'Please enter a task description.';
  if (tag && !TASK_TAGS.includes(tag)) return 'Invalid task label.';
  if (dueDate && !isValidDateStr(dueDate)) return 'Due date must look like YYYY-MM-DD.';

  if (assigneeId) {
    const assignee = await User.findOne({ _id: assigneeId, organizationId, role: 'staff' });
    if (!assignee) return 'Assignee must be a member of your team.';
  }
  return null;
};

app.post('/api/tasks', requireRole('admin'), async (req, res) => {
  try {
    const { text, tag, assigneeId, dueDate = '' } = req.body;
    const invalid = await validateTaskInput(req.body, req.auth.organizationId);

    if (invalid) {
      return res.status(400).json({
        message: invalid
      });
    }

    const task = new Task({
      organizationId: req.auth.organizationId,
      text: text.trim(),
      tag,
      assigneeId: assigneeId || null,
      dueDate,
      createdBy: req.auth.id
    });

    await task.save();

    res.status(201).json(toPublicTask(task));
  } catch (error) {
    console.error('Create Task Error:', error);

    res.status(500).json({
      message: 'Failed to create task'
    });
  }
});

// Admin edits a task's text, label, assignee or due date
app.put('/api/tasks/:id', requireRole('admin'), async (req, res) => {
  try {
    const { text, tag, assigneeId, dueDate = '' } = req.body;
    const invalid = await validateTaskInput(req.body, req.auth.organizationId);

    if (invalid) {
      return res.status(400).json({
        message: invalid
      });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.auth.organizationId },
      { text: text.trim(), tag, assigneeId: assigneeId || null, dueDate },
      { returnDocument: 'after', runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.status(200).json(toPublicTask(task));
  } catch (error) {
    console.error('Edit Task Error:', error);

    res.status(500).json({
      message: 'Failed to update task'
    });
  }
});

app.delete('/api/tasks/:id', requireRole('admin'), async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      organizationId: req.auth.organizationId
    });

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.status(200).json({
      message: 'Task deleted'
    });
  } catch (error) {
    console.error('Delete Task Error:', error);

    res.status(500).json({
      message: 'Failed to delete task'
    });
  }
});

// Admin can update any company task; staff only the ones assigned to them
app.patch('/api/tasks/:id/status', requireRole('admin', 'staff'), async (req, res) => {
  try {
    const { status } = req.body;

    if (!TASK_STATUSES.includes(status)) {
      return res.status(400).json({
        message: 'Invalid task status.'
      });
    }

    const filter = {
      _id: req.params.id,
      organizationId: req.auth.organizationId
    };

    if (req.auth.role === 'staff') {
      filter.assigneeId = req.auth.id;
    }

    const task = await Task.findOneAndUpdate(
      filter,
      { status, completedAt: status === 'Done' ? new Date() : null },
      { returnDocument: 'after' }
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.status(200).json(toPublicTask(task));
  } catch (error) {
    console.error('Update Task Error:', error);

    res.status(500).json({
      message: 'Failed to update task'
    });
  }
});

// 🎥 Google Meet: the admin connects a Google account once, then every scheduled
// meeting gets its own Meet room via the Meet REST API (no Calendar events, no emails)
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_URI =
  process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/google/callback';
const GOOGLE_SCOPES = [
  'openid',
  'email',
  'https://www.googleapis.com/auth/meetings.space.created'
];

const isGoogleConfigured = () => Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

// Only send the admin back to our own frontend after the Google consent screen
const isAllowedReturnOrigin = (origin) =>
  /^http:\/\/localhost:\d+$/.test(origin || '') ||
  (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL);

const googleTokenRequest = async (params) => {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      ...params
    })
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error_description || data.error || 'Google token request failed');
  }
  return data;
};

// Creates a new Meet room with the company's connected Google account
const createGoogleMeetLink = async (org) => {
  const { access_token: accessToken } = await googleTokenRequest({
    grant_type: 'refresh_token',
    refresh_token: org.googleRefreshToken
  });

  const response = await fetch('https://meet.googleapis.com/v2/spaces', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: '{}'
  });
  const space = await response.json();

  if (!response.ok) {
    throw new Error(space.error?.message || 'Google Meet request failed');
  }
  return space.meetingUri;
};

app.get('/api/google/status', requireRole('admin'), async (req, res) => {
  try {
    const org = await Organization.findById(req.auth.organizationId);

    res.status(200).json({
      configured: isGoogleConfigured(),
      connected: Boolean(org?.googleRefreshToken),
      email: org?.googleEmail || null
    });
  } catch (error) {
    console.error('Google Status Error:', error);

    res.status(500).json({
      message: 'Failed to check Google connection'
    });
  }
});

app.get('/api/google/auth-url', requireRole('admin'), (req, res) => {
  if (!isGoogleConfigured()) {
    return res.status(400).json({
      message: 'Google is not set up on the server yet (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET missing).'
    });
  }

  const returnTo = req.query.returnTo;

  if (!isAllowedReturnOrigin(returnTo)) {
    return res.status(400).json({
      message: 'Invalid return address.'
    });
  }

  // Signed, short-lived state ties the Google callback back to this admin's company
  const state = jwt.sign(
    { organizationId: req.auth.organizationId, returnTo },
    JWT_SECRET,
    { expiresIn: '10m' }
  );

  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.search = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: GOOGLE_REDIRECT_URI,
    response_type: 'code',
    scope: GOOGLE_SCOPES.join(' '),
    access_type: 'offline',
    prompt: 'consent',
    state
  }).toString();

  res.status(200).json({ url: url.toString() });
});

// Google redirects the admin's browser here after they approve access
app.get('/api/google/callback', async (req, res) => {
  let returnTo = null;

  try {
    const { organizationId, returnTo: origin } = jwt.verify(req.query.state, JWT_SECRET);
    returnTo = origin;

    if (req.query.error || !req.query.code) {
      return res.redirect(`${returnTo}/huddle?google=cancelled`);
    }

    const tokens = await googleTokenRequest({
      grant_type: 'authorization_code',
      code: req.query.code,
      redirect_uri: GOOGLE_REDIRECT_URI
    });

    if (!tokens.refresh_token) {
      throw new Error('Google did not return a refresh token');
    }

    // The id_token comes straight from Google's token endpoint, so its payload can be read as-is
    const idPayload = tokens.id_token
      ? JSON.parse(Buffer.from(tokens.id_token.split('.')[1], 'base64url').toString())
      : {};

    await Organization.findByIdAndUpdate(organizationId, {
      googleRefreshToken: tokens.refresh_token,
      googleEmail: idPayload.email || null
    });

    res.redirect(`${returnTo}/huddle?google=connected`);
  } catch (error) {
    console.error('Google Callback Error:', error);

    if (returnTo) {
      return res.redirect(`${returnTo}/huddle?google=error`);
    }
    res.status(400).send('Google connection failed. Please go back to the app and try again.');
  }
});

app.post('/api/google/disconnect', requireRole('admin'), async (req, res) => {
  try {
    const org = await Organization.findById(req.auth.organizationId);

    if (org?.googleRefreshToken) {
      // Best effort: also revoke the app's access on Google's side
      await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(org.googleRefreshToken)}`, {
        method: 'POST'
      }).catch(() => {});
    }

    await Organization.findByIdAndUpdate(req.auth.organizationId, {
      googleRefreshToken: null,
      googleEmail: null
    });

    res.status(200).json({ connected: false });
  } catch (error) {
    console.error('Google Disconnect Error:', error);

    res.status(500).json({
      message: 'Failed to disconnect Google'
    });
  }
});

// 📅 Meetings: admins see all company meetings, staff see ones they're invited to
app.get('/api/meetings', requireRole('admin', 'staff'), async (req, res) => {
  try {
    const filter = { organizationId: req.auth.organizationId };

    if (req.auth.role === 'staff') {
      filter.$or = [{ allTeam: true }, { participantIds: req.auth.id }];
    }

    const meetings = await Meeting.find(filter)
      .sort({ date: 1, time: 1 })
      .populate('participantIds', 'name');

    res.status(200).json(meetings.map(toPublicMeeting));
  } catch (error) {
    console.error('List Meetings Error:', error);

    res.status(500).json({
      message: 'Failed to load meetings'
    });
  }
});

// Checks meeting input and resolves its link (creating a Google Meet room when none
// is pasted and Google is connected). Returns { error, status } or { fields }.
const prepareMeetingInput = async (body, organizationId) => {
  const { title, date, time, frequency, participantIds = [], meetLink } = body;

  if (!title || !title.trim() || !isValidDateStr(date) || !/^\d{2}:\d{2}$/.test(time || '')) {
    return { status: 400, error: 'Please fill all required fields (Title, Date, and Time)!' };
  }

  if (frequency && !MEETING_FREQUENCIES.includes(frequency)) {
    return { status: 400, error: 'Invalid repeat option.' };
  }

  if (!Array.isArray(participantIds)) {
    return { status: 400, error: 'Invalid participants.' };
  }

  const participantCount = await User.countDocuments({
    _id: { $in: participantIds },
    organizationId,
    role: 'staff'
  });

  if (participantCount !== new Set(participantIds.map(String)).size) {
    return { status: 400, error: 'Participants must be members of your team.' };
  }

  let link = (meetLink || '').trim();
  if (link && !/^https?:\/\//i.test(link)) {
    link = `https://${link}`;
  }

  // 🎥 No link pasted: create a Google Meet room if the company connected Google
  if (!link) {
    const org = await Organization.findById(organizationId);

    if (org?.googleRefreshToken && isGoogleConfigured()) {
      try {
        link = await createGoogleMeetLink(org);
      } catch (error) {
        console.error('Create Meet Link Error:', error);

        return {
          status: 502,
          error: `Couldn't create a Google Meet link: ${error.message}. Try reconnecting Google or paste a link instead.`
        };
      }
    }
  }

  return {
    fields: {
      title: title.trim(),
      date,
      time,
      frequency,
      allTeam: participantIds.length === 0,
      participantIds,
      meetLink: link
    }
  };
};

app.post('/api/meetings', requireRole('admin'), async (req, res) => {
  try {
    const { fields, error, status } = await prepareMeetingInput(req.body, req.auth.organizationId);

    if (error) {
      return res.status(status).json({
        message: error
      });
    }

    const meeting = new Meeting({
      ...fields,
      organizationId: req.auth.organizationId,
      theme: MEETING_THEMES[crypto.randomInt(MEETING_THEMES.length)],
      createdBy: req.auth.id
    });

    await meeting.save();
    await meeting.populate('participantIds', 'name');

    res.status(201).json(toPublicMeeting(meeting));
  } catch (error) {
    console.error('Create Meeting Error:', error);

    res.status(500).json({
      message: 'Failed to schedule meeting'
    });
  }
});

app.put('/api/meetings/:id', requireRole('admin'), async (req, res) => {
  try {
    const { fields, error, status } = await prepareMeetingInput(req.body, req.auth.organizationId);

    if (error) {
      return res.status(status).json({
        message: error
      });
    }

    const meeting = await Meeting.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.auth.organizationId },
      fields,
      { returnDocument: 'after', runValidators: true }
    ).populate('participantIds', 'name');

    if (!meeting) {
      return res.status(404).json({
        message: 'Meeting not found'
      });
    }

    res.status(200).json(toPublicMeeting(meeting));
  } catch (error) {
    console.error('Edit Meeting Error:', error);

    res.status(500).json({
      message: 'Failed to update meeting'
    });
  }
});

app.delete('/api/meetings/:id', requireRole('admin'), async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndDelete({
      _id: req.params.id,
      organizationId: req.auth.organizationId
    });

    if (!meeting) {
      return res.status(404).json({
        message: 'Meeting not found'
      });
    }

    res.status(200).json({
      message: 'Meeting deleted'
    });
  } catch (error) {
    console.error('Delete Meeting Error:', error);

    res.status(500).json({
      message: 'Failed to delete meeting'
    });
  }
});

// 👤 Staff: own profile
app.get('/api/me', requireRole('staff'), async (req, res) => {
  try {
    const user = await User.findById(req.auth.id);

    if (!user) {
      return res.status(404).json({
        message: 'Account not found'
      });
    }

    const org = user.organizationId ? await Organization.findById(user.organizationId) : null;
    res.status(200).json(toPublicUser(user, org ? org.name : null));
  } catch (error) {
    console.error('Get Profile Error:', error);

    res.status(500).json({
      message: 'Failed to load profile'
    });
  }
});

// Staff may only change their own phone; name, email, role and department belong to the admin
app.put('/api/me', requireRole('staff'), async (req, res) => {
  try {
    const phone = String(req.body.phone || '').trim();

    if (phone.length > 20 || !/^[+\d\s()-]*$/.test(phone)) {
      return res.status(400).json({
        message: 'Please enter a valid phone number.'
      });
    }

    const user = await User.findByIdAndUpdate(req.auth.id, { phone }, { returnDocument: 'after' });
    res.status(200).json(toPublicUser(user));
  } catch (error) {
    console.error('Update Profile Error:', error);

    res.status(500).json({
      message: 'Failed to update profile'
    });
  }
});

// 🔑 Staff "Forgot password": flags the account so the company admin sees it in
// Team & roles and issues a new temporary password. Same reply whether or not the
// email exists, so this can't be used to discover accounts.
app.post('/api/forgot-password', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim();

    if (email) {
      await User.findOneAndUpdate(
        { email, role: 'staff' },
        { passwordResetRequestedAt: new Date() }
      );
    }

    res.status(200).json({
      message: "If that email belongs to a staff account, your company admin has been asked to reset your password. They'll share a new temporary password with you."
    });
  } catch (error) {
    console.error('Forgot Password Error:', error);

    res.status(500).json({
      message: 'Something went wrong. Please try again.'
    });
  }
});

// One member's attendance for a month, plus the day they started (days before it aren't counted)
const monthlyAttendance = async (user, month) => {
  const createdDay = user._id.getTimestamp().toISOString().slice(0, 10);
  const startDate = isValidDateStr(user.joinedDate) && user.joinedDate < createdDay
    ? user.joinedDate
    : createdDay;

  const [records, org] = await Promise.all([
    Attendance.find({
      userId: user._id,
      date: { $gte: `${month}-01`, $lte: `${month}-31` }
    }).sort({ date: 1 }),
    Organization.findById(user.organizationId)
  ]);

  return {
    today: todayInCompanyTz(),
    month,
    startDate,
    weeklyOffDays: weeklyOffDaysOf(org),
    member: { id: user._id, name: user.name, department: user.department, jobTitle: user.jobTitle },
    records: records.map(toPublicAttendance)
  };
};

// 📅 Staff: own attendance history
app.get('/api/attendance/mine', requireRole('staff'), async (req, res) => {
  try {
    const month = req.query.month || todayInCompanyTz().slice(0, 7);

    if (!isValidMonthStr(month)) {
      return res.status(400).json({
        message: 'Month must look like YYYY-MM.'
      });
    }

    const user = await User.findById(req.auth.id);
    res.status(200).json(await monthlyAttendance(user, month));
  } catch (error) {
    console.error('My Attendance Error:', error);

    res.status(500).json({
      message: 'Failed to load attendance'
    });
  }
});

// 🏢 Admin: one member's attendance history
app.get('/api/admin/attendance/member/:userId', requireRole('admin'), async (req, res) => {
  try {
    const month = req.query.month || todayInCompanyTz().slice(0, 7);

    if (!isValidMonthStr(month)) {
      return res.status(400).json({
        message: 'Month must look like YYYY-MM.'
      });
    }

    const user = await User.findOne({
      _id: req.params.userId,
      organizationId: req.auth.organizationId,
      role: 'staff'
    });

    if (!user) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    res.status(200).json(await monthlyAttendance(user, month));
  } catch (error) {
    console.error('Member Attendance Error:', error);

    res.status(500).json({
      message: 'Failed to load attendance'
    });
  }
});

// 📅 Staff: "still here" ping every few minutes while the app is open. Same as a
// check-in, so an app left open past midnight also starts the new day.
app.post('/api/attendance/heartbeat', requireRole('staff'), async (req, res) => {
  try {
    await checkInToday({ _id: req.auth.id, organizationId: req.auth.organizationId });
    res.status(204).end();
  } catch (error) {
    console.error('Heartbeat Error:', error);

    res.status(500).json({
      message: 'Failed to record activity'
    });
  }
});

// 🌴 Staff: request leave
app.post('/api/leaves', requireRole('staff'), async (req, res) => {
  try {
    const { type, from, to, reason = '' } = req.body;

    if (!LEAVE_TYPES.includes(type)) {
      return res.status(400).json({
        message: 'Please pick a leave type.'
      });
    }

    if (!isValidDateStr(from) || !isValidDateStr(to) || from > to) {
      return res.status(400).json({
        message: 'Please pick a valid date range.'
      });
    }

    if (datesBetween(from, to).length > MAX_LEAVE_DAYS) {
      return res.status(400).json({
        message: `A single request can cover at most ${MAX_LEAVE_DAYS} days.`
      });
    }

    // Weekly off days in the range aren't counted as leave
    const offDays = weeklyOffDaysOf(await Organization.findById(req.auth.organizationId));
    const days = workingDatesBetween(from, to, offDays).length;

    if (days === 0) {
      return res.status(400).json({
        message: 'Those dates are all weekly off days, so no leave is needed.'
      });
    }

    const overlapping = await Leave.findOne({
      userId: req.auth.id,
      status: { $in: ['Pending', 'Approved'] },
      from: { $lte: to },
      to: { $gte: from }
    });

    if (overlapping) {
      return res.status(400).json({
        message: `You already have a ${overlapping.status.toLowerCase()} leave from ${overlapping.from} to ${overlapping.to}.`
      });
    }

    // 🌴 Can't ask for more days than are left this year (pending requests count too)
    for (const year of yearsCovered(from, to)) {
      const balance = (await leaveBalances(req.auth.id, req.auth.organizationId, year)).find((b) => b.type === type);
      const requested = daysInYear({ from, to }, year, offDays);

      if (balance.remaining !== null && requested > balance.remaining) {
        return res.status(400).json({
          message:
            balance.remaining === 0
              ? `You have no ${type} leave left for ${year}.`
              : `You only have ${balance.remaining} ${type} leave day${balance.remaining > 1 ? 's' : ''} left for ${year}, but this request needs ${requested}.`
        });
      }
    }

    const leave = new Leave({
      userId: req.auth.id,
      organizationId: req.auth.organizationId,
      type,
      from,
      to,
      days,
      weeklyOffDays: offDays,
      reason: String(reason).trim().slice(0, 500)
    });

    await leave.save();

    res.status(201).json(toPublicLeave(leave));
  } catch (error) {
    console.error('Request Leave Error:', error);

    res.status(500).json({
      message: 'Failed to send leave request'
    });
  }
});

// 🌴 Staff: leave balance per type for a year
app.get('/api/leaves/balance', requireRole('staff'), async (req, res) => {
  try {
    const year = Number(req.query.year) || Number(todayInCompanyTz().slice(0, 4));

    if (year < 2000 || year > 2100) {
      return res.status(400).json({
        message: 'Invalid year.'
      });
    }

    res.status(200).json({
      year,
      weeklyOffDays: weeklyOffDaysOf(await Organization.findById(req.auth.organizationId)),
      balances: await leaveBalances(req.auth.id, req.auth.organizationId, year)
    });
  } catch (error) {
    console.error('Leave Balance Error:', error);

    res.status(500).json({
      message: 'Failed to load leave balance'
    });
  }
});

app.get('/api/leaves/mine', requireRole('staff'), async (req, res) => {
  try {
    const leaves = await Leave.find({ userId: req.auth.id }).sort({ createdAt: -1 });
    res.status(200).json(leaves.map((leave) => toPublicLeave(leave)));
  } catch (error) {
    console.error('My Leaves Error:', error);

    res.status(500).json({
      message: 'Failed to load leave requests'
    });
  }
});

app.post('/api/leaves/:id/cancel', requireRole('staff'), async (req, res) => {
  try {
    const leave = await Leave.findOneAndUpdate(
      { _id: req.params.id, userId: req.auth.id, status: 'Pending' },
      { status: 'Cancelled' },
      { returnDocument: 'after' }
    );

    if (!leave) {
      return res.status(404).json({
        message: 'Only pending requests can be cancelled.'
      });
    }

    res.status(200).json(toPublicLeave(leave));
  } catch (error) {
    console.error('Cancel Leave Error:', error);

    res.status(500).json({
      message: 'Failed to cancel leave request'
    });
  }
});

// 📅 Admin: which weekdays are off (0 = Sunday … 6 = Saturday)
app.get('/api/admin/work-week', requireRole('admin'), async (req, res) => {
  try {
    const org = await Organization.findById(req.auth.organizationId);
    res.status(200).json({ weeklyOffDays: weeklyOffDaysOf(org) });
  } catch (error) {
    console.error('Get Work Week Error:', error);

    res.status(500).json({
      message: 'Failed to load weekly off days'
    });
  }
});

app.put('/api/admin/work-week', requireRole('admin'), async (req, res) => {
  try {
    const days = req.body.weeklyOffDays;

    if (!Array.isArray(days) || days.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) {
      return res.status(400).json({
        message: 'Weekly off days must be weekday numbers from 0 (Sunday) to 6 (Saturday).'
      });
    }

    const unique = [...new Set(days)].sort();
    if (unique.length === 7) {
      return res.status(400).json({
        message: 'At least one day of the week has to be a working day.'
      });
    }

    await Organization.findByIdAndUpdate(req.auth.organizationId, { weeklyOffDays: unique });
    res.status(200).json({ weeklyOffDays: unique });
  } catch (error) {
    console.error('Save Work Week Error:', error);

    res.status(500).json({
      message: 'Failed to save weekly off days'
    });
  }
});

// 🏢 Admin: yearly allowance per leave type
app.get('/api/admin/leave-policy', requireRole('admin'), async (req, res) => {
  try {
    const org = await Organization.findById(req.auth.organizationId);
    res.status(200).json(leavePolicyOf(org));
  } catch (error) {
    console.error('Get Leave Policy Error:', error);

    res.status(500).json({
      message: 'Failed to load leave policy'
    });
  }
});

// Body: { Casual: 12, Sick: 10, Earned: 15, Unpaid: null }  (null = unlimited)
app.put('/api/admin/leave-policy', requireRole('admin'), async (req, res) => {
  try {
    const policy = {};

    for (const type of LEAVE_TYPES) {
      const value = req.body[type];

      if (value === null || value === undefined || value === '') {
        policy[type] = null;
        continue;
      }

      const days = Number(value);
      if (!Number.isInteger(days) || days < 0 || days > MAX_LEAVE_ALLOWANCE) {
        return res.status(400).json({
          message: `${type} leave must be a whole number from 0 to ${MAX_LEAVE_ALLOWANCE}, or empty for unlimited.`
        });
      }
      policy[type] = days;
    }

    await Organization.findByIdAndUpdate(req.auth.organizationId, { leavePolicy: policy });
    res.status(200).json(policy);
  } catch (error) {
    console.error('Save Leave Policy Error:', error);

    res.status(500).json({
      message: 'Failed to save leave policy'
    });
  }
});

// 🏢 Admin: leave requests from their staff
app.get('/api/admin/leaves', requireRole('admin'), async (req, res) => {
  try {
    const filter = { organizationId: req.auth.organizationId };

    if (req.query.status && req.query.status !== 'all') {
      filter.status = req.query.status;
    }

    const leaves = await Leave.find(filter).sort({ createdAt: -1 }).populate('userId', 'name department');

    res.status(200).json(
      await Promise.all(
        leaves.map(async (leave) => {
          const result = { ...toPublicLeave(leave, leave.userId), userId: leave.userId?._id };

          // For pending requests: the member's balance for this type, as it would be after approving
          if (leave.status === 'Pending' && leave.userId) {
            const year = Number(leave.from.slice(0, 4));
            const balance = (await leaveBalances(leave.userId._id, leave.organizationId, year)).find(
              (b) => b.type === leave.type
            );
            result.balance = { year, allowance: balance.allowance, remainingAfter: balance.remaining };
          }
          return result;
        })
      )
    );
  } catch (error) {
    console.error('List Leaves Error:', error);

    res.status(500).json({
      message: 'Failed to load leave requests'
    });
  }
});

// Approving marks every day of the leave as LEAVE in attendance
app.patch('/api/admin/leaves/:id', requireRole('admin'), async (req, res) => {
  try {
    const { status, adminNote = '' } = req.body;

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Status must be Approved or Rejected.'
      });
    }

    // 🌴 Re-check the balance at approval time (the policy may have been lowered since)
    if (status === 'Approved') {
      const pendingLeave = await Leave.findOne({
        _id: req.params.id,
        organizationId: req.auth.organizationId,
        status: 'Pending'
      });

      if (pendingLeave) {
        const offDays = weeklyOffDaysOf(await Organization.findById(req.auth.organizationId));

        for (const year of yearsCovered(pendingLeave.from, pendingLeave.to)) {
          const balance = (
            await leaveBalances(pendingLeave.userId, req.auth.organizationId, year, pendingLeave._id)
          ).find((b) => b.type === pendingLeave.type);
          const needed = daysInYear(pendingLeave, year, pendingLeave.weeklyOffDays || offDays);

          if (balance.allowance !== null && balance.used + needed > balance.allowance) {
            return res.status(400).json({
              message: `Approving this would exceed the ${balance.allowance}-day ${pendingLeave.type} allowance for ${year} (already used ${balance.used}). Reject it or raise the allowance in Leave policy.`
            });
          }
        }
      }
    }

    const leave = await Leave.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.auth.organizationId, status: 'Pending' },
      { status, adminNote: String(adminNote).trim().slice(0, 500), reviewedAt: new Date() },
      { returnDocument: 'after' }
    ).populate('userId', 'name department');

    if (!leave) {
      return res.status(404).json({
        message: 'This request was already handled or no longer exists.'
      });
    }

    // Only working days become LEAVE; weekly off days stay off
    const leaveDates = status === 'Approved'
      ? workingDatesBetween(
          leave.from,
          leave.to,
          leave.weeklyOffDays || weeklyOffDaysOf(await Organization.findById(req.auth.organizationId))
        )
      : [];

    if (leaveDates.length > 0) {
      await Attendance.bulkWrite(
        leaveDates.map((date) => ({
          updateOne: {
            filter: { userId: leave.userId._id, date },
            update: {
              $set: { status: 'LEAVE', source: 'admin' },
              $setOnInsert: { organizationId: leave.organizationId }
            },
            upsert: true
          }
        }))
      );
    }

    res.status(200).json({ ...toPublicLeave(leave, leave.userId), userId: leave.userId._id });
  } catch (error) {
    console.error('Review Leave Error:', error);

    res.status(500).json({
      message: 'Failed to update leave request'
    });
  }
});

// 💰 Admin: payroll for a month — every staff member's salary and whether a payslip was issued
app.get('/api/admin/payroll', requireRole('admin'), async (req, res) => {
  try {
    const month = req.query.month || todayInCompanyTz().slice(0, 7);

    if (!isValidMonthStr(month)) {
      return res.status(400).json({
        message: 'Month must look like YYYY-MM.'
      });
    }

    const [staff, payslips] = await Promise.all([
      User.find({ organizationId: req.auth.organizationId, role: 'staff' }).sort({ name: 1 }),
      Payslip.find({ organizationId: req.auth.organizationId, month })
    ]);

    const payslipByUser = new Map(payslips.map((p) => [String(p.userId), p]));

    res.status(200).json({
      month,
      members: staff.map((member) => {
        const payslip = payslipByUser.get(String(member._id));
        return {
          ...toPublicUser(member),
          salarySet: Boolean(member.salary),
          ...computePay(member.salary),
          payslip: payslip ? toPublicPayslip(payslip) : null
        };
      })
    });
  } catch (error) {
    console.error('Payroll Error:', error);

    res.status(500).json({
      message: 'Failed to load payroll'
    });
  }
});

app.put('/api/admin/payroll/:userId/salary', requireRole('admin'), async (req, res) => {
  try {
    const fields = ['baseSalary', 'allowances', 'pfPercent', 'taxPercent'];
    const salary = {};

    for (const field of fields) {
      const value = Number(req.body[field]);

      if (!Number.isFinite(value) || value < 0) {
        return res.status(400).json({
          message: 'Salary values must be positive numbers.'
        });
      }
      salary[field] = Math.round(value * 100) / 100;
    }

    if (salary.pfPercent > 100 || salary.taxPercent > 100) {
      return res.status(400).json({
        message: 'Percentages must be between 0 and 100.'
      });
    }

    const member = await User.findOneAndUpdate(
      { _id: req.params.userId, organizationId: req.auth.organizationId, role: 'staff' },
      { salary },
      { returnDocument: 'after' }
    );

    if (!member) {
      return res.status(404).json({
        message: 'Staff member not found'
      });
    }

    res.status(200).json({ ...toPublicUser(member), salarySet: true, ...computePay(member.salary) });
  } catch (error) {
    console.error('Update Salary Error:', error);

    res.status(500).json({
      message: 'Failed to update salary'
    });
  }
});

// Issues (or re-issues) this month's payslip for every member who has a salary set
app.post('/api/admin/payroll/run', requireRole('admin'), async (req, res) => {
  try {
    const { month } = req.body;

    if (!isValidMonthStr(month)) {
      return res.status(400).json({
        message: 'Month must look like YYYY-MM.'
      });
    }

    const staff = await User.find({ organizationId: req.auth.organizationId, role: 'staff' });
    const withSalary = staff.filter((member) => member.salary);

    if (withSalary.length === 0) {
      return res.status(400).json({
        message: 'Set a salary for at least one member before running payroll.'
      });
    }

    await Payslip.bulkWrite(
      withSalary.map((member) => ({
        updateOne: {
          filter: { userId: member._id, month },
          update: {
            $set: {
              organizationId: member.organizationId,
              name: member.name,
              email: member.email,
              department: member.department,
              jobTitle: member.jobTitle,
              ...computePay(member.salary),
              issuedAt: new Date()
            }
          },
          upsert: true
        }
      }))
    );

    res.status(200).json({
      issued: withSalary.length,
      skipped: staff.length - withSalary.length
    });
  } catch (error) {
    console.error('Payroll Run Error:', error);

    res.status(500).json({
      message: 'Failed to run payroll'
    });
  }
});

// 💰 Staff: own payslips, newest first
app.get('/api/payslips', requireRole('staff'), async (req, res) => {
  try {
    const payslips = await Payslip.find({ userId: req.auth.id }).sort({ month: -1 });
    res.status(200).json(payslips.map(toPublicPayslip));
  } catch (error) {
    console.error('My Payslips Error:', error);

    res.status(500).json({
      message: 'Failed to load payslips'
    });
  }
});

// 💼 Admin: hiring candidates
const CANDIDATE_FIELDS = ['name', 'role', 'email', 'phone'];

const pickCandidateFields = (body) => {
  const fields = {};
  for (const key of CANDIDATE_FIELDS) fields[key] = String(body[key] || '').trim();
  return fields;
};

app.get('/api/candidates', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    let candidates = await Candidate.find({ organizationId }).sort({ createdAt: 1 });

    // One-time move of the pipeline that used to be saved as a single list
    if (candidates.length === 0) {
      const legacy = await Workspace.findOne({ organizationId, key: 'hiring_candidates' });

      if (Array.isArray(legacy?.value) && legacy.value.length) {
        await Candidate.insertMany(
          legacy.value
            .filter((c) => c && c.name)
            .map((c) => ({
              organizationId,
              name: c.name,
              role: c.role || 'Unspecified',
              email: c.email || 'unknown@example.com',
              phone: c.phone || '',
              stage: c.stage || 'Screening'
            }))
        );
        await Workspace.deleteOne({ _id: legacy._id });
        candidates = await Candidate.find({ organizationId }).sort({ createdAt: 1 });
      }
    }

    const nameById = await staffNamesOf(organizationId);
    res.status(200).json(candidates.map((c) => toPublicCandidate(c, nameById)));
  } catch (error) {
    console.error('List Candidates Error:', error);

    res.status(500).json({
      message: 'Failed to load candidates'
    });
  }
});

// Moves candidates this browser saved before the pipeline was on the server (only when none exist yet)
app.post('/api/candidates/import', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    const list = Array.isArray(req.body.candidates) ? req.body.candidates : [];

    if ((await Candidate.countDocuments({ organizationId })) > 0 || list.length === 0) {
      return res.status(200).json({ imported: 0 });
    }

    const docs = list
      .filter((c) => c && c.name)
      .slice(0, 500)
      .map((c) => ({
        organizationId,
        ...pickCandidateFields(c),
        role: String(c.role || 'Unspecified').trim(),
        email: String(c.email || 'unknown@example.com').trim(),
        stage: String(c.stage || 'Screening')
      }));

    await Candidate.insertMany(docs);
    res.status(200).json({ imported: docs.length });
  } catch (error) {
    console.error('Import Candidates Error:', error);

    res.status(500).json({
      message: 'Failed to import candidates'
    });
  }
});

app.post('/api/candidates', requireRole('admin'), async (req, res) => {
  try {
    const fields = pickCandidateFields(req.body);

    if (!fields.name || !fields.role || !fields.email) {
      return res.status(400).json({
        message: 'Name, role and email are required.'
      });
    }

    const stages = await hiringStagesOf(req.auth.organizationId);
    const candidate = await Candidate.create({
      ...fields,
      organizationId: req.auth.organizationId,
      stage: stages[0] || 'Screening'
    });

    res.status(201).json(toPublicCandidate(candidate));
  } catch (error) {
    console.error('Create Candidate Error:', error);

    res.status(500).json({
      message: 'Failed to add candidate'
    });
  }
});

// Edit details and/or move the candidate to another stage by hand
app.put('/api/candidates/:id', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    const candidate = await Candidate.findOne({ _id: req.params.id, organizationId });

    if (!candidate) {
      return res.status(404).json({
        message: 'Candidate not found'
      });
    }

    const fields = pickCandidateFields({ ...candidate.toObject(), ...req.body });
    if (!fields.name || !fields.role || !fields.email) {
      return res.status(400).json({
        message: 'Name, role and email are required.'
      });
    }
    Object.assign(candidate, fields);

    if (req.body.stage && req.body.stage !== candidate.stage) {
      const stages = await hiringStagesOf(organizationId);

      if (![...stages, REJECTED_STAGE].includes(req.body.stage)) {
        return res.status(400).json({
          message: 'Unknown stage.'
        });
      }

      // Leaving a stage cancels its unfinished interview (and its huddle meeting)
      const dropped = candidate.rounds.filter((r) => r.stage === candidate.stage && r.result === 'Pending');
      await deleteRoundMeetings(dropped);
      candidate.rounds = candidate.rounds.filter((r) => !dropped.includes(r));
      candidate.stage = req.body.stage;
    }

    await candidate.save();
    res.status(200).json(toPublicCandidate(candidate, await staffNamesOf(organizationId)));
  } catch (error) {
    console.error('Edit Candidate Error:', error);

    res.status(500).json({
      message: 'Failed to update candidate'
    });
  }
});

app.delete('/api/candidates/:id', requireRole('admin'), async (req, res) => {
  try {
    const deleted = await Candidate.findOneAndDelete({ _id: req.params.id, organizationId: req.auth.organizationId });
    if (deleted) await deleteRoundMeetings(deleted.rounds);

    if (!deleted) {
      return res.status(404).json({
        message: 'Candidate not found'
      });
    }

    res.status(200).json({
      message: 'Candidate removed'
    });
  } catch (error) {
    console.error('Delete Candidate Error:', error);

    res.status(500).json({
      message: 'Failed to remove candidate'
    });
  }
});

// When the admin deletes a round from the pipeline, its candidates move to another stage
app.post('/api/candidates/move-stage', requireRole('admin'), async (req, res) => {
  try {
    const { from, to } = req.body;

    if (!from || !to) {
      return res.status(400).json({
        message: 'Both stages are required.'
      });
    }

    const affected = await Candidate.find({ organizationId: req.auth.organizationId, stage: from }, 'rounds');
    await deleteRoundMeetings(affected.flatMap((c) => c.rounds.filter((r) => r.stage === from)));

    const result = await Candidate.updateMany(
      { organizationId: req.auth.organizationId, stage: from },
      { $set: { stage: to }, $pull: { rounds: { stage: from, result: 'Pending' } } }
    );

    res.status(200).json({ moved: result.modifiedCount });
  } catch (error) {
    console.error('Move Stage Error:', error);

    res.status(500).json({
      message: 'Failed to move candidates'
    });
  }
});

// Assign (or reassign) a staff member to interview the candidate's current round
app.post('/api/candidates/:id/assign', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    const candidate = await Candidate.findOne({ _id: req.params.id, organizationId });

    if (!candidate) {
      return res.status(404).json({
        message: 'Candidate not found'
      });
    }

    if (!isInterviewStage(candidate.stage)) {
      return res.status(400).json({
        message: `"${candidate.stage}" isn't an interview round.`
      });
    }

    const interviewer = await User.findOne({ _id: req.body.interviewerId, organizationId, role: 'staff' });

    if (!interviewer) {
      return res.status(400).json({
        message: 'Pick a member of your team as the interviewer.'
      });
    }

    // 🗓️ Optional schedule: date + time together, or neither
    const date = String(req.body.date || '');
    const time = String(req.body.time || '');
    const addToHuddle = Boolean(req.body.addToHuddle);

    if ((date || time) && (!isValidDateStr(date) || !/^\d{2}:\d{2}$/.test(time))) {
      return res.status(400).json({
        message: 'Pick both a date and a time for the interview (or neither).'
      });
    }

    if (addToHuddle && !date) {
      return res.status(400).json({
        message: 'Pick a date and time to add the interview to Daily huddle.'
      });
    }

    let round = pendingRoundOf(candidate);
    if (round) {
      if (String(round.interviewerId) !== String(interviewer._id)) {
        round.interviewerId = interviewer._id;
        round.assignedAt = new Date();
      }
    } else {
      candidate.rounds.push({ stage: candidate.stage, interviewerId: interviewer._id });
      round = candidate.rounds[candidate.rounds.length - 1];
    }

    round.date = date;
    round.time = time;
    let meetLink = String(req.body.meetLink || '').trim();

    if (addToHuddle) {
      // Create or update the interviewer's Daily huddle meeting for this round
      const existing = round.meetingId ? await Meeting.findById(round.meetingId) : null;
      const { fields, error, status } = await prepareMeetingInput(
        {
          title: `Interview: ${candidate.name} · ${candidate.stage}`,
          date,
          time,
          frequency: 'Once',
          participantIds: [String(interviewer._id)],
          meetLink: meetLink || existing?.meetLink || ''
        },
        organizationId
      );

      if (error) {
        return res.status(status).json({
          message: error
        });
      }

      if (existing) {
        Object.assign(existing, fields);
        await existing.save();
      } else {
        const meeting = await Meeting.create({
          ...fields,
          organizationId,
          theme: 'theme-blue',
          createdBy: req.auth.id
        });
        round.meetingId = meeting._id;
      }
      meetLink = fields.meetLink;
    } else if (round.meetingId) {
      // No longer on Daily huddle
      await Meeting.deleteOne({ _id: round.meetingId });
      round.meetingId = null;
    }

    if (meetLink && !/^https?:\/\//i.test(meetLink)) meetLink = `https://${meetLink}`;
    round.meetLink = meetLink;

    await candidate.save();
    res.status(200).json(toPublicCandidate(candidate, await staffNamesOf(organizationId)));
  } catch (error) {
    console.error('Assign Interviewer Error:', error);

    res.status(500).json({
      message: 'Failed to assign interviewer'
    });
  }
});

// Admin has seen the interview results for this candidate
app.post('/api/candidates/:id/ack', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    const candidate = await Candidate.findOne({ _id: req.params.id, organizationId });

    if (!candidate) {
      return res.status(404).json({
        message: 'Candidate not found'
      });
    }

    candidate.rounds.forEach((r) => {
      r.seenByAdmin = true;
    });
    await candidate.save();

    res.status(200).json(toPublicCandidate(candidate, await staffNamesOf(organizationId)));
  } catch (error) {
    console.error('Ack Results Error:', error);

    res.status(500).json({
      message: 'Failed to update candidate'
    });
  }
});

// 🎤 Staff: interviews assigned to me (open ones first)
app.get('/api/interviews/mine', requireRole('staff'), async (req, res) => {
  try {
    const candidates = await Candidate.find({
      organizationId: req.auth.organizationId,
      'rounds.interviewerId': req.auth.id
    });

    const interviews = [];
    candidates.forEach((candidate) => {
      candidate.rounds
        .filter((r) => String(r.interviewerId) === String(req.auth.id))
        .forEach((r) => {
          interviews.push({
            candidateId: candidate._id,
            roundId: r._id,
            candidateName: candidate.name,
            role: candidate.role,
            email: candidate.email,
            phone: candidate.phone,
            stage: r.stage,
            result: r.result,
            feedback: r.feedback,
            assignedAt: r.assignedAt,
            completedAt: r.completedAt,
            date: r.date,
            time: r.time,
            meetLink: r.meetLink
          });
        });
    });

    interviews.sort((a, b) =>
      a.result === 'Pending' && b.result !== 'Pending'
        ? -1
        : b.result === 'Pending' && a.result !== 'Pending'
          ? 1
          : new Date(b.assignedAt) - new Date(a.assignedAt)
    );

    res.status(200).json(interviews);
  } catch (error) {
    console.error('My Interviews Error:', error);

    res.status(500).json({
      message: 'Failed to load interviews'
    });
  }
});

// 🎤 Staff: record Pass / Fail for a round I was assigned.
// Fail rejects the candidate; Pass moves them to the next round (which the admin
// then assigns), or leaves them in the last round ready for an offer.
app.post('/api/interviews/:candidateId/result', requireRole('staff'), async (req, res) => {
  try {
    const { result, feedback = '' } = req.body;

    if (!['Pass', 'Fail'].includes(result)) {
      return res.status(400).json({
        message: 'Result must be Pass or Fail.'
      });
    }

    const candidate = await Candidate.findOne({
      _id: req.params.candidateId,
      organizationId: req.auth.organizationId
    });
    const round = candidate && pendingRoundOf(candidate);

    if (!round || String(round.interviewerId) !== String(req.auth.id)) {
      return res.status(404).json({
        message: 'This interview is no longer waiting for your result.'
      });
    }

    round.result = result;
    round.feedback = String(feedback).trim().slice(0, 2000);
    round.completedAt = new Date();
    round.seenByAdmin = false;

    if (result === 'Fail') {
      candidate.stage = REJECTED_STAGE;
    } else {
      const stages = await hiringStagesOf(req.auth.organizationId);
      const next = stages[stages.indexOf(candidate.stage) + 1];
      // Next is another interview round: move on. Otherwise stay put, cleared for an offer.
      if (next && isInterviewStage(next)) candidate.stage = next;
    }

    await candidate.save();
    res.status(200).json({ result, stage: candidate.stage });
  } catch (error) {
    console.error('Interview Result Error:', error);

    res.status(500).json({
      message: 'Failed to save result'
    });
  }
});

// 🔔 Badge counts for the sidebar
app.get('/api/notifications', requireRole('admin', 'staff'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;

    if (req.auth.role === 'staff') {
      const candidates = await Candidate.find({
        organizationId,
        rounds: { $elemMatch: { interviewerId: req.auth.id, result: 'Pending' } }
      });
      const interviews = candidates.filter((c) => {
        const pending = pendingRoundOf(c);
        return pending && String(pending.interviewerId) === String(req.auth.id);
      }).length;

      return res.status(200).json({ interviews });
    }

    const [hiringResults, pendingLeaves, passwordResets] = await Promise.all([
      Candidate.countDocuments({ organizationId, rounds: { $elemMatch: { seenByAdmin: false } } }),
      Leave.countDocuments({ organizationId, status: 'Pending' }),
      User.countDocuments({ organizationId, role: 'staff', passwordResetRequestedAt: { $ne: null } })
    ]);

    res.status(200).json({ hiringResults, pendingLeaves, passwordResets });
  } catch (error) {
    console.error('Notifications Error:', error);

    res.status(500).json({
      message: 'Failed to load notifications'
    });
  }
});

// 🗂️ Admin: company-wide saved lists (hiring pipeline)
app.get('/api/admin/workspace/:key', requireRole('admin'), async (req, res) => {
  try {
    if (!WORKSPACE_KEYS.includes(req.params.key)) {
      return res.status(404).json({
        message: 'Unknown data set'
      });
    }

    const entry = await Workspace.findOne({ organizationId: req.auth.organizationId, key: req.params.key });
    res.status(200).json({ exists: Boolean(entry), value: entry ? entry.value : null });
  } catch (error) {
    console.error('Get Workspace Error:', error);

    res.status(500).json({
      message: 'Failed to load data'
    });
  }
});

app.put('/api/admin/workspace/:key', requireRole('admin'), async (req, res) => {
  try {
    if (!WORKSPACE_KEYS.includes(req.params.key)) {
      return res.status(404).json({
        message: 'Unknown data set'
      });
    }

    if (!Array.isArray(req.body.value)) {
      return res.status(400).json({
        message: 'Value must be a list.'
      });
    }

    await Workspace.findOneAndUpdate(
      { organizationId: req.auth.organizationId, key: req.params.key },
      { value: req.body.value },
      { upsert: true }
    );

    res.status(204).end();
  } catch (error) {
    console.error('Save Workspace Error:', error);

    res.status(500).json({
      message: 'Failed to save data'
    });
  }
});

// 📄 Admin: documents generated from Templates
app.get('/api/admin/documents', requireRole('admin'), async (req, res) => {
  try {
    const docs = await GeneratedDocument.find({ organizationId: req.auth.organizationId }).sort({ updatedAt: -1 });
    res.status(200).json(docs.map(toPublicDocument));
  } catch (error) {
    console.error('List Documents Error:', error);

    res.status(500).json({
      message: 'Failed to load documents'
    });
  }
});

// Compiling saves a Draft; downloading upgrades the same title + recipient to Sent / Review
app.post('/api/admin/documents', requireRole('admin'), async (req, res) => {
  try {
    const { title, recipient, type = '', status } = req.body;

    if (!title || !recipient || !['Draft', 'Sent', 'Review'].includes(status)) {
      return res.status(400).json({
        message: 'Title, recipient and a valid status are required.'
      });
    }

    const doc = await GeneratedDocument.findOneAndUpdate(
      { organizationId: req.auth.organizationId, title: title.trim(), recipient: recipient.trim() },
      { type, status, createdBy: req.auth.id },
      { upsert: true, returnDocument: 'after', runValidators: true }
    );

    res.status(200).json(toPublicDocument(doc));
  } catch (error) {
    console.error('Save Document Error:', error);

    res.status(500).json({
      message: 'Failed to save document'
    });
  }
});

// 📊 Admin: every number and list the Dashboard shows, in one request
const FINAL_STAGE_WORDS = ['final', 'offer', 'accepted', 'hired'];

app.get('/api/admin/dashboard', requireRole('admin'), async (req, res) => {
  try {
    const organizationId = req.auth.organizationId;
    const today = todayInCompanyTz();
    const monthStart = new Date(`${today.slice(0, 7)}-01T00:00:00Z`);

    const [staff, tasks, meetings, docs, hiring] = await Promise.all([
      User.find({ organizationId, role: 'staff' }, 'name createdAt'),
      Task.find({ organizationId }).sort({ createdAt: -1 }),
      Meeting.find({ organizationId }).populate('participantIds', 'name'),
      GeneratedDocument.find({ organizationId }).sort({ updatedAt: -1 }),
      Candidate.find({ organizationId }, 'stage')
    ]);

    const nameById = new Map(staff.map((s) => [String(s._id), s.name]));
    // Active pipeline = everyone not rejected or declined
    const candidates = hiring.filter((c) => ![REJECTED_STAGE, 'Offer declined'].includes(c.stage));
    const openTasks = tasks.filter((t) => t.status !== 'Done');

    const upcomingMeetings = meetings
      .map(toPublicMeeting)
      .filter((m) => !m.isPast)
      .sort((a, b) => `${a.nextDate} ${a.time}`.localeCompare(`${b.nextDate} ${b.time}`));

    res.status(200).json({
      today,
      team: {
        total: staff.length,
        newThisMonth: staff.filter((s) => (s.createdAt || s._id.getTimestamp()) >= monthStart).length
      },
      tasks: {
        open: openTasks.length,
        dueToday: openTasks.filter((t) => t.dueDate === today).length,
        overdue: openTasks.filter((t) => t.dueDate && t.dueDate < today).length,
        list: tasks.map((t) => ({
          ...toPublicTask(t),
          assigneeName: t.assigneeId ? nameById.get(String(t.assigneeId)) || null : null
        }))
      },
      hiring: {
        total: candidates.length,
        finalRound: candidates.filter((c) =>
          FINAL_STAGE_WORDS.some((word) => String(c.stage || '').toLowerCase().includes(word))
        ).length
      },
      documents: {
        sentThisMonth: docs.filter((d) => d.status !== 'Draft' && d.updatedAt >= monthStart).length,
        list: docs.map(toPublicDocument)
      },
      meetings: upcomingMeetings
    });
  } catch (error) {
    console.error('Dashboard Error:', error);

    res.status(500).json({
      message: 'Failed to load dashboard'
    });
  }
});

app.post('/api/superadmin/create-tenant', async (req, res) => {
  try {
    const {
      companyName,
      adminName,
      adminEmail,
      adminPassword
    } = req.body;

    const newOrg = new Organization({
      name: companyName
    });

    const savedOrg = await newOrg.save();

    const companyAdmin = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      organizationId: savedOrg._id,
      role: 'admin'
    });

    await companyAdmin.save();

    res.status(201).json({
      message: `Company '${companyName}' onboarded. Admin created successfully!`
    });
  } catch (error) {
    console.error('Create Tenant Error:', error);

    res.status(500).json({
      message: 'Failed to create company/admin'
    });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({
      email
    });

    if (userExists) {
      return res.status(400).json({
        message: 'Email already registered!'
      });
    }

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully!'
    });
  } catch (error) {
    console.error('Register Error:', error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});