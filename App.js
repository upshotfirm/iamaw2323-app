import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';

const ROLES = ['member', 'controller', 'admin'];

const DEFAULT_PARTICIPANTS = [
  { id: 'p1', name: 'Anita', active: true, handRaised: false },
  { id: 'p2', name: 'James', active: true, handRaised: false },
  { id: 'p3', name: 'Sofia', active: false, handRaised: false }
];

export default function App() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('member');
  const [session, setSession] = useState(null);

  const [meetingLive, setMeetingLive] = useState(false);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [inBreak, setInBreak] = useState(false);
  const [chatText, setChatText] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [participants, setParticipants] = useState(DEFAULT_PARTICIPANTS);
  const [cameraOn, setCameraOn] = useState(true);
  const [faceDetected, setFaceDetected] = useState(true);
  const [recordingDetected, setRecordingDetected] = useState(false);
  const [mainFeed, setMainFeed] = useState('Auto (Active Speaker)');
  const [screenShareOn, setScreenShareOn] = useState(false);
  const [voteRunning, setVoteRunning] = useState(false);
  const [votes, setVotes] = useState({ yes: 0, no: 0 });

  const isPrivileged = role === 'controller' || role === 'admin';

  useEffect(() => {
    if (session && (!cameraOn || !faceDetected || recordingDetected)) {
      setSession(null);
      setMeetingLive(false);
      setInBreak(false);
      setScreenShareOn(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          text: 'System: You were removed due to meeting compliance rules.'
        }
      ]);
    }
  }, [cameraOn, faceDetected, recordingDetected, session]);

  const activeMembers = useMemo(
    () => participants.filter((p) => p.active),
    [participants]
  );

  const login = () => {
    if (!name.trim()) {
      return;
    }

    setSession({
      userName: name.trim(),
      role,
      createdAt: new Date().toISOString()
    });

    setChatMessages([
      {
        id: 'welcome',
        text: `System: ${name.trim()} joined as ${role}. Only one login session is active in this app instance.`
      }
    ]);
  };

  const logout = () => {
    setSession(null);
    setMeetingLive(false);
    setInBreak(false);
    setScreenShareOn(false);
  };

  const sendMessage = () => {
    if (!chatText.trim()) {
      return;
    }
    setChatMessages((prev) => [
      ...prev,
      { id: String(Date.now()), text: `${session.userName}: ${chatText.trim()}` }
    ]);
    setChatText('');
  };

  const toggleActive = (id) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const raiseHand = () => {
    setParticipants((prev) =>
      prev.map((p) =>
        p.name === session.userName ? { ...p, handRaised: !p.handRaised } : p
      )
    );
  };

  const castVote = (type) => {
    if (!voteRunning) {
      return;
    }
    setVotes((prev) => ({ ...prev, [type]: prev[type] + 1 }));
  };

  if (!session) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>IAMAW2323 App Meeting</Text>
          <Text style={styles.subtitle}>Standalone mobile meeting prototype</Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your display name"
          />

          <Text style={styles.sectionTitle}>Choose role</Text>
          <View style={styles.roleRow}>
            {ROLES.map((r) => (
              <Pressable
                key={r}
                style={[styles.pill, role === r && styles.pillActive]}
                onPress={() => setRole(r)}
              >
                <Text style={[styles.pillText, role === r && styles.pillTextActive]}>
                  {r}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.primaryBtn} onPress={login}>
            <Text style={styles.primaryBtnText}>Login</Text>
          </Pressable>

          <Text style={styles.smallMuted}>
            Policy: camera ON + face detected + no recording software.
          </Text>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollWrap}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome, {session.userName}</Text>
          <Text style={styles.subtitle}>Role: {session.role}</Text>

          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Meeting Status</Text>
            <Pressable style={styles.secondaryBtn} onPress={logout}>
              <Text style={styles.secondaryBtnText}>Logout</Text>
            </Pressable>
          </View>

          <Text style={styles.badge}>{meetingLive ? (inBreak ? 'Break' : 'Live') : 'Not started'}</Text>

          {isPrivileged && (
            <View>
              <Pressable
                style={styles.primaryBtn}
                onPress={() => {
                  setMeetingLive((prev) => !prev);
                  setInBreak(false);
                }}
              >
                <Text style={styles.primaryBtnText}>{meetingLive ? 'End Meeting' : 'Start Meeting'}</Text>
              </Pressable>

              <View style={styles.rowBetween}>
                <Text>Screen Share</Text>
                <Switch value={screenShareOn} onValueChange={setScreenShareOn} />
              </View>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Compliance</Text>
          <View style={styles.rowBetween}>
            <Text>Camera ON (required)</Text>
            <Switch value={cameraOn} onValueChange={setCameraOn} />
          </View>
          <View style={styles.rowBetween}>
            <Text>Face Detected</Text>
            <Switch value={faceDetected} onValueChange={setFaceDetected} />
          </View>
          <View style={styles.rowBetween}>
            <Text>Recording Software Detected</Text>
            <Switch value={recordingDetected} onValueChange={setRecordingDetected} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Main Feed</Text>
          <Text style={styles.smallMuted}>Current: {mainFeed}</Text>
          {isPrivileged && (
            <View style={styles.roleRow}>
              {['Auto (Active Speaker)', ...activeMembers.map((m) => m.name)].map((feed) => (
                <Pressable
                  key={feed}
                  onPress={() => setMainFeed(feed)}
                  style={[styles.pill, mainFeed === feed && styles.pillActive]}
                >
                  <Text style={[styles.pillText, mainFeed === feed && styles.pillTextActive]}>{feed}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Members</Text>
          {participants.map((p) => (
            <View key={p.id} style={styles.rowBetween}>
              <Text>
                {p.name} {p.handRaised ? '✋' : ''}
              </Text>
              {isPrivileged ? (
                <Pressable style={styles.secondaryBtn} onPress={() => toggleActive(p.id)}>
                  <Text style={styles.secondaryBtnText}>{p.active ? 'Set Inactive' : 'Allow Join'}</Text>
                </Pressable>
              ) : (
                <Text style={styles.smallMuted}>{p.active ? 'Active' : 'Inactive'}</Text>
              )}
            </View>
          ))}

          {role === 'member' && (
            <Pressable style={styles.primaryBtn} onPress={raiseHand}>
              <Text style={styles.primaryBtnText}>Raise / Lower Hand</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Chat + Emoji</Text>
          <View style={styles.emojiRow}>
            {['👍', '👏', '🔥', '✅'].map((emoji) => (
              <Pressable
                key={emoji}
                style={styles.pill}
                onPress={() =>
                  setChatMessages((prev) => [
                    ...prev,
                    { id: String(Date.now() + Math.random()), text: `${session.userName}: ${emoji}` }
                  ])
                }
              >
                <Text>{emoji}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.chatInput]}
              value={chatText}
              onChangeText={setChatText}
              placeholder="Type message"
            />
            <Pressable style={styles.secondaryBtn} onPress={sendMessage}>
              <Text style={styles.secondaryBtnText}>Send</Text>
            </Pressable>
          </View>

          <View style={styles.chatBox}>
            {chatMessages.slice(-6).map((m) => (
              <Text key={m.id} style={styles.chatLine}>
                {m.text}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Voting</Text>
          {isPrivileged && (
            <Pressable
              style={styles.secondaryBtn}
              onPress={() => {
                setVoteRunning((prev) => !prev);
                setVotes({ yes: 0, no: 0 });
              }}
            >
              <Text style={styles.secondaryBtnText}>{voteRunning ? 'Stop Vote' : 'Start Vote'}</Text>
            </Pressable>
          )}
          <View style={styles.row}>
            <Pressable style={styles.pill} onPress={() => castVote('yes')}>
              <Text>Vote Yes</Text>
            </Pressable>
            <Pressable style={styles.pill} onPress={() => castVote('no')}>
              <Text>Vote No</Text>
            </Pressable>
          </View>
          <Text style={styles.smallMuted}>Results: Yes {votes.yes} / No {votes.no}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Break Mode</Text>
          {isPrivileged ? (
            <>
              <View style={styles.roleRow}>
                {[5, 10, 15].map((minutes) => (
                  <Pressable
                    key={minutes}
                    style={[styles.pill, breakMinutes === minutes && styles.pillActive]}
                    onPress={() => setBreakMinutes(minutes)}
                  >
                    <Text style={[styles.pillText, breakMinutes === minutes && styles.pillTextActive]}>
                      {minutes} min
                    </Text>
                  </Pressable>
                ))}
              </View>
              <Pressable style={styles.primaryBtn} onPress={() => setInBreak((prev) => !prev)}>
                <Text style={styles.primaryBtnText}>{inBreak ? 'Resume Meeting' : 'Start Break'}</Text>
              </Pressable>
            </>
          ) : (
            <Text style={styles.smallMuted}>Controller/Admin can trigger break mode.</Text>
          )}
          <Text style={styles.smallMuted}>
            {inBreak
              ? `Break running (${breakMinutes} min). Chat is open; voice/video are auto-muted by policy.`
              : 'No active break.'}
          </Text>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff'
  },
  scrollWrap: {
    padding: 16,
    gap: 12
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a'
  },
  subtitle: {
    fontSize: 14,
    color: '#475569'
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b'
  },
  smallMuted: {
    fontSize: 12,
    color: '#64748b'
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  roleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center'
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '700'
  },
  secondaryBtn: {
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center'
  },
  secondaryBtnText: {
    color: '#0f172a',
    fontWeight: '600'
  },
  pill: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10
  },
  pillActive: {
    backgroundColor: '#1d4ed8',
    borderColor: '#1d4ed8'
  },
  pillText: {
    color: '#0f172a'
  },
  pillTextActive: {
    color: '#fff'
  },
  chatBox: {
    maxHeight: 120,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 8,
    gap: 6,
    backgroundColor: '#f8fafc'
  },
  chatLine: {
    fontSize: 12,
    color: '#0f172a'
  },
  chatInput: {
    flex: 1
  },
  badge: {
    fontSize: 13,
    color: '#1e40af',
    fontWeight: '700'
  },
  emojiRow: {
    flexDirection: 'row',
    gap: 8
  }
});
