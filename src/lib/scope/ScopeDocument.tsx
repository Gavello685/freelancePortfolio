import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { ReactNode } from "react";
import {
  deliverables,
  exclusions,
  paymentTerms,
  projectTypes,
} from "@/lib/scope/catalog";
import type { ScopeDraft } from "@/lib/scope/draft";

const styles = StyleSheet.create({
  page: {
    paddingTop: 54,
    paddingBottom: 54,
    paddingHorizontal: 54,
    fontSize: 10.5,
    lineHeight: 1.45,
    color: "#17324D",
    fontFamily: "Helvetica",
  },
  kicker: {
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "#0E7C7B",
    marginBottom: 8,
    fontFamily: "Courier",
  },
  title: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.3,
  },
  meta: {
    marginTop: 8,
    color: "#4E6274",
  },
  section: {
    marginTop: 18,
  },
  h2: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#D3DCE6",
  },
  p: {
    marginBottom: 6,
  },
  li: {
    marginLeft: 12,
    marginBottom: 4,
  },
  signRow: {
    marginTop: 28,
    flexDirection: "row",
  },
  signBox: {
    width: "47%",
    marginRight: "6%",
  },
  line: {
    marginTop: 28,
    borderBottomWidth: 1,
    borderBottomColor: "#17324D",
  },
  signLabel: {
    marginTop: 6,
    fontSize: 9,
    color: "#4E6274",
  },
  footer: {
    position: "absolute",
    bottom: 28,
    left: 54,
    right: 54,
    fontSize: 8,
    color: "#4E6274",
    fontFamily: "Courier",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text minPresenceAhead={60} style={styles.h2}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function ScopeDocument({ draft }: { draft: ScopeDraft }) {
  const type = projectTypes.find((item) => item.id === draft.projectType);
  const payment = paymentTerms.find((item) => item.id === draft.payment);
  const selectedDeliverables = deliverables[draft.projectType].filter((item) =>
    draft.selected.includes(item.id),
  );
  const selectedExclusions = exclusions.filter((item) =>
    draft.exclusionIds.includes(item.id),
  );
  const title = draft.projectTitle.trim() || "Statement of work";
  const client = draft.clientName.trim() || "Client";

  return (
    <Document title={title} author={draft.preparedBy} subject="Statement of work">
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.kicker}>Statement of work</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>
          Prepared for {client} · {type?.label} · {draft.weeks} week
          {draft.weeks === 1 ? "" : "s"} · {draft.preparedBy}
        </Text>

        <Section title="Overview">
          <Text style={styles.p}>
            {draft.overview.trim() ||
              type?.blurb ||
              "Overview to be completed."}
          </Text>
        </Section>

        <Section title="Deliverables">
          {selectedDeliverables.length === 0 && !draft.customDeliverable.trim() ? (
            <Text style={styles.p}>No deliverables selected yet.</Text>
          ) : (
            <>
              {selectedDeliverables.map((item) => (
                <Text key={item.id} style={styles.li}>
                  • {item.label}
                </Text>
              ))}
              {draft.customDeliverable.trim() ? (
                <Text style={styles.li}>• {draft.customDeliverable.trim()}</Text>
              ) : null}
            </>
          )}
        </Section>

        <Section title="Timeline">
          <Text style={styles.p}>
            Estimated duration is {draft.weeks} week
            {draft.weeks === 1 ? "" : "s"} from kickoff. Kickoff is the date
            both parties have signed and the starting payment, if any, has
            cleared.
          </Text>
        </Section>

        <Section title="Payment">
          <Text style={styles.p}>
            {payment ? `${payment.label}. ${payment.body}` : "Payment terms TBD."}
          </Text>
        </Section>

        <Section title="Not included">
          {selectedExclusions.map((item) => (
            <View key={item.id} wrap={false} style={{ marginBottom: 8 }}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>{item.label}</Text>
              <Text>{item.body}</Text>
            </View>
          ))}
          {draft.customExclusion.trim() ? (
            <Text style={styles.li}>• {draft.customExclusion.trim()}</Text>
          ) : null}
        </Section>

        <View style={styles.signRow} wrap={false}>
          <View style={styles.signBox}>
            <View style={styles.line} />
            <Text style={styles.signLabel}>Client signature / date</Text>
          </View>
          <View style={styles.signBox}>
            <View style={styles.line} />
            <Text style={styles.signLabel}>
              {draft.preparedBy} / date
            </Text>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text>
            {title} · {client}
          </Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
