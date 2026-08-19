import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { resume } from "@/content/resume";
import { site } from "@/content/site";

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 48,
    paddingHorizontal: 50,
    fontSize: 10.5,
    lineHeight: 1.45,
    color: "#17324D",
    fontFamily: "Helvetica",
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.4,
  },
  tagline: {
    marginTop: 8,
    fontSize: 11,
    color: "#4E6274",
  },
  meta: {
    marginTop: 6,
    fontSize: 9,
    color: "#0E7C7B",
    fontFamily: "Courier",
  },
  summary: {
    marginTop: 16,
  },
  h2: {
    marginTop: 18,
    marginBottom: 8,
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
  },
  roleTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
  },
  dates: {
    marginTop: 2,
    marginBottom: 6,
    fontSize: 9,
    color: "#B45309",
    fontFamily: "Courier",
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 4,
  },
  note: {
    marginTop: 20,
    fontSize: 8,
    color: "#4E6274",
  },
});

export function ResumeDocument() {
  const email = `${site.email.local}@${site.email.domain}`;
  return (
    <Document
      title={`${resume.name} resume`}
      author={resume.name}
      subject="Client-facing resume"
    >
      <Page size="LETTER" style={styles.page} wrap>
        <Text style={styles.name}>{resume.name}</Text>
        <Text style={styles.tagline}>{resume.tagline}</Text>
        <Text style={styles.meta}>
          {email}  ·  {resume.clearance}  ·  GitHub {site.github.replace("https://", "")}
        </Text>
        <Text style={styles.summary}>{resume.summary}</Text>

        <Text style={styles.h2}>Independent product</Text>
        <Role role={resume.independent} />

        <Text style={styles.h2}>Professional experience</Text>
        {resume.roles.map((role) => (
          <Role key={role.org + role.title} role={role} />
        ))}

        <Text style={styles.h2}>Education</Text>
        <Text style={styles.roleTitle}>{resume.education.title}</Text>
        <Text style={styles.tagline}>{resume.education.detail}</Text>

        <Text style={styles.h2}>Skills</Text>
        <Text>{resume.skills.join("  ·  ")}</Text>

        <Text style={styles.note}>
          Client-facing version. No phone number. Agency customers described at
          role level. Not the federal recruiting resume. Confirm FSO and
          outside-employment policy before circulating widely.
        </Text>
      </Page>
    </Document>
  );
}

function Role({
  role,
}: {
  role: {
    org: string;
    title: string;
    dates: string;
    bullets: string[];
  };
}) {
  return (
    <View wrap={false} style={{ marginBottom: 10 }}>
      <Text style={styles.roleTitle}>
        {role.title} · {role.org}
      </Text>
      <Text style={styles.dates}>{role.dates}</Text>
      {role.bullets.map((bullet) => (
        <Text key={bullet} style={styles.bullet}>
          • {bullet}
        </Text>
      ))}
    </View>
  );
}
