# Academy System Documentation

## Overview

The Academy is BitNexus's comprehensive learning and education hub, designed to help users learn the platform, understand passive income strategies, and achieve economic freedom. It combines live interactive sessions, self-paced courses, and community learning.

## Core Features

### 1. Live Zoom Meetings

**Purpose**: Real-time interactive learning sessions with instructors and peers.

**Features**:
- **Scheduled Sessions**: Regular weekly workshops on different topics
- **Interactive Learning**: Live Q&A, demonstrations, and group activities
- **Expert Instructors**: Experienced users and platform experts as teachers
- **Recorded Sessions**: All meetings recorded and available for replay
- **Calendar Integration**: Easy scheduling and reminders
- **Join Links**: One-click access to Zoom rooms

**Session Types**:
- **Weekly Workshops**: Regular topic-focused sessions
- **Tool Deep-Dives**: In-depth exploration of specific tools
- **Strategy Sessions**: Passive income strategies and tactics
- **Q&A Sessions**: Open question and answer periods
- **Guest Speakers**: Industry experts and successful users
- **Community Events**: Group learning and networking

### 2. Course Library

**Purpose**: Self-paced structured learning paths.

**Course Structure**:
- **Modules**: Organized learning units
- **Lessons**: Individual topics within modules
- **Videos**: Pre-recorded video content
- **Text Guides**: Written documentation
- **Exercises**: Hands-on practice activities
- **Quizzes**: Knowledge validation
- **Certifications**: Completion recognition

**Course Categories**:
- Platform Basics
- Tool Mastery
- Passive Income Strategies
- Network Building
- Content Creation
- **Social Media Mastery**
  - Social content creation
  - Channel management
  - Multi-platform strategies
- **Affiliate Marketing Excellence**
  - Best practices and advanced strategies
  - Product selection and evaluation
  - Conversion optimization
- **Crypto & Trading**
  - Crypto bots and automated trading
  - Risk management
  - Performance optimization
- **Product Knowledge**
  - Different affiliate product types
  - Product evaluation methods
  - Market analysis
- Advanced Techniques

### 3. Event Schedule

**Purpose**: Calendar of all upcoming learning events.

**Features**:
- **Upcoming Events**: List of scheduled Zoom meetings
- **Event Details**: Topic, time, host, description
- **Join Links**: Direct access to Zoom rooms
- **Reminders**: Notifications before events
- **Past Events**: Archive of completed sessions
- **Filtering**: By topic, date, instructor

### 4. Learning Progress

**Purpose**: Track user's educational journey.

**Features**:
- **Course Progress**: Completion percentage per course
- **Completed Lessons**: Track finished content
- **Certifications Earned**: Display earned badges
- **Time Spent**: Learning time analytics
- **Achievements**: Milestones and accomplishments

## Implementation

### Academy Page Structure

```tsx
// src/react-app/pages/Academy.tsx

export default function AcademyPage() {
  return (
    <div className="p-4 pb-24 space-y-6 lg:grid lg:grid-cols-3 lg:gap-6">
      {/* Live Events Section */}
      <section className="lg:col-span-2">
        <h2>Upcoming Live Sessions</h2>
        <EventCalendar />
        <UpcomingMeetings />
      </section>

      {/* Course Library Section */}
      <section className="lg:col-span-1">
        <h2>Course Library</h2>
        <CourseList />
        <LearningProgress />
      </section>

      {/* Recorded Sessions */}
      <section className="lg:col-span-3">
        <h2>Recorded Sessions</h2>
        <SessionArchive />
      </section>
    </div>
  );
}
```

### Zoom Integration

**API Endpoints**:
- `GET /api/academy/events` - List upcoming events
- `GET /api/academy/events/:id` - Event details
- `POST /api/academy/events/:id/join` - Get Zoom join link
- `GET /api/academy/recordings` - List recorded sessions
- `GET /api/academy/courses` - List available courses
- `GET /api/academy/courses/:id` - Course details
- `GET /api/academy/progress` - User learning progress

**Zoom Meeting Data Structure**:
```typescript
interface ZoomEvent {
  id: string;
  title: string;
  description: string;
  topic: string;
  host: {
    id: string;
    name: string;
    avatar?: string;
  };
  scheduledAt: string; // ISO datetime
  duration: number; // minutes
  zoomRoomId: string;
  joinUrl: string;
  recordingUrl?: string; // Available after session
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  attendees?: number;
  maxAttendees?: number;
}
```

### Event Calendar Component

```tsx
// src/react-app/components/EventCalendar.tsx

export default function EventCalendar() {
  const { events, loading } = useAcademyEvents();

  return (
    <div className="bg-bg-card rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4">Upcoming Events</h3>
      {events.map(event => (
        <EventCard
          key={event.id}
          event={event}
          onJoin={() => handleJoinMeeting(event.joinUrl)}
        />
      ))}
    </div>
  );
}
```

### Course Library Component

```tsx
// src/react-app/components/CourseLibrary.tsx

export default function CourseLibrary() {
  const { courses, progress } = useCourses();

  return (
    <div className="space-y-4">
      {courses.map(course => (
        <CourseCard
          key={course.id}
          course={course}
          progress={progress[course.id]}
        />
      ))}
    </div>
  );
}
```

## User Experience

### Discovering Content

1. **Browse Events**: View upcoming Zoom meetings
2. **Filter by Topic**: Find relevant sessions
3. **View Schedule**: See calendar of events
4. **Join Meeting**: One-click access to Zoom

### Participating in Live Sessions

1. **RSVP**: Indicate attendance (optional)
2. **Set Reminder**: Get notified before event
3. **Join Meeting**: Click join link at scheduled time
4. **Participate**: Ask questions, interact with instructor
5. **Access Recording**: Watch replay if missed live session

### Taking Courses

1. **Enroll**: Start a course
2. **Progress Through Modules**: Complete lessons in order
3. **Watch Videos**: View video content
4. **Complete Exercises**: Practice what you learn
5. **Take Quizzes**: Validate understanding
6. **Earn Certification**: Get recognized for completion

### Tracking Progress

- **Dashboard**: Overview of learning progress
- **Course Progress**: See completion status
- **Time Tracking**: Monitor learning time
- **Achievements**: View earned badges
- **Certifications**: Display certificates

## Content Management

### Event Creation

**Admin/Instructor Flow**:
1. Create event with details
2. Set Zoom meeting details
3. Schedule date/time
4. Publish to Academy
5. Send notifications to users

### Course Creation

**Admin/Instructor Flow**:
1. Create course structure
2. Add modules and lessons
3. Upload video content
4. Write text guides
5. Create exercises and quizzes
6. Publish course

## Integration with Other Features

### Alliance Integration

- **Team Training**: Alliance leaders can schedule team training sessions
- **Group Learning**: Alliance members can learn together
- **Progress Sharing**: Share learning progress with team

### Creator Command Integration

- **Content Creation Courses**: Learn how to use Creator Command
- **Best Practices**: Content creation strategies
- **Case Studies**: Successful content examples

### Marketplace Integration

- **Product Evaluation**: Learn how to evaluate products
- **Grade System**: Understand product grading
- **Selection Strategies**: How to choose products

## Best Practices

1. **Regular Schedule**: Maintain consistent meeting times
2. **Quality Content**: Ensure high-quality educational material
3. **Interactive Elements**: Engage users actively
4. **Record Everything**: Make all sessions available for replay
5. **Progress Tracking**: Help users see their advancement
6. **Community Building**: Foster peer-to-peer learning
7. **Expert Instructors**: Use experienced, knowledgeable teachers
8. **Feedback Loop**: Gather and act on user feedback

## Success Metrics

- **Event Attendance**: Number of users joining live sessions
- **Course Completion**: % of users completing courses
- **Learning Progress**: Average progress through content
- **User Satisfaction**: Feedback on Academy content
- **Knowledge Retention**: Quiz scores and assessments
- **Economic Impact**: Correlation between learning and income

---

**Related Documentation**:
- [Educational Guide](./educational-guide.md)
- [Component Guide](./component-guide.md)
- [API Integration](./api-integration.md)

---

**Last Updated**: December 4, 2025

