import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { UserContext } from '@/lib/User';

// ─── Static mock data — replace with API calls ────────────────────────────────
const LEADERBOARD = [
  { id: 1, name: 'Manul Gaddam',     handle: 'manulgaddam',    points: 380, rank: 1 },
  { id: 2, name: 'Sai Kattari',      handle: 'saikattari',     points: 160, rank: 2 },
  { id: 3, name: 'Chandu Yadavalli', handle: 'chanduyadavalli',points: 150, rank: 3 },
  { id: 4, name: 'Akhil Katla',      handle: 'akhilkatla',     points: 130, rank: 4 },
];

const NAV_ITEMS = [
  { label: 'Classes',     icon: '🎥', bg: '#eff6ff', route: '/dashboard/classes'     },
  { label: 'Recordings',  icon: '📋', bg: '#f5f3ff', route: '/dashboard/recordings'  },
  { label: 'Notes',       icon: '📗', bg: '#f0fdf4', route: '/dashboard/notes'       },
  { label: 'Assignments', icon: '📝', bg: '#fff7ed', route: '/dashboard/assignments', active: true },
  { label: 'Projects',    icon: '📁', bg: '#fef2f2', route: '/dashboard/projects'    },
  { label: 'Rewards',     icon: '🎁', bg: '#fdf4ff', route: '/dashboard/rewards'     },
  { label: 'Support',     icon: '❓', bg: '#eff6ff', route: '/dashboard/support'     },
  { label: 'Placements',  icon: '💼', bg: '#f0fdf4', route: '/dashboard/placements'  },
];

const RANK_COLORS = {
  1: 'linear-gradient(135deg,#f59e0b,#d97706)',
  2: 'linear-gradient(135deg,#9ca3af,#6b7280)',
  3: 'linear-gradient(135deg,#cd7c3b,#b45309)',
  4: 'linear-gradient(135deg,#6366f1,#4f46e5)',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function initials(name = '') {
  return name.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('');
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatBox({ icon, label, value, bg, iconBg, color }) {
  return (
    <div style={{ background: bg, borderRadius: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 500, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>
          {label}
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color, lineHeight: 1 }}>
          {value}
        </div>
      </div>
    </div>
  );
}

function LeaderboardRow({ entry }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px',
      borderBottom: '0.5px solid #f0f0f0',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: RANK_COLORS[entry.rank] || RANK_COLORS[4],
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
      }}>
        {initials(entry.name)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#111' }}>{entry.name}</p>
        <p style={{ margin: 0, fontSize: 11, color: '#9ca3af' }}>@{entry.handle}</p>
      </div>
      <div style={{ textAlign: 'right' }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#111' }}>Rank {entry.rank}</p>
        <p style={{ margin: 0, fontSize: 11, color: '#9ca3af' }}>{entry.points} points</p>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function CourseDashboard() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const {course_url} = useParams();

  const [course, setCourse] = React.useState(null);
   const getCourse = async () => {
     try {
       const response = await axios.post(`https://xceededge.com/get-course-dashboard.php`,{course_url:course_url,session:user.session},{
         headers: {
           'Content-Type': 'application/json'}});
        if(response.data.status === 'success'){
          setCourse(response.data.course);
        }
      } catch (error) {
        console.error('Error fetching course details:', error);
      }
    };
    useEffect(() => {
      getCourse();
    }, [course_url]);

  const name       = user?.full_name    || 'Student';
  const studentId  = user?.id           || '—';
  const course     = user?.course_title || 'Ethical Hacking and Cyber Security Specialization';
  const credits    = user?.credits      || 2730;
  const badges     = user?.badges       || 1;
  const teamId     = user?.team_id      || 1;
  const rank       = user?.rank         || 19;
  const points     = user?.total_points || 0;

  const cardStyle = {
    background: '#fff',
    border: '0.5px solid #e5e7eb',
    borderRadius: 14,
    overflow: 'hidden',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: 16,
        padding: 16,
        boxSizing: 'border-box',
        width: '100%',
        background: '#f9fafb',
        minHeight: '100vh',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* ── LEFT COLUMN ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Profile Card */}
        <div style={cardStyle}>
          <div style={{ padding: '20px 20px 14px' }}>

            {/* Top row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 12,
                  background: 'linear-gradient(135deg,#667eea,#764ba2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, color: '#fff',
                }}>
                  {user?.avatar
                    ? <img src={user.avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }} />
                    : initials(name)
                  }
                </div>
                {/* Star */}
                <div style={{
                  position: 'absolute', top: -6, left: -6, width: 20, height: 20,
                  background: '#f59e0b', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #fff', fontSize: 10,
                }}>★</div>
                {/* Online */}
                <div style={{
                  position: 'absolute', bottom: 2, right: 2, width: 12, height: 12,
                  background: '#22c55e', borderRadius: '50%', border: '2px solid #fff',
                }} />
              </div>

              {/* Info */}
              <div>
                <p style={{ margin: '0 0 3px', fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: '#111' }}>
                  {name}
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    background: '#ede9fe', color: '#7c3aed',
                    fontSize: 10, fontWeight: 600, padding: '1px 8px',
                    borderRadius: 20, marginLeft: 8, letterSpacing: '.03em',
                  }}>PRO</span>
                </p>
                <p style={{ margin: '0 0 3px', fontSize: 13, color: '#6b7280' }}>{course}</p>
                <p style={{ margin: '0 0 6px', fontSize: 12, color: '#9ca3af' }}>Student ID: {studentId}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 500, color: '#16a34a' }}>
                  <div style={{ width: 7, height: 7, background: '#22c55e', borderRadius: '50%' }} />
                  Active Student
                </div>
              </div>
            </div>

            {/* Divider */}
            <div style={{ borderTop: '0.5px solid #f0f0f0', marginBottom: 14 }} />

            {/* Stats 2x2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <StatBox icon="👤" label="Team ID"  value={teamId}  bg="#eff6ff" iconBg="#dbeafe" color="#2563eb" />
              <StatBox icon="🔗" label="Credits"  value={credits} bg="#fffbeb" iconBg="#fef3c7" color="#d97706" />
              <StatBox icon="🏅" label="Badges"   value={badges}  bg="#f5f3ff" iconBg="#ede9fe" color="#7c3aed" />
              <div
                style={{ background: '#f0fdf4', borderRadius: 10, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
                onClick={() => window.open('/api/download-id/' + studentId, '_blank')}
              >
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🪪</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>ID Card</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#16a34a' }}>⬇ Download ID</div>
                </div>
              </div>
            </div>

            {/* Footer meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, paddingTop: 12, borderTop: '0.5px solid #f0f0f0' }}>
              {[
                { dot: '#22c55e', text: 'Profile updated recently' },
                { dot: '#3b82f6', text: `Rank: ${rank}` },
                { dot: '#a855f7', text: `Total Points: ${points}` },
              ].map(({ dot, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: dot, flexShrink: 0 }} />
                  {text}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Nav Grid */}
        <div style={cardStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
            {NAV_ITEMS.map((item, i) => (
              <div
                key={item.label}
                onClick={() => navigate(item.route)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  padding: '16px 8px', cursor: 'pointer',
                  borderRight: (i + 1) % 4 !== 0 ? '0.5px solid #f0f0f0' : 'none',
                  borderBottom: i < 4 ? '0.5px solid #f0f0f0' : 'none',
                  background: item.active ? '#fff7ed' : 'transparent',
                  transition: 'background .15s',
                }}
                onMouseEnter={e => { if (!item.active) e.currentTarget.style.background = '#f9fafb'; }}
                onMouseLeave={e => { if (!item.active) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                  {item.icon}
                </div>
                <span style={{ fontSize: 12, fontWeight: 500, color: item.active ? '#ea580c' : '#111' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── RIGHT COLUMN ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Hero Banner */}
        <div style={{ ...cardStyle, display: 'flex', minHeight: 130, background: 'linear-gradient(135deg,#1e3a5f 0%,#0f2345 100%)' }}>
          <div style={{ flex: 1, padding: '20px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <p style={{ margin: '0 0 6px', fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>
                Become Job Ready!
              </p>
              <p style={{ margin: '0 0 14px', fontSize: 12, color: 'rgba(255,255,255,.65)', lineHeight: 1.5 }}>
                Learn skills that help you crack your dream job and earn extra points for every successful milestone.
              </p>
            </div>
            <button
              onClick={() => navigate('/courses')}
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: '#3b82f6', color: '#fff', fontSize: 12, fontWeight: 600,
                borderRadius: 20, padding: '6px 16px', border: 'none', cursor: 'pointer', width: 'fit-content',
              }}
            >
              Start Now
            </button>
          </div>
          <div style={{ width: 80, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontSize: 56, paddingBottom: 4 }}>
            👩‍💼
          </div>
        </div>

        {/* Leaderboard */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px 12px' }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: '#111' }}>Leaderboard</span>
            <span style={{ fontSize: 12, color: '#9ca3af', cursor: 'pointer' }} onClick={() => navigate('/leaderboard')}>View all</span>
          </div>
          <div style={{ borderTop: '0.5px solid #f0f0f0' }} />
          {LEADERBOARD.map((entry, i) => (
            <LeaderboardRow key={entry.id} entry={entry} isLast={i === LEADERBOARD.length - 1} />
          ))}
        </div>

        {/* Certificates Banner */}
        <div style={{ ...cardStyle, display: 'flex', minHeight: 110, background: 'linear-gradient(135deg,#1a1a2e 0%,#0d0d1a 100%)' }}>
          <div style={{ flex: 1, padding: '18px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <p style={{ margin: '0 0 6px', fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>
                Earn Course Certificates
              </p>
              <p style={{ margin: '0 0 14px', fontSize: 12, color: 'rgba(255,255,255,.6)', lineHeight: 1.5 }}>
                Add an X-Factor to your resume by earning course certificates. Take up tests and showcase your talents.
              </p>
            </div>
            <button
              onClick={() => navigate('/certificates')}
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', color: '#22d3ee', fontSize: 12, fontWeight: 600,
                borderRadius: 20, padding: '5px 14px', border: '1px solid #22d3ee',
                cursor: 'pointer', width: 'fit-content',
              }}
            >
              Get Certified Now
            </button>
          </div>
          <div style={{ width: 70, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontSize: 52, paddingBottom: 4 }}>
            👩‍🎓
          </div>
        </div>

      </div>
    </motion.div>
  );
}