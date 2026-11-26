import AttendanceHistory from "../components/AttendanceHistory";

// 📅 Staff: day-by-day attendance history for a month
export default function MyAttendance() {
  return (
    <AttendanceHistory
      endpoint="/attendance/mine"
      title="My attendance"
      subtitle="You're marked present automatically the first time you sign in each day."
    />
  );
}
