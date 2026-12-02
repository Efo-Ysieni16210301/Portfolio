import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpenCheck, Database, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Debre Genet E-Learning Platform — Case Study",
  description:
    "Engineering decisions behind Debre Genet: role-based access, academic relationships, enrollment approval, attendance, and student progress.",
};

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Prisma ORM",
  "Neon",
  "Tailwind CSS",
  "Vercel",
];

const roles = ["Student", "Teacher", "Parent", "Administrator"];

const challenges = [
  {
    challenge: "Role-based access control",
    detail:
      "A role alone does not establish access to a specific course, class, learner, or record. Parent and teacher access is also relationship-dependent.",
    response:
      "Treat the role as one authorization input, then check the actor’s relationship to the requested resource at the operation boundary. This is more precise than UI-only role gating, but requires consistent checks across routes and mutations.",
  },
  {
    challenge: "Educational workflows",
    detail:
      "Academic years, grades, sections, courses, and assignments change on different timelines and should not be collapsed into course metadata.",
    response:
      "Keep these concepts explicit and relate them through assignments and enrollments. This adds relational joins but makes academic ownership and history queryable.",
  },
  {
    challenge: "Parent–student relationships",
    detail:
      "A parent needs a scoped view of a learner’s activity. Sharing a role or exposing a student account would grant too much access.",
    response:
      "Represent the link explicitly and resolve monitoring queries through that relationship. This makes access auditable and avoids treating parent status as access to every learner.",
  },
  {
    challenge: "Learning analytics",
    detail:
      "Progress combines different signals—assessment attempts, lesson activity, and attendance—with different meanings and update rates.",
    response:
      "Keep source records distinct and define each metric’s scope and denominator before aggregation. Derived views avoid stale duplicated totals but can cost more to compute.",
  },
  {
    challenge: "Attendance recording",
    detail:
      "A scheduled class session is not the same entity as a learner’s attendance at that session. Retries or repeated submissions can also duplicate records.",
    response:
      "Separate session metadata from per-student records and constrain records by session and learner. This supports class-level rollups and gives duplicate prevention a natural key.",
  },
  {
    challenge: "Secure course enrollment",
    detail:
      "A course code identifies a course but should not silently grant access when enrollment requires review.",
    response:
      "Persist a request separately from the active enrollment. This preserves the approval decision and avoids confusing discovery credentials with authorization.",
  },
  {
    challenge: "Scalable data model",
    detail:
      "The domain spans durable academic structure, learning activity, access relationships, and communication, with many cross-entity queries.",
    response:
      "Use PostgreSQL for relational constraints and Prisma for typed schema access. The tradeoff is deliberate schema evolution and join design in exchange for referential integrity across workflows.",
  },
];

const modelGroups = [
  {
    title: "Identity and access",
    models: "User · ParentLink · Notification",
    detail: "Identity records, explicit monitoring relationships, and user-facing updates.",
  },
  {
    title: "Academic structure",
    models: "AcademicYear · GradeLevel · ClassSection",
    detail: "Academic context separated from course content and individual enrollment.",
  },
  {
    title: "Courses and enrollment",
    models: "Course · Lesson · Enrollment · EnrollmentRequest · CourseAssignment",
    detail: "Content, pending access decisions, active participation, and teaching ownership.",
  },
  {
    title: "Assessment and outcomes",
    models: "Quiz · QuizAttempt · Certificate",
    detail: "Assessment definitions, learner submissions, and completion outcomes.",
  },
  {
    title: "Attendance",
    models: "AttendanceSession · AttendanceRecord",
    detail: "Session-level context separated from each learner’s attendance state.",
  },
];

export default function DebreGenetCaseStudy() {
  return (
    <main className="case-study-page">
      <header className="case-study-nav">
        <Link className="case-study-back" href="/#projects">
          <ArrowLeft size={16} /> Back to selected work
        </Link>
        <span>ENGINEERING CASE STUDY</span>
      </header>

      <section className="case-study-hero">
        <div className="case-study-hero-inner">
          <div className="case-study-eyebrow">
            <span>SYSTEM DESIGN</span>
            <span>LEARNING MANAGEMENT</span>
          </div>
          <h1>Debre Genet<br />E-Learning Platform</h1>
          <p className="case-study-deck">
            Engineering a learning platform for Sunday School with explicit access rules,
            academic relationships, enrollment decisions, and learner activity records.
          </p>
          <div className="case-study-actions">
            <a className="case-study-primary" href="https://debre-genet-elearning.vercel.app/" target="_blank" rel="noreferrer">
              Visit the live platform <ArrowUpRight size={16} />
            </a>
            <a className="case-study-secondary" href="#architecture">Architecture and data model</a>
          </div>
          <div className="case-study-tech-stack" aria-label="Technology stack">
            {stack.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="case-study-meta">
            <div><span>APPLICATION</span><strong>Next.js · TypeScript</strong></div>
            <div><span>PERSISTENCE</span><strong>PostgreSQL · Prisma</strong></div>
            <div><span>DOMAIN</span><strong>30+ relational models</strong></div>
            <div><span>DEPLOYMENT</span><strong>Vercel · Neon</strong></div>
          </div>
        </div>
      </section>

      <div className="case-study-layout">
        <aside className="case-study-rail">
          <span>CASE FILE / 01</span>
          <p>Architecture review<br />Learning systems</p>
          <nav className="case-study-toc" aria-label="Case study contents">
            <a href="#executive-summary">Summary</a>
            <a href="#problem">Problem</a>
            <a href="#goals">Goals</a>
            <a href="#solution">Workflow</a>
            <a href="#architecture">Architecture</a>
            <a href="#database">Data model</a>
            <a href="#features">Features</a>
            <a href="#challenges">Challenges</a>
            <a href="#implementation">Implementation</a>
            <a href="#outcomes">Outcomes</a>
            <a href="#lessons">Lessons</a>
            <a href="#future">Roadmap</a>
          </nav>
          <a href="https://debre-genet-elearning.vercel.app/" target="_blank" rel="noreferrer">
            Open live site <ArrowUpRight size={14} />
          </a>
        </aside>

        <article className="case-study-content">
          <section className="case-study-section" id="executive-summary">
            <span className="case-study-index">01 / EXECUTIVE SUMMARY</span>
            <h2>Academic operations and learning activity share one domain model.</h2>
            <p>
              Debre Genet is a learning management system built initially for Sunday School.
              It supports students, teachers, parents, and administrators, and models course
              delivery alongside academic structure and student monitoring.
            </p>
            <p>
              The domain includes course-code requests and approval, academic years, grade
              levels, class sections, assignments, lessons, quizzes, attendance, certificates,
              notifications, and progress analytics. PostgreSQL and Prisma provide the
              relational persistence layer; Neon hosts the database and Vercel hosts the app.
            </p>
            <div className="case-study-callout">
              <BookOpenCheck size={23} />
              <p><strong>Primary design constraint</strong> Keep role, resource ownership, academic membership, and workflow status distinct. They answer different authorization and reporting questions.</p>
            </div>
          </section>

          <section className="case-study-section" id="problem">
            <span className="case-study-index">02 / PROBLEM STATEMENT</span>
            <h2>Access depends on role and academic relationship.</h2>
            <p>
              Students need access to assigned learning material and their own progress.
              Teachers manage instruction and assess learners in their assigned context.
              Parents monitor linked students, while administrators manage the academic
              structure and approvals.
            </p>
            <p>
              A global role check alone cannot answer whether a teacher owns a course, a
              student belongs to a section, or a parent is linked to a particular learner.
              These relationships must be represented in data and checked by operations that
              read or mutate the corresponding records.
            </p>
            <div className="case-study-role-grid">
              {roles.map((role, index) => (
                <div className="case-study-role" key={role}>
                  <span>0{index + 1}</span><strong>{role}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="goals">
            <span className="case-study-index">03 / PROJECT GOALS</span>
            <h2>Translate the domain rules into system requirements.</h2>
            <ul className="case-study-check-list">
              <li>Enforce role- and relationship-aware authorization for student, teacher, parent, and administrator operations.</li>
              <li>Treat a course code as a request input, not as proof of approved enrollment.</li>
              <li>Keep academic year, grade, section, course, and assignment relationships explicit.</li>
              <li>Separate attendance sessions from per-student attendance records.</li>
              <li>Connect parent monitoring to an explicit parent–student link.</li>
              <li>Preserve source assessment and attendance records so progress indicators can be explained.</li>
            </ul>
          </section>

          <section className="case-study-section" id="solution">
            <span className="case-study-index">04 / SOLUTION OVERVIEW</span>
            <h2>Model the workflow as state transitions.</h2>
            <p>
              A learner discovers a course and submits a request using its code. The request
              remains distinct from an approved enrollment. Once enrolled, the learner’s
              activity is represented through lesson access, quiz attempts, and attendance;
              progress views should be derived from those records rather than from the request
              itself.
            </p>
            <div className="case-study-flow" aria-label="Learning platform workflow">
              {[
                ["01", "Organize", "Academic year, grade, section, and assignment records"],
                ["02", "Request", "Course-code request recorded separately from enrollment"],
                ["03", "Approve", "Authorized decision transitions request to enrollment"],
                ["04", "Record activity", "Lessons, quiz attempts, attendance, and outcomes"],
              ].map(([number, title, detail]) => (
                <div className="case-study-flow-step" key={number}>
                  <span>{number}</span><strong>{title}</strong><p>{detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="architecture">
            <span className="case-study-index">05 / SYSTEM ARCHITECTURE</span>
            <h2>Relational persistence fits the academic relationships.</h2>
            <p>
              The application uses Next.js, React, and TypeScript. Prisma maps the domain to
              PostgreSQL, hosted on Neon; Vercel hosts the application. A relational store
              fits the core access paths: a student’s enrollment belongs to a course, a
              course is assigned within academic context, and activity records belong to
              learners and teaching sessions.
            </p>
            <div className="case-study-architecture">
              <div><span>01 / EXPERIENCE</span><strong>Next.js · React · Tailwind CSS</strong><p>Student, teacher, parent, and administrative interfaces.</p></div>
              <div><span>02 / APPLICATION</span><strong>TypeScript · Prisma ORM</strong><p>Typed access to domain entities and their relationships.</p></div>
              <div><span>03 / PERSISTENCE</span><strong>PostgreSQL · Neon Database</strong><p>Relational storage for academic structure and learning activity.</p></div>
              <div><span>04 / DELIVERY</span><strong>Vercel</strong><p>Application deployment.</p></div>
            </div>
            <p className="case-study-caption">
              The available project details do not specify API topology, caching, or
              deployment internals; this diagram describes the named stack and its roles.
            </p>
          </section>

          <section className="case-study-section" id="database">
            <span className="case-study-index">06 / DATABASE DESIGN</span>
            <h2>Why the schema uses more than 30 models.</h2>
            <p>
              The schema contains more than 30 relational models. The key tradeoff is
              explicitness versus query complexity: separating academic structure,
              enrollment, attempts, and attendance requires joins, but prevents one
              overloaded record from carrying unrelated lifecycle state.
            </p>
            <div className="case-study-models">
              {modelGroups.map((group) => (
                <div className="case-study-model-group" key={group.title}>
                  <Database size={17} />
                  <div><strong>{group.title}</strong><p>{group.models}</p><small>{group.detail}</small></div>
                </div>
              ))}
            </div>
            <p className="case-study-caption">
              These are representative model groups, not a complete schema. Prisma schema
              constraints, indexes, and migration details are not reproduced here.
            </p>
          </section>

          <section className="case-study-section" id="features">
            <span className="case-study-index">07 / KEY FEATURES</span>
            <h2>Features map to separate domain responsibilities.</h2>
            <div className="case-study-feature-grid">
              <div><ShieldCheck size={20} /><strong>Authorization</strong><p>Four roles, with access scoped to relevant users and academic resources.</p></div>
              <div><BookOpenCheck size={20} /><strong>Academic structure</strong><p>Academic years, grades, sections, courses, and teacher assignments.</p></div>
              <div><BookOpenCheck size={20} /><strong>Instruction and assessment</strong><p>Lessons, live sessions, announcements, and five question formats.</p></div>
              <div><Database size={20} /><strong>Activity records</strong><p>Quiz attempts, attendance, progress indicators, and certificates.</p></div>
              <div><ShieldCheck size={20} /><strong>Parent access</strong><p>Monitoring through explicit parent–student relationships.</p></div>
              <div><ArrowUpRight size={20} /><strong>Notifications</strong><p>Updates associated with learning and administrative activity.</p></div>
            </div>
            <div className="case-study-question-types">
              <span>ASSESSMENT FORMATS</span>
              <p>Single choice <i /> True/false <i /> Short answer <i /> Matching <i /> Explanatory</p>
            </div>
          </section>

          <section className="case-study-section" id="challenges">
            <span className="case-study-index">08 / TECHNICAL CHALLENGES</span>
            <h2>Choose explicit state and relationship boundaries.</h2>
            <div className="case-study-challenges">
              {challenges.map((item, index) => (
                <div className="case-study-challenge" key={item.challenge}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{item.challenge}</h3>
                    <p>{item.detail}</p>
                    <strong>Design decision and tradeoff</strong>
                    <p>{item.response}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="implementation">
            <span className="case-study-index">09 / IMPLEMENTATION DETAILS</span>
            <h2>Preserve the distinction between identity, request, and activity.</h2>
            <div className="case-study-implementation">
              <div><span>01</span><h3>Authorize by role and resource</h3><p>Role establishes the kind of actor; ownership, enrollment, assignment, or parent link establishes access to a particular resource. Hiding UI controls is not an authorization check.</p></div>
              <div><span>02</span><h3>Keep requests separate from grants</h3><p>An enrollment request records intent and review state. Enrollment records granted participation. The extra entity avoids treating knowledge of a course code as permission.</p></div>
              <div><span>03</span><h3>Separate sessions from participation</h3><p>AttendanceSession describes an event; AttendanceRecord describes a learner’s status for that event. This supports class rollups and clear duplicate handling.</p></div>
              <div><span>04</span><h3>Retain source events for progress</h3><p>QuizAttempt and attendance records preserve the inputs to progress summaries. Derived analytics are explainable, though some views may require aggregation across related tables.</p></div>
              <div><span>05</span><h3>Represent family access explicitly</h3><p>ParentLink makes the monitored learner relationship queryable and revocable without sharing student credentials or broadening a parent role to all learners.</p></div>
              <div><span>06</span><h3>Model academic context directly</h3><p>Separate year, grade, section, and assignment records reduce ambiguity in reporting and scheduling, at the cost of more relations and query joins.</p></div>
            </div>
          </section>

          <section className="case-study-section" id="outcomes">
            <span className="case-study-index">10 / RESULTS AND OUTCOMES</span>
            <h2>Deployed product scope; operational metrics remain unmeasured.</h2>
            <p>
              The public application is deployed and exposes the Debre Genet Sunday School
              landing page, course discovery, and account creation. The product scope also
              includes role-based workflows, academic organization, enrollment approval,
              assessment, attendance, parent monitoring, and certificates.
            </p>
            <div className="case-study-outcome-grid">
              <div><strong>30+</strong><span>relational data models</span></div>
              <div><strong>4</strong><span>supported role types</span></div>
              <div><strong>5</strong><span>assessment question formats</span></div>
              <div><strong>1</strong><span>deployed LMS application</span></div>
            </div>
            <p className="case-study-caption">
              No usage, adoption, learning-outcome, or performance measurements were
              provided. They should be instrumented before claiming educational or
              operational impact.
            </p>
          </section>

          <section className="case-study-section" id="lessons">
            <span className="case-study-index">11 / LESSONS LEARNED</span>
            <h2>Clear domain boundaries reduce ambiguity.</h2>
            <ul className="case-study-check-list">
              <li>Role-based authorization still needs resource relationships; role names alone are not sufficient.</li>
              <li>Course codes are an enrollment input, not a security boundary or approval decision.</li>
              <li>Separate source records make progress indicators explainable and audit-friendly.</li>
              <li>Parent access must be scoped through a relationship that can be validated and revoked.</li>
              <li>Explicit relational models improve integrity but require careful query and index planning.</li>
            </ul>
          </section>

          <section className="case-study-section" id="future">
            <span className="case-study-index">12 / FUTURE IMPROVEMENTS</span>
            <h2>Next work should target measurable correctness.</h2>
            <div className="case-study-future-grid">
              <div><span>01</span><strong>Authorization test matrix</strong><p>Test each role against own, assigned, linked, and unrelated resources, including direct API access.</p></div>
              <div><span>02</span><strong>Enrollment transition tests</strong><p>Cover duplicate requests, approval, rejection, and attempts to access courses before approval.</p></div>
              <div><span>03</span><strong>Data integrity and indexes</strong><p>Review Prisma constraints and indexes against enrollment, parent monitoring, class attendance, and teacher assignment queries.</p></div>
              <div><span>04</span><strong>Analytics definitions</strong><p>Define progress metrics, denominators, time windows, and behavior for missing or late activity.</p></div>
              <div><span>05</span><strong>Operational observability</strong><p>Track authorization failures, approval queue time, query latency, and attendance or assessment write errors.</p></div>
              <div><span>06</span><strong>Institutional boundaries</strong><p>Validate multi-school requirements before adding tenant identifiers or cross-institution administration.</p></div>
            </div>
          </section>

          <section className="case-study-end">
            <span>LIVE APPLICATION</span>
            <h2>Debre Genet E-Learning Platform</h2>
            <a href="https://debre-genet-elearning.vercel.app/" target="_blank" rel="noreferrer">
              Visit the live platform <ArrowUpRight size={17} />
            </a>
          </section>
        </article>
      </div>
    </main>
  );
}
