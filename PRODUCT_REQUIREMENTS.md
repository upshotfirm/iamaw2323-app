# IAMAW2323 App Meeting — Product Requirements (Draft)

## 1) Product Vision
Create a standalone mobile-first meeting app focused on **high-integrity live participation**, with strict anti-recording and attendance enforcement.

## 2) Roles and Permissions

### Member
- Join approved meetings.
- Use in-meeting features: hand raise, chat, emoji reactions.
- Must keep camera on during active meeting segments.

### Controller
- Start/stop streaming or meeting.
- Enable/disable screen share.
- Select or pin main feed/speaker view.
- Trigger meeting break mode (auto mute voice/video participation as configured).
- Enforce anti-recording and attendance policies in real time.

### Admin
- Full platform rights.
- Manage users, roles, access rules, and meeting policies.
- Validate active members and allow/deny participation.
- Can run controller actions when necessary.
- Access moderation and compliance logs.

## 3) Core Meeting Rules
1. **No recording allowed** in meetings.
2. If screen recording/capture software is detected, user is warned and removed from meeting based on policy.
3. Camera is mandatory during live attendance-required segments.
4. Face presence tracking must confirm the participant is physically present.
5. Only active/approved members can remain in the meeting.
6. Single active login session per account across mobile/desktop.

## 4) Functional Requirements

### 4.1 Authentication & Session Control
- Secure login with MFA-ready architecture.
- Single-session enforcement:
  - New login invalidates old session, or
  - Deny new login (configurable policy).
- Device/session dashboard for admins.

### 4.2 Meeting Lifecycle
- Controller has a dedicated “Start Meeting/Streaming” page.
- Meeting states:
  - Scheduled
  - Live
  - Break
  - Ended
- Host controls visible only to controller/admin.

### 4.3 Live Video & Feed Management
- Gallery view + active speaker view.
- Main feed auto-switch to active speaker.
- Manual override: controller can pin/select main feed.
- Screen share from controller (and optionally permitted users).

### 4.4 In-Meeting Engagement
- Hand raise queue.
- Text chat.
- Emoji reactions.
- Voting/polls (admin/controller launch and manage).

### 4.5 Break Mode
- Controller/admin can start break with explicit timer (e.g., 5/10/15 min).
- During break:
  - Chat remains open.
  - Voice/video auto-muted based on rule.
  - UI shows countdown and resume status.

### 4.6 Compliance & Moderation
- Anti-recording detection events (best-effort detection + policy actions).
- Presence confidence events (camera/face checks).
- Moderation actions: warn, mute, remove participant.
- Audit logs for admin review.

## 5) Non-Functional Requirements
- Mobile-first UX (iOS + Android), with optional desktop/web companion.
- Low-latency live audio/video.
- Secure transport and encrypted signaling/media where possible.
- Scalable backend for concurrent meetings.
- Privacy-by-design and clear consent notices for camera/face checks.

## 6) Suggested MVP Scope
For fast launch, prioritize:
1. Role-based access (member/controller/admin).
2. Start/stop meeting + video + screen share.
3. Main feed control and active speaker display.
4. Hand raise + chat + emoji.
5. Break mode with timer and auto mute behavior.
6. Single-login enforcement.
7. Basic anti-recording signals + manual moderation fallback.

## 7) Important Implementation Notes
- “Recording detection” is platform-limited; implement a layered approach:
  - OS-level detection where available.
  - App background/overlay monitoring where permitted.
  - Watermarking and strict policy enforcement.
- “Face tracking” should be treated as presence verification, not identity proof unless explicit biometric compliance is implemented.
- Include legal/privacy review early for biometric and surveillance-related features.

## 8) Next Step Deliverables
1. UX wireframes for:
   - Controller dashboard
   - Member meeting screen
   - Break mode
2. Technical architecture (real-time media stack + backend services).
3. Data model and API contract draft.
4. Security/privacy policy checklist.
5. Sprint plan for MVP (4–8 weeks).
